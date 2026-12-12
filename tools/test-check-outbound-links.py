#!/usr/bin/env python3
"""Offline tests of the outbound link checker's decisions: how one answer is classed,
when an address is asked again, and when a link may be called dead. No request is
made; the check itself depends on other people's servers and is not a build gate."""
import datetime
import importlib.util
import json
import socket
import tempfile
import urllib.error
from pathlib import Path

spec = importlib.util.spec_from_file_location('outbound', Path(__file__).with_name('check-outbound-links.py'))
checker = importlib.util.module_from_spec(spec)
spec.loader.exec_module(checker)


def refuse_network(*_arguments, **_keywords):
    raise RuntimeError('the offline test tried to use the network')


socket.getaddrinfo = socket.create_connection = refuse_network
checks = 0


def expect(actual, wanted, what):
    global checks
    checks += 1
    if actual != wanted:
        raise RuntimeError('%s: expected %r, got %r' % (what, wanted, actual))


OK, BLOCKED, DEAD, UNVERIFIED = checker.OK, checker.BLOCKED, checker.DEAD, checker.UNVERIFIED

# One answer.
for attempt, wanted in [
    ({'status': 200}, (OK, 'http-200')),
    ({'status': 206}, (OK, 'http-206')),
    ({'status': 404}, (DEAD, 'http-404')),
    ({'status': 410}, (DEAD, 'http-410')),
    ({'status': 403}, (BLOCKED, 'http-403')),
    ({'status': 429}, (BLOCKED, 'http-429')),
    ({'status': 401}, (BLOCKED, 'http-401')),
    ({'status': 999}, (BLOCKED, 'http-999')),
    ({'status': 503, 'challenge': True}, (BLOCKED, 'http-503-challenge')),
    ({'status': 500}, (UNVERIFIED, 'http-500')),
    ({'status': 503}, (UNVERIFIED, 'http-503')),
    ({'status': 400}, (UNVERIFIED, 'http-400')),
    ({'handle': 1}, (OK, 'doi-registered')),
    ({'handle': 100}, (DEAD, 'doi-not-registered')),
    ({'handle': 2}, (UNVERIFIED, 'doi-api-response-2')),
    ({'error': 'no-dns'}, (DEAD, 'no-dns')),
    ({'error': 'network-down'}, (UNVERIFIED, 'network-down')),
    ({'error': 'timeout'}, (UNVERIFIED, 'timeout')),
    ({'error': 'tls-certificate'}, (UNVERIFIED, 'tls-certificate')),
    ({}, (UNVERIFIED, 'error')),
]:
    expect(checker.classify_attempt(attempt), wanted, 'classify %r' % attempt)

# A sequence of answers: dead needs two dead answers running.
gone, fine, refused, slow = {'status': 404}, {'status': 200}, {'status': 403}, {'error': 'timeout'}
for attempts, again, wanted in [
    ([fine], False, (OK, 'http-200')),
    ([refused], False, (BLOCKED, 'http-403')),
    ([gone], True, (UNVERIFIED, 'http-404-unconfirmed')),
    ([gone, gone], False, (DEAD, 'http-404')),
    ([gone, {'status': 410}], False, (DEAD, 'http-410')),
    ([gone, fine], False, (OK, 'http-200')),
    ([gone, refused], False, (BLOCKED, 'http-403')),
    ([gone, slow], False, (UNVERIFIED, 'timeout')),
    ([slow], True, (UNVERIFIED, 'timeout')),
    ([slow, slow], False, (UNVERIFIED, 'timeout')),
    ([slow, fine], False, (OK, 'http-200')),
    ([slow, gone], True, (UNVERIFIED, 'http-404-unconfirmed')),
    ([slow, gone, gone], False, (DEAD, 'http-404')),
    ([slow, gone, fine], False, (OK, 'http-200')),
    ([slow, gone, slow], False, (UNVERIFIED, 'timeout')),
    ([{'error': 'no-dns'}, {'error': 'no-dns'}], False, (DEAD, 'no-dns')),
    ([{'error': 'no-dns'}, {'error': 'network-down'}], False, (UNVERIFIED, 'network-down')),
    ([{'handle': 100}, {'handle': 100}], False, (DEAD, 'doi-not-registered')),
    ([{'handle': 100}, {'handle': 1}], False, (OK, 'doi-registered')),
]:
    expect(checker.needs_another_attempt(attempts), again, 'ask again after %r' % attempts)
    expect(checker.settle(attempts), wanted, 'settle %r' % attempts)


# The loop that asks: scripted answers, a clock that only moves when told to sleep.
def run(script, delay=2.0):
    clock, sleeps, answers = [1000.0], [], list(script)

    def sleep(seconds):
        sleeps.append(round(seconds, 3))
        clock[0] += seconds

    pace = checker.Pace(delay, sleep=sleep, clock=lambda: clock[0])
    klass, reason, attempts = checker.check_link('https://example.org/x', lambda _address: answers.pop(0), pace, confirm_wait=8.0)
    expect(answers, [], 'answers left unused by %r' % script)
    return klass, reason, len(attempts), sleeps, pace.delay


expect(run([fine]), (OK, 'http-200', 1, [], 2.0), 'one good answer, no waiting')
expect(run([gone, gone]), (DEAD, 'http-404', 2, [10.0], 2.0), 'dead is confirmed after the host gap plus the confirmation wait')
expect(run([gone, fine])[:3], (OK, 'http-200', 2), 'a 404 that answers on the second attempt is ok')
expect(run([slow, gone, gone])[:3], (DEAD, 'http-404', 3), 'three attempts at most')
expect(run([{'status': 429, 'retryAfter': 12.0}, fine]), (OK, 'http-200', 1, [14.0], 4.0),
       '429 waits as asked, asks once more and widens the gap for the host')
expect(run([{'status': 429}, {'status': 429}]), (BLOCKED, 'http-429', 1, [32.0], 4.0), 'a second 429 is a refusal')
expect(run([{'status': 429, 'retryAfter': 3600.0}, refused])[3], [92.0], 'a long Retry-After is capped')

# A name lookup that fails here is evidence only when a public resolver says the
# name does not exist.
for payload, wanted in [
    ({'Status': 3}, 'gone'),
    ({'Status': 0, 'Answer': [{'name': 'a.example.', 'type': 1, 'data': '192.0.2.1'}]}, 'exists'),
    ({'Status': 0}, 'unknown'),
    ({'Status': 2}, 'unknown'),
    (None, 'unknown'),
    ([], 'unknown'),
]:
    expect(checker.dns_answer(payload), wanted, 'resolver answer %r' % (payload,))

resolver_calls = []


def resolvers(*answers):
    script = list(answers)

    def fetch(endpoint, host, _timeout):
        resolver_calls.append((endpoint.split('/')[2], host))
        return script.pop(0)
    return fetch


moment = [100.0]
status = lambda host, fetch: checker.public_dns_status(host, fetch=fetch, clock=lambda: moment[0])
expect(status('gone.example', resolvers({'Status': 3})), 'gone', 'the first resolver says the name does not exist')
expect(status('second.example', resolvers({'Status': 2}, {'Status': 3})), 'gone', 'the second resolver is asked when the first cannot say')
expect(status('quiet.example', resolvers(None, None)), 'unknown', 'no resolver could say')
expect(status('here.example', resolvers({'Status': 0, 'Answer': [{'data': '192.0.2.1'}]})), 'exists', 'the name has an address')
expect(resolver_calls, [('dns.google', 'gone.example'), ('dns.google', 'second.example'), ('cloudflare-dns.com', 'second.example'),
                        ('dns.google', 'quiet.example'), ('cloudflare-dns.com', 'quiet.example'), ('dns.google', 'here.example')],
       'resolvers asked, in order')
expect(status('gone.example', resolvers()), 'gone', 'an answer is remembered for a minute')
moment[0] += 61
expect(status('gone.example', resolvers({'Status': 0, 'Answer': [{'data': '192.0.2.1'}]})), 'exists', 'and asked afresh after that')

lookup_failed = urllib.error.URLError(socket.gaierror(socket.EAI_NONAME, 'nodename nor servname provided, or not known'))
real_network_is_up, real_public_dns_status = checker.network_is_up, checker.public_dns_status
checker.network_is_up = lambda: True
for said, wanted in [('gone', 'no-dns'), ('exists', 'dns-failure'), ('unknown', 'dns-failure')]:
    checker.public_dns_status = lambda _host, said=said: said
    expect(checker.error_name(lookup_failed, 'a.example'), wanted, 'failed lookup while the public DNS says %r' % said)
checker.network_is_up = lambda: False
expect(checker.error_name(lookup_failed, 'a.example'), 'network-down', 'failed lookup while this machine is offline')
checker.network_is_up, checker.public_dns_status = real_network_is_up, real_public_dns_status
expect(checker.classify_attempt({'error': 'dns-failure'}), (UNVERIFIED, 'dns-failure'), 'a lookup that merely failed is not dead')


# The last attempt: a link found dead is asked again later and stays dead only if
# that answer is dead too.
class Settings:
    recheck_wait, delay, host_delays = 600.0, 2.0, {}


def recheck(found_at, late, settings=Settings, start=5000.0):
    clock, sleeps = [start], []

    def sleep(seconds):
        sleeps.append(round(seconds, 3))
        clock[0] += seconds

    records = {address: {'class': DEAD, 'reason': 'http-404', 'attempts': ['http-404', 'http-404']} for address in found_at}
    records['https://b.example/untouched'] = {'class': OK, 'reason': 'http-200'}
    asked = checker.recheck_dead(records, found_at, lambda address: late[address], settings, sleep, lambda: clock[0])
    return asked, sleeps, records


asked, sleeps, records = recheck(
    {'https://a.example/1': 4900.0, 'https://a.example/2': 4950.0, 'https://b.example/3': 4990.0},
    {'https://a.example/1': {'status': 404}, 'https://a.example/2': {'status': 200}, 'https://b.example/3': {'error': 'timeout'}})
expect((asked, sleeps), (3, [500.0, 50.0, 40.0]), 'each is asked ten minutes after it was found')
expect({address: (record['class'], record['reason']) for address, record in records.items()}, {
    'https://a.example/1': (DEAD, 'http-404'), 'https://a.example/2': (OK, 'http-200'),
    'https://b.example/3': (UNVERIFIED, 'timeout'), 'https://b.example/untouched': (OK, 'http-200')},
    'dead only when the later answer is dead as well')
expect(records['https://a.example/2']['attempts'], ['http-404', 'http-404', 'http-200'], 'the earlier answers stay on record')
expect(records['https://a.example/1']['askedAgainAfter'], 600, 'how long after it was found')
expect('askedAgainAfter' in records['https://b.example/untouched'], False, 'a link that was never dead is not asked again')


class NoWait(Settings):
    recheck_wait = 0.0


asked, sleeps, records = recheck({'https://a.example/1': 5000.0, 'https://a.example/2': 5000.0},
                                 {'https://a.example/1': {'status': 410}, 'https://a.example/2': {'status': 403}}, NoWait)
expect(sleeps, [2.0], 'two links on one host keep the host gap')
expect([records[address]['class'] for address in sorted(records)[:2]], [DEAD, BLOCKED], 'a refusal at the last attempt is a refusal')

# A host that answers 429 at the last attempt is waited for as it asks, and left
# alone after three such links running; what was not asked stays unconfirmed.
busy = {'https://c.example/%d' % index: 5000.0 for index in range(5)}
calls = []


class Refusing(dict):
    def __getitem__(self, address):
        calls.append(address)
        return {'status': 429, 'retryAfter': 90.0}


asked, sleeps, records = recheck(busy, Refusing(), NoWait)
expect((asked, len(calls)), (3, 6), 'three links are asked, each twice; the other two are not asked')
expect(sleeps[:2], [92.0, 4.0], 'the host gap plus the wait the host asked for, then a wider gap before its next link')
expect([(records[address]['class'], records[address]['reason']) for address in sorted(busy)],
       [(BLOCKED, 'http-429')] * 3 + [(UNVERIFIED, 'http-404-unconfirmed')] * 2, 'refused, then unconfirmed')
expect('askedAgainAfter' in records['https://c.example/4'], False, 'a link that was not asked again does not say it was')

# doi.org links go to the handle system; everything else is asked directly.
for address, wanted in [
    ('https://doi.org/10.5281/zenodo.1234567', '10.5281/zenodo.1234567'),
    ('http://dx.doi.org/10.1002/(SICI)1097-0258(19980330)17:6%3C643::AID-SIM812%3E3.0.CO;2-M',
     '10.1002/(SICI)1097-0258(19980330)17:6<643::AID-SIM812>3.0.CO;2-M'),
    ('https://doi.org/', None),
    ('https://doi.org/the-identifier/doi-handbook', None),
    ('https://example.org/10.5281/zenodo.1234567', None),
]:
    expect(checker.doi_of(address), wanted, 'DOI of %s' % address)
expect(checker.rate_key('http://dx.doi.org/10.1000/182'), 'doi.org', 'both DOI hosts share one queue')
expect(checker.rate_key('https://Example.ORG/a'), 'example.org', 'queue per host')
expect(checker.request_address('https://example.org/a b/é?q=x y'), 'https://example.org/a%20b/%C3%A9?q=x%20y', 'address on the wire')
expect(checker.request_address('https://example.org/a%20b'), 'https://example.org/a%20b', 'an encoded address is left alone')

# Collection from a built tree.
with tempfile.TemporaryDirectory() as folder:
    dist = Path(folder)
    pages = {
        'index.html': '<a href="https://example.org/one#part">1</a> <a href="/about/">in</a>'
                      '<a href="https://evidencepress.org/x">own</a> <a href="https://www.evidencepress.org/y">own</a>'
                      '<a href="mailto:a@example.org">m</a> <a class="c" href=\'https://example.org/q?a=1&amp;b=2\'>2</a>'
                      '<script>var s = \'<a href="https://example.org/in-script">x</a>\';</script>'
                      '<!-- <a href="https://example.org/in-comment">x</a> -->',
        'releases/a/index.html': '<a href="https://example.org/one">again</a> <a href="https://retired.example/paper.pdf">r</a>',
        'think-again/sources.html': '<a href="https://notevidencepress.org/z">other</a>',
        'minds-explored/index.html': '<a href="https://video.example/v">v</a>',
        'assets/interpsych/history.html': '<a href="https://asset.example/a">a</a>',
    }
    for name, text in pages.items():
        (dist / name).parent.mkdir(parents=True, exist_ok=True)
        (dist / name).write_text('<!doctype html><html><body>%s</body></html>' % text, encoding='utf-8')
    links, count = checker.collect_links(dist, ['evidencepress.org'])
    expect(count, 3, 'host pages read')
    expect(links, {
        'https://example.org/one': ['/', '/releases/a'],
        'https://example.org/q?a=1&b=2': ['/'],
        'https://notevidencepress.org/z': ['/think-again/sources.html'],
        'https://retired.example/paper.pdf': ['/releases/a'],
    }, 'links and the pages that carry them')
    with_atlases, count = checker.collect_links(dist, ['evidencepress.org'], include_atlases=True)
    expect((count, with_atlases.get('https://video.example/v')), (4, ['/minds-explored']), 'atlases only on request')

    # A retired address that already has a successor is not requested and not dead.
    register = dist / 'LINK_SUCCESSORS.json'
    register.write_text(json.dumps({'successors': [{
        'retired': 'https://retired.example/paper.pdf',
        'current': 'https://web.archive.org/web/20250101000000/https://retired.example/paper.pdf',
        'kind': 'archived-copy', 'checked': '2026-12-12'}]}), encoding='utf-8')
    successors = checker.load_successors(register)
    expect(checker.load_successors(dist / 'absent.json'), {}, 'no register, no successors')
    asked = []

    def scripted(address, _timeout):
        asked.append(address)
        return {'status': 404} if address.endswith('/one') else {'status': 200}

    checker.attempt_link = scripted
    options = checker.parse_arguments(['--dist', str(dist), '--delay', '0', '--confirm-wait', '0', '--recheck-wait', '0', '--workers', '2'])
    options.host_delays = {}
    notes = []
    records = checker.check_all(links, successors, options, note=notes.append)
    expect(sorted(set(asked)), ['https://example.org/one', 'https://example.org/q?a=1&b=2', 'https://notevidencepress.org/z'],
           'the retired address is not requested')
    expect(asked.count('https://example.org/one'), 3, 'a dead link is asked twice and then once more')
    expect(len(notes), 1, 'the run says that it is waiting to ask again')
    expect({address: record['class'] for address, record in records.items()}, {
        'https://example.org/one': DEAD, 'https://example.org/q?a=1&b=2': OK,
        'https://notevidencepress.org/z': OK, 'https://retired.example/paper.pdf': checker.SUPERSEDED}, 'classes')
    report = checker.build_report(links, records, 3, options, datetime.datetime.now(datetime.timezone.utc), successors)
    expect(report['counts'], {'collected': 4, 'checked': 3, 'ok': 2, 'blocked': 0, 'dead': 1, 'unverified': 0, 'superseded': 1}, 'counts')
    expect(report['confirmation'], {'askedAgain': 1, 'stillDead': 1}, 'what the last attempt confirmed')
    summary = checker.summary_text(report)
    for needle in ('checked 3 | ok 2 | blocked 0 | dead 1 | unverified 0', 'https://example.org/one  [http-404]',
                   '    on /releases/a', 'SUPERSEDED https://retired.example/paper.pdf'):
        expect(needle in summary, True, 'summary carries %r' % needle)
    expect('looked dead at first' in summary, False, 'nothing recovered, nothing said about it')

    # A link that looks dead and answers at the last attempt is not dead, and the summary says so.
    answers = {'https://example.org/one': [{'status': 404}, {'status': 404}, {'status': 200}]}
    checker.attempt_link = lambda address, _timeout: answers[address].pop(0) if address in answers else {'status': 200}
    records = checker.check_all(links, successors, options)
    report = checker.build_report(links, records, 3, options, datetime.datetime.now(datetime.timezone.utc), successors)
    expect((report['counts']['dead'], report['counts']['ok'], report['confirmation']), (0, 3, {'askedAgain': 1, 'stillDead': 0}),
           'a 404 that answers ten minutes later is ok')
    expect('1 link(s) looked dead at first and not when asked again later' in checker.summary_text(report), True, 'and the summary says so')

    # A host that answers 429 to three links running, after the waits it asked for, is left alone.
    def rate_limited(pattern):
        calls, clock, guard = [], [0.0], __import__('threading').Lock()

        def sleep(seconds):
            with guard:
                clock[0] += seconds

        def answer(address, _timeout):
            calls.append(address)
            return {'status': 429} if pattern[int(address[-1])] else {'status': 200}

        checker.attempt_link = answer
        busy = {'https://busy.example/%d' % index: ['/'] for index in range(len(pattern))}
        return checker.check_all(busy, {}, options, sleep=sleep, clock=lambda: clock[0]), calls

    records, calls = rate_limited([1, 1, 1, 1, 1, 1])
    expect([records['https://busy.example/%d' % index]['reason'] for index in range(6)],
           ['http-429'] * 3 + [checker.NOT_ASKED] * 3, 'the rest of the host is not asked')
    expect((len(calls), {record['class'] for record in records.values()}), (6, {BLOCKED}), 'three links, each asked twice; all blocked')
    records, calls = rate_limited([1, 1, 0, 1, 1, 0])
    expect(sum(1 for record in records.values() if record['reason'] == checker.NOT_ASKED), 0, 'an answer in between starts the count again')

# What the build can replace with a successor: a release's problem link, its reference
# links and a Markdown link in its page text.
with tempfile.TemporaryDirectory() as folder:
    release = Path(folder) / 'papers' / 'a-release'
    release.mkdir(parents=True)
    (release / 'meta.json').write_text(json.dumps({
        'problem': {'url': 'https://problems.example/7'},
        'relatedWorks': [{'citation': 'A paper', 'url': 'https://papers.example/a.pdf'}, {'citation': 'No address'}]}), encoding='utf-8')
    (release / 'body.md').write_text('See [the data](https://data.example/table_(1).html) and https://bare.example/x.\n', encoding='utf-8')
    cited = checker.release_record_addresses(folder)
    for address, wanted in [
        ('https://problems.example/7', True), ('https://papers.example/a.pdf', True),
        ('https://data.example/table_(1).html', True), ('https://bare.example/x', False), ('https://elsewhere.example/', False),
    ]:
        expect(address in cited, wanted, 'a release cites %s' % address)
    expect(checker.release_record_addresses(Path(folder) / 'absent'), None, 'no release records beside the tool')

# What an archived capture's bytes are.
pdf = b'%PDF-1.4\n' + b'x' * 600 + b'\n%%EOF\n'
expect(checker.describe_capture('https://a.example/p.pdf', 'application/pdf', pdf)['problems'], [], 'a whole PDF')
expect(len(checker.describe_capture('https://a.example/p.pdf', 'application/pdf', pdf[:300])['problems']), 2, 'a short, cut-off PDF')
error_page = b'<!doctype html><html><head><title>404 Not Found</title></head><body>' + b'x' * 600 + b'</body></html>'
expect(len(checker.describe_capture('https://a.example/page', 'text/html', error_page)['problems']), 1, 'an archived error page')
expect(len(checker.describe_capture('https://a.example/p.pdf', 'text/html', error_page.replace(b'404 Not Found', b'A paper'))['problems']),
       1, 'a page where a PDF was cited')
good = checker.describe_capture('https://a.example/page', 'text/html', error_page.replace(b'404 Not Found', b'Problem list'))
expect((good['kind'], good['title'], good['problems']), ('text/html', 'Problem list', []), 'an archived page')

print(json.dumps({'status': 'passed', 'checks': checks, 'network': 'not used'}))
