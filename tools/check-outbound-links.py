#!/usr/bin/env python3
"""Outbound link check for the built site.

Reads a built dist/, collects the outbound links on the host site's pages and asks
each address whether it still answers. It is a report, not a build gate: whether
another server answers today says nothing about the build, so no CI step and no
deployment step runs it. tools/check-links.js covers the site's own links.

    python3 tools/check-outbound-links.py --report links.json --summary links.txt
    python3 tools/check-outbound-links.py --suggest --from-report links.json

Each link ends in one class:

    ok          the address answered (any status below 400), or its DOI is registered
    blocked     the server refused this client (403, 429 and similar); not known broken
    dead        404, 410, an unregistered DOI or a host name that does not exist,
                and only when two attempts agree and a third, at least ten
                minutes later, agrees as well
    unverified  anything else: time-outs, certificate failures, server errors, a
                name lookup that failed without the DNS saying the name is gone
    superseded  a retired address that data/LINK_SUCCESSORS.json already replaces;
                it is not requested and not reported as dead

Requests go one at a time to each host, spaced, with the headers a browser sends.
A doi.org link is checked through the handle API (responseCode 1 = registered), so
that no publisher's landing page is asked. A page that answers 200 with the text
of an error page still counts as ok; the check cannot see that.

Failures come in runs: a resolver remembers a lookup that failed, and an archive's
playback answers 404 for a minute. So the retry a few seconds later proves little,
and a link found dead is asked once more at the end, at least ten minutes after it
was found. A name lookup that fails on this machine is not evidence either. The
name counts as gone only when a public resolver, asked over HTTPS (dns.google,
then cloudflare-dns.com), answers that it does not exist. A host that keeps
answering 429 after the waits it asked for is left alone: its remaining links are
reported as blocked without being requested.

--suggest looks for an Internet Archive capture of each dead address, fetches the
capture's original bytes to confirm that they are a document and not an error page,
and prints an entry for data/LINK_SUCCESSORS.json. It never writes that file: a
person reads the capture first. Standard library only.

Exit status: 0 no dead link, 1 at least one dead link, 2 the run did not happen.
"""
import argparse
import collections
import concurrent.futures
import datetime
import gzip
import hashlib
import html.parser
import http.client
import http.cookiejar
import json
import os
import re
import socket
import ssl
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ATLAS_TREES = ('minds-explored', 'science-explored')
ASSET_TREES = ('assets',)

OK, BLOCKED, DEAD, UNVERIFIED, SUPERSEDED = 'ok', 'blocked', 'dead', 'unverified', 'superseded'
CHECKED_CLASSES = (OK, BLOCKED, DEAD, UNVERIFIED)
DEAD_STATUSES = frozenset({404, 410})
# Statuses by which a server declines this client while the page may well exist.
BLOCKED_STATUSES = frozenset({401, 403, 406, 429, 451, 999})
MAX_ATTEMPTS = 3
# Seconds between finding a link dead and asking it the last time.
RECHECK_WAIT = 600.0
# Links in a row that one host may answer with 429 before the rest are not asked.
RATE_LIMIT_PATIENCE = 3
NOT_ASKED = 'not-asked-host-rate-limited'

DOI_HOSTS = frozenset({'doi.org', 'dx.doi.org', 'www.doi.org'})
DOI_PATTERN = re.compile(r'10\.\d{4,9}/\S+')
HANDLE_API = 'https://doi.org/api/handles/'
HANDLE_REGISTERED, HANDLE_NOT_FOUND = 1, 100

BROWSER_HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 '
                  '(KHTML, like Gecko) Version/18.1 Safari/605.1.15',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,application/pdf;q=0.8,*/*;q=0.7',
    'Accept-Language': 'en-GB,en;q=0.9',
    'Sec-Fetch-Dest': 'document',
    'Sec-Fetch-Mode': 'navigate',
    'Sec-Fetch-Site': 'none',
    'Upgrade-Insecure-Requests': '1',
}
# Seconds between two requests to one host. The handle API is built for lookups;
# arXiv and the Internet Archive ask automated readers to go slowly.
DEFAULT_DELAY = 2.0
HOST_DELAYS = {'doi.org': 0.25, 'github.com': 1.0, 'arxiv.org': 3.0, 'archive.org': 3.0, 'web.archive.org': 5.0}
CONTROL_HOSTS = ('doi.org', 'github.com', 'archive.org')
# Resolvers that answer in JSON with the DNS status code; 3 is "no such name".
DNS_RESOLVERS = ('https://dns.google/resolve', 'https://cloudflare-dns.com/dns-query')
DNS_NO_SUCH_NAME = 3
ARCHIVE_SPACING = 6.0
CAPTURE_BYTE_LIMIT = 60 * 1024 * 1024


# ---------------------------------------------------------------- collection

class _Anchors(html.parser.HTMLParser):
    """href of every <a>; text inside <script> and comments is never an anchor."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.hrefs = []

    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            self.hrefs.extend(value for name, value in attrs if name == 'href' and value)


def page_address(relative):
    """Site path of a built file: releases/x/index.html is /releases/x."""
    parts = Path(relative).parts
    if parts and parts[-1] == 'index.html':
        parts = parts[:-1]
    return '/' + '/'.join(parts)


def is_own_host(host, own_hosts):
    return any(host == own or host.endswith('.' + own) for own in own_hosts)


def collect_links(dist, own_hosts, include_atlases=False):
    """{address: sorted pages that carry it} and the number of pages read."""
    dist = Path(dist)
    skipped = set(ASSET_TREES) | (set() if include_atlases else set(ATLAS_TREES))
    links = collections.defaultdict(set)
    pages = 0
    for directory, subdirectories, files in os.walk(dist):
        if Path(directory) == dist:
            subdirectories[:] = [name for name in subdirectories if name not in skipped]
        subdirectories.sort()
        for name in sorted(files):
            if not name.endswith('.html'):
                continue
            pages += 1
            file = Path(directory) / name
            parser = _Anchors()
            parser.feed(file.read_text(encoding='utf-8', errors='replace'))
            parser.close()
            page = page_address(file.relative_to(dist))
            for href in parser.hrefs:
                address = urllib.parse.urldefrag(href.strip())[0]
                parts = urllib.parse.urlsplit(address)
                host = (parts.hostname or '').lower()
                if parts.scheme not in ('http', 'https') or not host or is_own_host(host, own_hosts):
                    continue
                links[address].add(page)
    return {address: sorted(found) for address, found in sorted(links.items())}, pages


def own_hosts_of(site_root):
    try:
        base = json.loads((Path(site_root) / 'site.config.json').read_text(encoding='utf-8'))['baseUrl']
        return [urllib.parse.urlsplit(base).hostname.lower()]
    except (OSError, ValueError, KeyError, AttributeError):
        return ['evidencepress.org']


def load_successors(path):
    """{retired address: entry} from data/LINK_SUCCESSORS.json; {} when the file is absent."""
    try:
        document = json.loads(Path(path).read_text(encoding='utf-8'))
    except FileNotFoundError:
        return {}
    return {entry['retired']: entry for entry in document.get('successors', [])}


class ReleaseCitations:
    """What the build can replace with a successor: each release's problem link, its
    reference links, and a Markdown link to the address in its page text."""

    def __init__(self, addresses, texts):
        self.addresses, self.texts = set(addresses), list(texts)

    def __contains__(self, address):
        return address in self.addresses or any('](%s)' % address in text for text in self.texts)


def release_record_addresses(site_root):
    """The release records' citations, as build.js reads them for data/LINK_SUCCESSORS.json.
    None when the release records are not beside this tool."""
    papers = Path(site_root) / 'papers'
    if not papers.is_dir():
        return None
    cited, texts = set(), []
    for record in sorted(papers.glob('*/meta.json')):
        try:
            meta = json.loads(record.read_text(encoding='utf-8'))
        except (OSError, ValueError):
            continue
        problem = meta.get('problem')
        if isinstance(problem, dict) and problem.get('url'):
            cited.add(problem['url'])
        for work in meta.get('relatedWorks') or []:
            if isinstance(work, dict) and work.get('url'):
                cited.add(work['url'])
        try:
            texts.append(record.with_name('body.md').read_text(encoding='utf-8'))
        except OSError:
            pass
    return ReleaseCitations(cited, texts)


# ------------------------------------------------------------ classification

def classify_attempt(attempt):
    """(class, reason) of one attempt. An attempt is {'handle': responseCode} for a
    DOI lookup, {'status': n} for an HTTP answer, or {'error': name}."""
    if 'handle' in attempt:
        code = attempt['handle']
        if code == HANDLE_REGISTERED:
            return OK, 'doi-registered'
        if code == HANDLE_NOT_FOUND:
            return DEAD, 'doi-not-registered'
        return UNVERIFIED, 'doi-api-response-%s' % code
    if 'status' in attempt:
        status = attempt['status']
        if attempt.get('challenge'):
            return BLOCKED, 'http-%d-challenge' % status
        if 200 <= status < 400:
            return OK, 'http-%d' % status
        if status in DEAD_STATUSES:
            return DEAD, 'http-%d' % status
        if status in BLOCKED_STATUSES:
            return BLOCKED, 'http-%d' % status
        return UNVERIFIED, 'http-%d' % status
    error = attempt.get('error') or 'error'
    return (DEAD, 'no-dns') if error == 'no-dns' else (UNVERIFIED, error)


def needs_another_attempt(attempts):
    """Whether to ask again. An answer or a refusal settles the link at once. A dead
    result must be seen twice running. Any other failure earns one retry."""
    if len(attempts) >= MAX_ATTEMPTS:
        return False
    last = classify_attempt(attempts[-1])[0]
    if last in (OK, BLOCKED):
        return False
    if last == DEAD:
        return len(attempts) < 2 or classify_attempt(attempts[-2])[0] != DEAD
    return len(attempts) < 2


def settle(attempts):
    """Final (class, reason). Dead only when the last two attempts were both dead."""
    last, reason = classify_attempt(attempts[-1])
    if last != DEAD:
        return last, reason
    if len(attempts) >= 2 and classify_attempt(attempts[-2])[0] == DEAD:
        return DEAD, reason
    return UNVERIFIED, reason + '-unconfirmed'


def doi_of(address):
    """The DOI named by a doi.org link, or None."""
    parts = urllib.parse.urlsplit(address)
    if (parts.hostname or '').lower() not in DOI_HOSTS:
        return None
    doi = urllib.parse.unquote(parts.path.lstrip('/'))
    return doi if DOI_PATTERN.fullmatch(doi) else None


def rate_key(address):
    """Links that share a key are requested one at a time."""
    if doi_of(address):
        return 'doi.org'
    return (urllib.parse.urlsplit(address).hostname or '').lower()


# ------------------------------------------------------------------ requests

def request_address(address):
    """The address as it goes on the wire: IDNA host, percent-encoded path and query."""
    try:
        parts = urllib.parse.urlsplit(address)
        host = (parts.hostname or '').encode('idna').decode('ascii')
        if ':' in host:
            host = '[%s]' % host
        netloc = host + (':%d' % parts.port if parts.port else '')
    except (UnicodeError, ValueError):
        return address
    path = urllib.parse.quote(parts.path, safe="/%:@!$&'()*+,;=~-._") or '/'
    query = urllib.parse.quote(parts.query, safe="/%:@!$&'()*+,;=~-._?")
    return urllib.parse.urlunsplit((parts.scheme, netloc, path, query, ''))


def host_resolves(host):
    try:
        socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)
        return True
    except OSError:
        return False


_network_lock = threading.Lock()
_network_state = {'at': 0.0, 'up': True}


def network_is_up():
    """A control lookup, remembered for 20 seconds. Without it, a run that starts
    while the machine is offline would call every host dead."""
    with _network_lock:
        if time.monotonic() - _network_state['at'] > 20:
            _network_state['up'] = any(host_resolves(host) for host in CONTROL_HOSTS)
            _network_state['at'] = time.monotonic()
        return _network_state['up']


def dns_answer(payload):
    """One resolver's JSON answer: 'gone' when the name does not exist, 'exists' when
    the answer carries a record, 'unknown' when the resolver could not find out."""
    if not isinstance(payload, dict):
        return 'unknown'
    if payload.get('Status') == DNS_NO_SUCH_NAME:
        return 'gone'
    return 'exists' if payload.get('Status') == 0 and payload.get('Answer') else 'unknown'


def _dns_fetch(endpoint, host, timeout):
    address = endpoint + '?' + urllib.parse.urlencode({'name': host, 'type': 'A'})
    request = urllib.request.Request(address, headers={'Accept': 'application/dns-json'})
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            return json.loads(response.read().decode('utf-8', 'replace'))
    except (urllib.error.URLError, http.client.HTTPException, OSError, ValueError):
        return None


_dns_lock = threading.Lock()
_dns_said = {}


def public_dns_status(host, timeout=10.0, fetch=_dns_fetch, clock=time.monotonic):
    """'gone', 'exists' or 'unknown' for a host name, from the first public resolver
    that can say. Remembered for a minute, so a host with many links is asked once
    per pass and the last attempt, ten minutes later, asks afresh."""
    with _dns_lock:
        said = _dns_said.get(host)
    if said and clock() - said[1] < 60:
        return said[0]
    verdict = 'unknown'
    for endpoint in DNS_RESOLVERS:
        verdict = dns_answer(fetch(endpoint, host, timeout))
        if verdict != 'unknown':
            break
    with _dns_lock:
        _dns_said[host] = (verdict, clock())
    return verdict


def error_name(error, host):
    reason = error.reason if isinstance(error, urllib.error.URLError) else error
    if isinstance(reason, socket.gaierror):
        if reason.errno in (socket.EAI_NONAME, getattr(socket, 'EAI_NODATA', socket.EAI_NONAME)):
            if not network_is_up():
                return 'network-down'
            # This machine's lookup found nothing. That is the same error for a name
            # that does not exist and for a resolver that could not answer in time.
            return 'no-dns' if public_dns_status(host) == 'gone' else 'dns-failure'
        return 'dns-failure'
    if isinstance(reason, ssl.SSLCertVerificationError):
        return 'tls-certificate'
    if isinstance(reason, ssl.SSLError):
        return 'tls-error'
    if isinstance(reason, (socket.timeout, TimeoutError)):
        return 'timeout'
    if isinstance(reason, ConnectionRefusedError):
        return 'connection-refused'
    if isinstance(reason, ConnectionResetError):
        return 'connection-reset'
    if isinstance(reason, str):
        return 'timeout' if 'timed out' in reason else 'connection-error'
    return type(reason).__name__


def _retry_after(headers):
    try:
        return max(0.0, float(headers.get('Retry-After', '')))
    except (TypeError, ValueError):
        return None


def http_attempt(address, timeout):
    """One GET with a browser's headers. The body is not read."""
    host = (urllib.parse.urlsplit(address).hostname or '').lower()
    opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
    wire = request_address(address)
    try:
        headers = {**BROWSER_HEADERS, 'Accept-Encoding': 'gzip, deflate, br'}
        request = urllib.request.Request(wire, headers=headers, method='GET')
        with opener.open(request, timeout=timeout) as response:
            attempt = {'status': response.status}
            if response.geturl() != wire:
                attempt['final'] = response.geturl()
            if response.headers.get('cf-mitigated'):
                attempt['challenge'] = True
            return attempt
    except urllib.error.HTTPError as error:
        headers = error.headers or {}
        attempt = {'status': error.code}
        if 300 <= error.code < 400:
            attempt = {'error': 'redirect-loop'}
        elif headers.get('cf-mitigated'):
            attempt['challenge'] = True
        if error.code == 429 and _retry_after(headers) is not None:
            attempt['retryAfter'] = _retry_after(headers)
        error.close()
        return attempt
    except (urllib.error.URLError, http.client.HTTPException, OSError, ValueError) as error:
        return {'error': error_name(error, host)}


def doi_attempt(doi, timeout):
    """Ask the handle system whether the DOI is registered."""
    address = HANDLE_API + urllib.parse.quote(doi, safe='/')
    request = urllib.request.Request(address, headers={**BROWSER_HEADERS, 'Accept': 'application/json'})
    try:
        try:
            with urllib.request.urlopen(request, timeout=timeout) as response:
                payload = json.loads(response.read().decode('utf-8', 'replace'))
        except urllib.error.HTTPError as error:
            body = error.read()
            error.close()
            if error.code == 429:
                attempt = {'status': 429}
                if _retry_after(error.headers or {}) is not None:
                    attempt['retryAfter'] = _retry_after(error.headers)
                return attempt
            if error.code != 404:
                return {'error': 'doi-api-http-%d' % error.code}
            payload = json.loads(body.decode('utf-8', 'replace'))
        code = payload.get('responseCode') if isinstance(payload, dict) else None
        return {'handle': code} if isinstance(code, int) else {'error': 'doi-api-unreadable'}
    except (urllib.error.URLError, http.client.HTTPException, OSError, ValueError) as error:
        return {'error': error_name(error, 'doi.org')}


def attempt_link(address, timeout):
    doi = doi_of(address)
    return doi_attempt(doi, timeout) if doi else http_attempt(address, timeout)


class Pace:
    """Spaces the requests of one host worker."""

    def __init__(self, delay, sleep=time.sleep, clock=time.monotonic):
        self.delay, self.sleep, self.clock, self.ready = delay, sleep, clock, 0.0

    def wait(self, extra=0.0):
        pause = self.ready + extra - self.clock()
        if pause > 0:
            self.sleep(pause)

    def done(self):
        self.ready = self.clock() + self.delay


def after_rate_limit(result, address, attempt, pace):
    """Told to slow down (429): wait as asked, within reason, ask once more and keep
    a longer gap for the rest of this host's links."""
    pace.delay = min(max(pace.delay * 2, 4.0), 20.0)
    pace.wait(min(result.get('retryAfter') or 30.0, 90.0))
    result = attempt(address)
    pace.done()
    return result


def check_link(address, attempt, pace, confirm_wait=8.0):
    """Ask until the answer is settled; returns (class, reason, attempts)."""
    attempts = []
    waited_for_429 = False
    while True:
        pace.wait(confirm_wait if attempts else 0.0)
        result = attempt(address)
        pace.done()
        if result.get('status') == 429 and not waited_for_429:
            waited_for_429 = True
            result = after_rate_limit(result, address, attempt, pace)
        attempts.append(result)
        if not needs_another_attempt(attempts):
            return settle(attempts) + (attempts,)


def recheck_dead(records, found_at, ask, options, sleep=time.sleep, clock=time.monotonic):
    """Ask each link found dead once more, at least options.recheck_wait seconds after
    it was found. It stays dead only if this answer is dead too; otherwise it takes
    the class of this answer. A host that answers 429 is treated as in the first
    pass: waited for, and left alone after three such links running, whose remaining
    links then stay unconfirmed. Returns how many links were asked."""
    paces, refusals, asked = {}, collections.Counter(), 0
    for address in sorted(found_at, key=found_at.get):
        key, record = rate_key(address), records[address]
        if refusals[key] >= RATE_LIMIT_PATIENCE:
            record['class'], record['reason'] = UNVERIFIED, record['reason'] + '-unconfirmed'
            continue
        pause = found_at[address] + options.recheck_wait - clock()
        if pause > 0:
            sleep(pause)
        pace = paces.setdefault(key, Pace(options.host_delays.get(key, options.delay), sleep, clock))
        pace.wait()
        try:
            result = ask(address)
            pace.done()
            if result.get('status') == 429:
                result = after_rate_limit(result, address, ask, pace)
        except Exception as error:  # as in the first pass, one odd address must not lose the run
            result = {'error': 'checker-error-' + type(error).__name__}
            pace.done()
        refusals[key] = refusals[key] + 1 if result.get('status') == 429 else 0
        klass, reason = classify_attempt(result)
        record['attempts'] = record.get('attempts', [record['reason']]) + [reason]
        record['askedAgainAfter'] = round(clock() - found_at[address])
        record['class'], record['reason'] = klass, reason
        asked += 1
    return asked


def check_all(links, successors, options, progress=None, sleep=time.sleep, clock=time.monotonic, note=None):
    """{address: record} for every collected link."""
    records, groups = {}, collections.defaultdict(list)
    for address in links:
        if address in successors:
            records[address] = {'class': SUPERSEDED, 'reason': 'successor-recorded',
                                'successor': successors[address]['current']}
        else:
            groups[rate_key(address)].append(address)
    lock, total = threading.Lock(), sum(len(group) for group in groups.values())
    ask = lambda target: attempt_link(target, options.timeout)
    found_dead_at = {}

    def work(key):
        pace = Pace(options.host_delays.get(key, options.delay), sleep, clock)
        refusals = 0
        for address in groups[key]:
            if refusals >= RATE_LIMIT_PATIENCE:
                record = {'class': BLOCKED, 'reason': NOT_ASKED}
            else:
                try:
                    klass, reason, attempts = check_link(address, ask, pace, options.confirm_wait)
                except Exception as error:  # one odd address must not lose the whole run
                    klass, reason, attempts = UNVERIFIED, 'checker-error-' + type(error).__name__, [{}]
                refusals = refusals + 1 if attempts[-1].get('status') == 429 else 0
                record = {'class': klass, 'reason': reason}
                if len(attempts) > 1:
                    record['attempts'] = [classify_attempt(attempt)[1] for attempt in attempts]
                if attempts[-1].get('final'):
                    record['final'] = attempts[-1]['final']
            with lock:
                records[address] = record
                if record['class'] == DEAD:
                    found_dead_at[address] = clock()
                if progress:
                    progress(len(records), total)

    # Longest queues first, so the run lasts about as long as the busiest host.
    order = sorted(groups, key=lambda key: -len(groups[key]) * options.host_delays.get(key, options.delay))
    with concurrent.futures.ThreadPoolExecutor(max_workers=options.workers) as pool:
        for future in [pool.submit(work, key) for key in order]:
            future.result()
    if found_dead_at and note:
        note('%d link(s) look dead; each is asked once more %d minutes after it was found'
             % (len(found_dead_at), round(options.recheck_wait / 60)))
    recheck_dead(records, found_dead_at, ask, options, sleep, clock)
    return records


# -------------------------------------------------------------------- report

def built_source_commit(dist):
    """The commit the built site records for itself, read before the long run starts."""
    try:
        build = json.loads((Path(dist) / 'api' / 'build.json').read_text(encoding='utf-8'))
        return build.get('sourceCommitFull') or build.get('sourceCommit')
    except (OSError, ValueError, AttributeError):
        return None


def build_report(links, records, pages, options, started, successors, source_commit=None):
    counts = collections.Counter(record['class'] for record in records.values())
    current_of = {entry['current']: retired for retired, entry in successors.items()}
    entries = {}
    for address in sorted(records):
        entry = dict(records[address])
        if entry['class'] != OK:
            entry['pages'] = links[address]
        if address in current_of and entry['class'] != OK:
            entry['successorOf'] = current_of[address]
        entries[address] = entry
    finished = datetime.datetime.now(datetime.timezone.utc)
    asked_again = sum(1 for record in records.values() if 'askedAgainAfter' in record)
    return {
        'schemaVersion': '1.1.0',
        'tool': 'tools/check-outbound-links.py',
        'startedAt': started.strftime('%Y-%m-%dT%H:%M:%SZ'),
        'finishedAt': finished.strftime('%Y-%m-%dT%H:%M:%SZ'),
        'dist': str(Path(options.dist).resolve()),
        'sourceCommit': source_commit,
        'settings': {'delay': options.delay, 'hostDelays': options.host_delays, 'confirmWait': options.confirm_wait,
                     'recheckWait': options.recheck_wait, 'timeout': options.timeout, 'workers': options.workers,
                     'onlyHosts': options.only_host},
        'scope': {'pages': pages, 'atlasesIncluded': bool(options.include_atlases),
                  'hosts': len({rate_key(address) for address in links})},
        'counts': {'collected': len(links), 'checked': sum(counts[name] for name in CHECKED_CLASSES),
                   **{name: counts[name] for name in CHECKED_CLASSES}, SUPERSEDED: counts[SUPERSEDED]},
        # Links that looked dead on the first two attempts, and how many still did later.
        'confirmation': {'askedAgain': asked_again, 'stillDead': counts[DEAD]},
        'classes': {
            OK: 'answered, or the DOI is registered',
            BLOCKED: 'the server refused this client; not known broken',
            DEAD: '404, 410, unregistered DOI or a host name that does not exist; on two attempts and again later',
            UNVERIFIED: 'time-out, certificate failure, server error, failed name lookup or an unconfirmed dead result',
            SUPERSEDED: 'retired address with a successor in data/LINK_SUCCESSORS.json; not requested',
        },
        'links': entries,
    }


def summary_text(report):
    counts, links = report['counts'], report['links']
    of_class = lambda name: [(address, entry) for address, entry in links.items() if entry['class'] == name]
    lines = [
        'Outbound link check, %s' % report['finishedAt'][:10],
        'Built site: %s (source commit %s)' % (report['dist'], (report.get('sourceCommit') or 'unknown')[:9]),
        'Scope: %d pages, %d outbound links on %d hosts%s' % (
            report['scope']['pages'], counts['collected'], report['scope']['hosts'],
            '' if report['scope']['atlasesIncluded'] else '; learning atlases not included'),
        '',
        'checked %d | ok %d | blocked %d | dead %d | unverified %d' % (
            counts['checked'], counts[OK], counts[BLOCKED], counts[DEAD], counts[UNVERIFIED]),
    ]
    if counts[SUPERSEDED]:
        lines.append('not requested: %d retired address(es) with a recorded successor still appear on pages' % counts[SUPERSEDED])
    recovered = report.get('confirmation', {}).get('askedAgain', 0) - counts[DEAD]
    if recovered > 0:
        lines.append('%d link(s) looked dead at first and not when asked again later; each has the class of its later answer' % recovered)
    lines += ['', 'DEAD (%d): 404, 410, unregistered DOI or a host name that does not exist; twice, and again later' % counts[DEAD]]
    for address, entry in of_class(DEAD):
        lines.append('  %s  [%s]' % (address, entry['reason']))
        if entry.get('successorOf'):
            lines.append('    recorded in data/LINK_SUCCESSORS.json as the successor of %s' % entry['successorOf'])
        lines += ['    on %s' % page for page in entry['pages']]
    if not counts[DEAD]:
        lines.append('  none')
    lines += ['', 'UNVERIFIED (%d): no usable answer; not known broken' % counts[UNVERIFIED]]
    for address, entry in of_class(UNVERIFIED):
        more = len(entry['pages']) - 1
        lines.append('  %s  [%s]  on %s%s' % (address, entry['reason'], entry['pages'][0], ' and %d more' % more if more else ''))
    if not counts[UNVERIFIED]:
        lines.append('  none')
    blocked = collections.Counter(rate_key(address) for address, _ in of_class(BLOCKED))
    lines += ['', 'BLOCKED (%d): the server refused this client; not known broken' % counts[BLOCKED]]
    lines += ['  %s: %d' % pair for pair in blocked.most_common()] or ['  none']
    for address, entry in of_class(SUPERSEDED):
        lines.append('')
        lines.append('SUPERSEDED %s' % address)
        lines.append('  successor %s' % entry['successor'])
        lines += ['    on %s' % page for page in entry['pages']]
    return '\n'.join(lines) + '\n'


def write_text(path, text):
    """Write beside the target and rename, so a stopped run leaves no half file."""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_name(path.name + '.partial')
    temporary.write_text(text, encoding='utf-8')
    os.replace(temporary, path)


# ------------------------------------------------------------------- suggest

def _fetch(address, timeout, limit=None, headers=None):
    request = urllib.request.Request(request_address(address), headers=headers or BROWSER_HEADERS)
    with urllib.request.urlopen(request, timeout=timeout) as response:
        body = response.read(limit + 1 if limit else -1)
        if response.headers.get('Content-Encoding', '').lower() == 'gzip':
            try:
                body = gzip.decompress(body)
            except (OSError, EOFError, zlib.error):
                pass
        return response.status, response.headers.get('Content-Type', ''), body


def archive_capture(address, timeout, sleep=time.sleep):
    """(timestamp, None) of the Internet Archive's closest good capture, or (None, why)."""
    plain = re.sub(r'^https?://', '', address)
    why = 'no capture listed'
    for index, form in enumerate((address, plain)):
        if index:
            sleep(ARCHIVE_SPACING)
        try:
            _, _, body = _fetch('https://archive.org/wayback/available?url=' + urllib.parse.quote(form, safe=''),
                                timeout, headers={**BROWSER_HEADERS, 'Accept': 'application/json'})
            closest = (json.loads(body.decode('utf-8', 'replace')).get('archived_snapshots') or {}).get('closest') or {}
        except (urllib.error.URLError, http.client.HTTPException, OSError, ValueError) as error:
            why = 'availability API: %s' % (error.code if isinstance(error, urllib.error.HTTPError) else error_name(error, 'archive.org'))
            continue
        if closest.get('available') and str(closest.get('status')) == '200' and re.fullmatch(r'\d{14}', closest.get('timestamp', '')):
            return closest['timestamp'], None
    return None, why


def describe_capture(address, content_type, body, truncated=False):
    """What the capture's bytes are, and every reason not to trust them as the document."""
    head = body[:2048].lstrip()
    problems, title = [], None
    if head.startswith(b'%PDF-'):
        kind = 'PDF'
        if not truncated and b'%%EOF' not in body[-4096:]:
            problems.append('the PDF has no end-of-file marker (an incomplete capture)')
    elif re.search(rb'(?i)<(!doctype html|html|head|body)\b', head):
        kind = 'text/html'
        found = re.search(rb'(?is)<title[^>]*>(.*?)</title>', body[:65536])
        title = re.sub(r'\s+', ' ', found.group(1).decode('utf-8', 'replace')).strip() if found else None
        if title and re.search(r'(?i)\b(404|not found|page unavailable|no longer available|error|access denied|forbidden|just a moment)\b', title):
            problems.append('the capture\'s title reads as an error page: "%s"' % title)
    else:
        kind = content_type.split(';')[0].strip() or 'unknown'
    if len(body) < 512:
        problems.append('the capture is only %d bytes' % len(body))
    if urllib.parse.urlsplit(address).path.lower().endswith('.pdf') and kind != 'PDF':
        problems.append('the address names a PDF but the capture is %s' % kind)
    return {'kind': kind, 'bytes': len(body), 'sha256': hashlib.sha256(body).hexdigest(),
            **({'title': title} if title else {}), 'problems': problems}


def suggest_successors(dead, successors, cited, timeout, today, sleep=time.sleep, out=print):
    """Print, for each dead address, the archived copy that could replace it."""
    proposals = []
    for index, (address, pages) in enumerate(dead):
        out('')
        out(address)
        out('  on %s' % ', '.join(pages))
        if address in successors:
            out('  already has a successor in data/LINK_SUCCESSORS.json')
            continue
        if doi_of(address):
            out('  an unregistered DOI has no archived copy to offer; check the DOI against the cited work')
            continue
        if index:
            sleep(ARCHIVE_SPACING)
        timestamp, why = archive_capture(address, timeout, sleep)
        if not timestamp:
            out('  no Internet Archive capture found (%s)' % why)
            continue
        sleep(ARCHIVE_SPACING)
        try:
            status, content_type, body = _fetch('https://web.archive.org/web/%sid_/%s' % (timestamp, address),
                                                max(timeout, 90), CAPTURE_BYTE_LIMIT)
        except (urllib.error.URLError, http.client.HTTPException, OSError, ValueError) as error:
            out('  capture %s listed, but its bytes did not arrive (%s)' % (
                timestamp, error.code if isinstance(error, urllib.error.HTTPError) else error_name(error, 'web.archive.org')))
            continue
        seen = describe_capture(address, content_type, body[:CAPTURE_BYTE_LIMIT], len(body) > CAPTURE_BYTE_LIMIT)
        out('  capture %s-%s-%s: %s, %s bytes, sha256 %s%s' % (
            timestamp[:4], timestamp[4:6], timestamp[6:8], seen['kind'], format(seen['bytes'], ','), seen['sha256'][:16],
            ', title "%s"' % seen['title'] if seen.get('title') else ''))
        if status != 200 or seen['problems']:
            for problem in seen['problems'] or ['the capture answered %d' % status]:
                out('  not proposed: %s' % problem)
            continue
        entry = {'retired': address, 'current': 'https://web.archive.org/web/%s/%s' % (timestamp, address),
                 'kind': 'archived-copy', 'checked': today}
        if cited is None:
            out('  release records not found beside this tool: confirm that a release cites this address before adding the entry')
        elif address not in cited:
            out('  no release cites this address as its problem link, a reference link or a link in')
            out('  its page text, so data/LINK_SUCCESSORS.json does not apply (the build stops on an')
            out('  uncited entry).')
            out('  Repair the link where the page is written; the archived copy is %s' % entry['current'])
            continue
        out('  proposed entry for data/LINK_SUCCESSORS.json (open the capture and read it first):')
        out('\n'.join('    ' + line for line in json.dumps(entry, indent=2, ensure_ascii=False).splitlines()))
        proposals.append(entry)
    out('')
    out('%d dead address(es); %d proposed entr%s. Nothing was written.' % (
        len(dead), len(proposals), 'y' if len(proposals) == 1 else 'ies'))
    return proposals


# ----------------------------------------------------------------------- CLI

def parse_arguments(argv):
    parser = argparse.ArgumentParser(description='Check the outbound links of the built site. A report, not a build gate.')
    parser.add_argument('--dist', default=str(ROOT / 'dist'), help='built site to read (default: dist/)')
    parser.add_argument('--include-atlases', action='store_true', help='also read the two learning atlases')
    parser.add_argument('--report', help='write the JSON report here')
    parser.add_argument('--summary', help='write the plain-text summary here (it is always printed)')
    parser.add_argument('--successors', default=str(ROOT / 'data' / 'LINK_SUCCESSORS.json'))
    parser.add_argument('--list', action='store_true', help='collect and count the links; request nothing')
    parser.add_argument('--only-host', action='append', default=[], metavar='HOST', help='check only links to this host (repeatable)')
    parser.add_argument('--delay', type=float, default=DEFAULT_DELAY, help='seconds between requests to one host (default %(default)s)')
    parser.add_argument('--host-delay', action='append', default=[], metavar='HOST=SECONDS')
    parser.add_argument('--confirm-wait', type=float, default=8.0, help='seconds before asking a failed address again')
    parser.add_argument('--recheck-wait', type=float, default=RECHECK_WAIT,
                        help='seconds between finding a link dead and asking it the last time (default %(default)s)')
    parser.add_argument('--workers', type=int, default=12, help='hosts asked at the same time (default %(default)s)')
    parser.add_argument('--timeout', type=float, default=25.0)
    parser.add_argument('--suggest', action='store_true', help='look for an archived copy of each dead link and print a proposed successor entry')
    parser.add_argument('--from-report', help='with --suggest: take the dead links from this earlier report instead of checking again')
    options = parser.parse_args(argv)
    options.host_delays = dict(HOST_DELAYS)
    for pair in options.host_delay:
        host, _, seconds = pair.partition('=')
        try:
            options.host_delays[host.strip().lower()] = float(seconds)
        except ValueError:
            parser.error('--host-delay takes HOST=SECONDS, not %r' % pair)
    if options.from_report and not options.suggest:
        parser.error('--from-report is only used with --suggest')
    return options


def main(argv=None):
    options = parse_arguments(sys.argv[1:] if argv is None else argv)
    successors = load_successors(options.successors)
    today = datetime.date.today().isoformat()

    if options.from_report:
        earlier = json.loads(Path(options.from_report).read_text(encoding='utf-8'))
        dead = [(address, entry['pages']) for address, entry in earlier['links'].items() if entry['class'] == DEAD]
        if dead and not network_is_up():
            print('No network: nothing was looked up.', file=sys.stderr)
            return 2
        suggest_successors(dead, successors, release_record_addresses(ROOT), options.timeout, today)
        return 0

    dist = Path(options.dist)
    if not dist.is_dir():
        print('%s does not exist. Build the site first (node build.js).' % dist, file=sys.stderr)
        return 2
    links, pages = collect_links(dist, own_hosts_of(ROOT), options.include_atlases)
    source_commit = built_source_commit(dist)
    if options.only_host:
        wanted = {host.lower() for host in options.only_host}
        links = {address: found for address, found in links.items()
                 if (urllib.parse.urlsplit(address).hostname or '').lower() in wanted}
    if options.list:
        hosts = collections.Counter(rate_key(address) for address in links)
        print('%d pages, %d outbound links on %d hosts' % (pages, len(links), len(hosts)))
        for host, count in hosts.most_common(25):
            print('  %5d  %s' % (count, host))
        return 0
    if not Path(options.successors).is_file():
        print('note: %s not found; no address is treated as superseded' % options.successors, file=sys.stderr)
    if links and not network_is_up():
        print('No network: no link was checked and no report was written.', file=sys.stderr)
        return 2

    started = datetime.datetime.now(datetime.timezone.utc)
    step = max(1, len(links) // 20)

    def progress(done, total):
        if done % step == 0 or done == len(links):
            print('[%s] %d of %d links settled' % (time.strftime('%H:%M:%S'), done, len(links)), file=sys.stderr, flush=True)

    note = lambda text: print('[%s] %s' % (time.strftime('%H:%M:%S'), text), file=sys.stderr, flush=True)
    records = check_all(links, successors, options, progress, note=note)
    report = build_report(links, records, pages, options, started, successors, source_commit)
    summary = summary_text(report)
    if options.report:
        write_text(options.report, json.dumps(report, indent=1, ensure_ascii=False) + '\n')
    if options.summary:
        write_text(options.summary, summary)
    print(summary, end='')
    if options.suggest:
        dead = [(address, entry['pages']) for address, entry in report['links'].items() if entry['class'] == DEAD]
        suggest_successors(dead, successors, release_record_addresses(ROOT), options.timeout, today)
    return 1 if report['counts'][DEAD] else 0


if __name__ == '__main__':
    sys.exit(main())
