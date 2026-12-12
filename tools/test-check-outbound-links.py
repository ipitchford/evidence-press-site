#!/usr/bin/env python3
"""Offline tests of the outbound link checker's decisions: how one answer is classed,
when an address is asked again, and when a link may be called dead. No request is
made; the check itself depends on other people's servers and is not a build gate."""
import datetime
import importlib.util
import json
import socket
import tempfile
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
    options = checker.parse_arguments(['--dist', str(dist), '--delay', '0', '--confirm-wait', '0', '--workers', '2'])
    options.host_delays = {}
    records = checker.check_all(links, successors, options)
    expect(sorted(set(asked)), ['https://example.org/one', 'https://example.org/q?a=1&b=2', 'https://notevidencepress.org/z'],
           'the retired address is not requested')
    expect({address: record['class'] for address, record in records.items()}, {
        'https://example.org/one': DEAD, 'https://example.org/q?a=1&b=2': OK,
        'https://notevidencepress.org/z': OK, 'https://retired.example/paper.pdf': checker.SUPERSEDED}, 'classes')
    report = checker.build_report(links, records, 3, options, datetime.datetime.now(datetime.timezone.utc), successors)
    expect(report['counts'], {'collected': 4, 'checked': 3, 'ok': 2, 'blocked': 0, 'dead': 1, 'unverified': 0, 'superseded': 1}, 'counts')
    summary = checker.summary_text(report)
    for needle in ('checked 3 | ok 2 | blocked 0 | dead 1 | unverified 0', 'https://example.org/one  [http-404]',
                   '    on /releases/a', 'SUPERSEDED https://retired.example/paper.pdf'):
        expect(needle in summary, True, 'summary carries %r' % needle)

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
