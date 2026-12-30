import json
import os
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cited_reference_check as crc  # noqa: E402


def crossref(title, families, year, typ='journal-article'):
    return json.dumps({'message': {'title': [title], 'author': [{'family': f} for f in families],
                                   'issued': {'date-parts': [[year]]}, 'type': typ}}).encode()


class FakeNet:
    """doi.org/Crossref/DataCite stand-in: records maps DOI -> Crossref body (None = no metadata)."""

    def __init__(self, records, down=False, pdf=None, files=None):
        self.records, self.down, self.pdf, self.calls = records, down, pdf, []
        self.files = files or {}

    def fetch(self, url, accept='application/json'):
        self.calls.append(url)
        if self.down:
            return -1, b''
        if url in self.files:
            return 200, self.files[url]
        if url.startswith(('https://github.com/', 'https://raw.githubusercontent.com/')) and not url.endswith('.pdf'):
            return 404, b''
        if url.endswith('.pdf'):
            return (200, self.pdf) if self.pdf else (404, b'')
        for prefix in ('https://doi.org/api/handles/', 'https://api.crossref.org/works/',
                       'https://api.datacite.org/dois/', 'https://doi.org/'):
            if url.startswith(prefix):
                doi = crc.normalize_doi(crc.urllib.parse.unquote(url[len(prefix):]))
                break
        if url.endswith('/10.1000/1'):
            return 200, b'{"responseCode": 1}'
        if doi not in self.records:
            return 404, b''
        if prefix.endswith('handles/'):
            return 200, b'{"responseCode": 1}'
        if prefix.startswith('https://api.crossref') and self.records[doi] is not None:
            return 200, self.records[doi]
        return 404, b''


DAVIS = '10.1007/s11228-017-0421-z'
IPCC = '10.1017/cbo9781107415324'
MENSHIKOV = '10.1016/j.spa.2014.03.001'
RECORDS = {
    DAVIS: crossref('A three-operator splitting scheme and its optimization applications', ['Davis', 'Yin'], 2017),
    IPCC: crossref('Climate Change 2013 – The Physical Science Basis', ['Intergovernmental Panel on Climate Change'], 2014),
    MENSHIKOV: crossref('Explosion, implosion, and moments of passage times for continuous-time Markov chains',
                        ['Menshikov', 'Petritis'], 2014),
    '10.48550/arxiv.2501.09272': crossref('Proof of the Casas-Alvero conjecture', ['Ghosh'], 2025, 'posted-content'),
}
BIB = """References
[1] D. Davis and W. Yin. A three-operator splitting scheme and its optimization applications.
    Set-Valued Var. Anal. 25 (2017). doi:10.1007/s11228-
    017-0421-z
[2] M. Menshikov and D. Petritis. Explosion, implosion, and moments of passage times for
    continuous-time Markov chains. Stoch. Proc. Appl. 124 (2014).
[3] S. Ghosh. Proof of the Casas-Alvero conjecture. arXiv:2501.09272 (2026).
"""


def meta(works, **extra):
    return {'slug': 'fixture', 'doi': '10.5281/zenodo.111', 'conceptDoi': '10.5281/zenodo.110',
            'relatedWorks': works, **extra}


class Scratch(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.bib = os.path.join(self.dir.name, 'refs.txt')
        with open(self.bib, 'w') as f:
            f.write(BIB)

    def tearDown(self):
        self.dir.cleanup()

    def run_check(self, works, net=None, manuscripts=None, body='', **kw):
        return crc.check_release(meta(works), body, kw.pop('citations', None),
                                 [self.bib] if manuscripts is None else manuscripts,
                                 net or FakeNet(RECORDS), kw.pop('mode', 'online'), kw.pop('ledger', None),
                                 log=lambda *_: None, **kw)


class DoiExtraction(unittest.TestCase):
    def test_balanced_parentheses_and_sici(self):
        text = ('See (doi:10.1016/0024-3795(92)90407-2), and '
                'https://doi.org/10.1002/(SICI)1097-0258(19980430)17:8<857::AID-SIM777>3.0.CO;2-E. Also 10.1000/xyz.')
        self.assertEqual(crc.extract_dois(text), [
            '10.1016/0024-3795(92)90407-2',
            '10.1002/(SICI)1097-0258(19980430)17:8<857::AID-SIM777>3.0.CO;2-E',
            '10.1000/xyz'])

    def test_url_encoded_and_related_work_derivation(self):
        self.assertEqual(crc.doi_of_related_work({'url': 'https://doi.org/10.1002%2F%28SICI%291097'}), '10.1002/(sici)1097')
        self.assertEqual(crc.doi_of_related_work({'url': 'https://arxiv.org/abs/2501.09272v2'}), '10.48550/arxiv.2501.09272')
        self.assertIsNone(crc.doi_of_related_work({'url': 'https://example.org/paper'}))


    def test_pdf_doi_tail_on_its_own_line_stays_in_entry(self):
        text = ('References\n[1] I. Mazari-Fouquer. Another look. Comptes Rendus, 2025. doi: 10.5802/crmath.\n'
                '     747.\n[2] V. Y. Chernyak and N. A. Sinitsyn. Pumping restriction. Phys. Rev. Lett., 2008. doi: 10.1103/PhysRevLett.101.\n'
                '     160601.\n')
        bib = crc.Bibliography([('paper.pdf', text)])
        self.assertEqual(len(bib.entries), 2)
        self.assertEqual(bib.membership('10.5802/crmath.747', None), ('doi', None))
        self.assertEqual(bib.membership('10.1103/physrevlett.101.160601', None), ('doi', None))
        numbered = crc.bibliography_entries('References\n1. Alpha. Title one.\n2. Beta. Title two.\n', 'text')
        self.assertEqual(len(numbered), 2)

    def test_wrapped_doi_tail_followed_by_text_is_rejoined(self):
        text = ('References\n28. A. Author. Something. 2015.\n'
                '29. X. Zhu. Unimodality of independence polynomials. Discrete Appl. Math., doi:10.1016/j.dam.2016.01.\n'
                '030. Preprint: arXiv:1309.7673\n30. B. Other. Next entry. 2019.\n')
        entries = crc.bibliography_entries(text, 'text')
        self.assertEqual(len(entries), 3)
        self.assertIn('10.1016/j.dam.2016.01.030', entries[1])
        self.assertIn('Next entry', entries[2])
        bib = crc.Bibliography([('paper.pdf', text)])
        self.assertEqual(bib.membership('10.1016/j.dam.2016.01.030', None), ('doi', None))

    def test_numbered_list_after_doi_ending_in_dot_still_splits(self):
        text = ('References\n1. Alpha. Title one. doi:10.1000/abc.\n2. Beta. Title two. doi:10.1000/def-\n'
                '3. Gamma. Title three.\n')
        entries = crc.bibliography_entries(text, 'text')
        self.assertEqual(len(entries), 3)
        self.assertIn('Gamma', entries[2])
        self.assertNotIn('Beta', entries[0])

    def test_pdf_underscore_rendered_as_space_is_the_same_doi(self):
        # Airy release PDF (pdftotext): the Bertoin-Biane-Yor chapter DOI ...7943-9_3 is extracted as '...7943-9 3.'
        text = ('References\n[7] J. Bertoin, P. Biane and M. Yor. Poissonian exponential functionals, q-series, q-integrals, and the\n'
                '     moment problem for log-normal distributions. In Seminar on Stochastic Analysis, Random Fields\n'
                '     and Applications IV, Birkhauser (2004), 45-56. https://doi.org/10.1007/978-3-0348-7943-9 3.\n\n'
                '[8] C. Berg. Indeterminate Stieltjes moment problems revisited. Arabian Journal of Mathematics 15\n'
                '     (2026), 561-571. https://doi.org/10.1007/s40065-025-00554-8.\n')
        bib = crc.Bibliography([('paper.pdf', text)])
        self.assertEqual(bib.membership('10.1007/978-3-0348-7943-9_3', None), ('doi', None))
        meta = {'title': 'Poissonian exponential functionals, q-series, q-integrals, and the moment problem for log-normal distributions',
                'authors': ['Bertoin']}
        self.assertEqual(bib.membership('10.1007/978-3-0348-7943-9_3', meta), ('doi', None))
        # Still strict: another chapter, a dropped separator, a longer DOI or a missing tail are not this DOI.
        self.assertEqual(bib.membership('10.1007/978-3-0348-7943-9_4', meta), (None, '10.1007/978-3-0348-7943-93'))
        self.assertEqual(bib.membership('10.1007/978-3-0348-7943-9_3', None), ('doi', None))
        for absent in ('10.1007/978-3-0348-7943-9_31', '10.1007/978-3-0348-7943-_93', '10.1007/978-3-0348-7943-9_3_1', '10.1007/78-3-0348-7943-9_3'):
            self.assertEqual(bib.membership(absent, None), (None, None), absent)
        longer = crc.Bibliography([('paper.pdf', 'References\n[1] X. doi:10.1007/978-3-0348-7943-9 3.1 and more.\n[2] Y. Other.\n')])
        self.assertEqual(longer.membership('10.1007/978-3-0348-7943-9_3', None), (None, None))
        squeezed = crc.Bibliography([('paper.pdf', 'References\n[1] X. doi:10.1007/978-3-0348-7943-93.\n[2] Y. Other.\n')])
        self.assertEqual(squeezed.membership('10.1007/978-3-0348-7943-9_3', None), (None, None))
        # A .bib source is exact: no underscore relaxation there.
        bibtex = crc.Bibliography([('refs.bib', '@incollection{bby, doi = {10.1007/978-3-0348-7943-9 3}}\n')])
        self.assertEqual(bibtex.membership('10.1007/978-3-0348-7943-9_3', None), (None, None))

    def test_wrapped_doi_does_not_admit_absent_doi(self):
        text = ('References\n1. X. Zhu. Unimodality. doi:10.1016/j.dam.2016.01.\n030. Preprint: arXiv:1309.7673\n'
                '2. B. Other. Next entry. 2019.\n')
        bib = crc.Bibliography([('paper.pdf', text)])
        self.assertEqual(bib.membership('10.1016/j.dam.2016.01.031', None), (None, None))


class Gate(Scratch):
    def test_correct_reference_passes(self):
        rep = self.run_check([{'citation': 'Davis and Yin (2017), A three-operator splitting scheme and its '
                                           'optimization applications.', 'url': 'https://doi.org/' + DAVIS}])
        self.assertEqual(rep['status'], 'passed', rep['problems'])

    def test_non_resolving_doi_fails(self):
        rep = self.run_check([{'citation': 'Davis and Yin (2017), A three-operator splitting scheme and its '
                                           'optimization applications.', 'url': 'https://doi.org/10.1007/s10957-016-0917-z'}])
        self.assertEqual(rep['items'][0]['status'], 'NOT-RESOLVING')
        self.assertEqual(rep['status'], 'failed')

    def test_doi_resolving_to_unrelated_work_fails(self):
        rep = self.run_check([{'citation': 'Menshikov and Petritis (2014), explosion, implosion and moments for '
                                           'continuous-time Markov chains.', 'url': 'https://doi.org/10.1017/CBO9781107415324'}])
        self.assertEqual(rep['items'][0]['status'], 'MISMATCH')
        self.assertTrue(any('first author' in r for r in rep['items'][0]['reasons']))

    def test_wrong_first_author_and_year_fail(self):
        rep = self.run_check([{'citation': 'Smith (2009), A three-operator splitting scheme and its optimization '
                                           'applications.', 'url': 'https://doi.org/' + DAVIS}])
        reasons = ' '.join(rep['items'][0]['reasons'])
        self.assertIn('first author', reasons)
        self.assertIn('cited year', reasons)

    def test_evidence_press_deposit_credits_anonymous_not_creator_field(self):
        records = dict(RECORDS, **{'10.5281/zenodo.999': crossref('Candidate evidence bundle for affine slices',
                                                                  ['OpenAI Codex / Anthropic models'], 2026)})
        with open(self.bib, 'a') as f:
            f.write('[4] Anonymous. Candidate evidence bundle for affine slices. doi:10.5281/zenodo.999 (2026).\n')
        ok = self.run_check([{'citation': 'Evidence Press (2026), Candidate evidence bundle for affine slices.',
                              'url': 'https://doi.org/10.5281/zenodo.999'}], FakeNet(records))
        self.assertEqual(ok['status'], 'passed', ok['problems'])
        records['10.1000/other'] = records['10.5281/zenodo.999']
        other = self.run_check([{'citation': 'Anonymous (2026), Candidate evidence bundle for affine slices.',
                                 'url': 'https://doi.org/10.1000/other'}], FakeNet(records))
        self.assertTrue(any('first author' in r for r in other['items'][0]['reasons']))

    def test_preprint_later_version_year_is_accepted(self):
        rep = self.run_check([{'citation': 'Ghosh (v2, 2027), Proof of the Casas-Alvero conjecture.',
                               'url': 'https://arxiv.org/abs/2501.09272'}])
        self.assertEqual(rep['status'], 'passed', rep['problems'])

    def test_own_zenodo_doi_is_skipped(self):
        net = FakeNet(RECORDS)
        rep = self.run_check([{'citation': 'This release.', 'url': 'https://doi.org/10.5281/zenodo.110'}], net)
        self.assertEqual(rep['items'], [])
        self.assertFalse(any('zenodo.110' in c for c in net.calls))

    def test_doi_absent_from_bibliography_fails(self):
        with open(self.bib, 'w') as f:
            f.write('References\n[1] Someone. Unrelated. 2020.\n[2] Other. Unrelated too. 2021.\n')
        rep = self.run_check([{'citation': 'Davis and Yin (2017), A three-operator splitting scheme and its '
                                           'optimization applications.', 'url': 'https://doi.org/' + DAVIS}])
        self.assertEqual(rep['items'][0]['status'], 'NOT-IN-BIBLIOGRAPHY')

    def test_bibliography_title_match_with_different_doi_is_reported(self):
        records = dict(RECORDS, **{'10.1016/j.spa.2014.03.999': RECORDS[MENSHIKOV]})
        with open(self.bib, 'w') as f:
            f.write(BIB.replace('Stoch. Proc. Appl. 124 (2014).', 'Stoch. Proc. Appl. 124 (2014). doi:10.1016/j.spa.2014.03.001'))
        rep = self.run_check([{'citation': 'Menshikov and Petritis (2014), Explosion, implosion, and moments of '
                                           'passage times for continuous-time Markov chains.',
                               'url': 'https://doi.org/10.1016/j.spa.2014.03.999'}], FakeNet(records))
        self.assertIn('lists 10.1016/j.spa.2014.03.001', rep['problems'][0])

    def test_title_membership_without_doi_in_bibliography(self):
        rep = self.run_check([{'citation': 'Menshikov and Petritis (2014), Explosion, implosion, and moments of '
                                           'passage times for continuous-time Markov chains.',
                               'url': 'https://doi.org/' + MENSHIKOV}])
        self.assertEqual(rep['status'], 'passed', rep['problems'])
        self.assertEqual(rep['items'][0]['status'], 'OK')

    def test_page_only_needs_reason(self):
        work = {'citation': 'Davis and Yin (2017), A three-operator splitting scheme and its optimization applications.',
                'url': 'https://doi.org/' + DAVIS, 'pageOnly': True}
        self.assertEqual(self.run_check([work], manuscripts=[])['status'], 'failed')
        work['pageOnlyReason'] = 'Reader context for the splitting method; not cited by the manuscript.'
        self.assertEqual(self.run_check([work], manuscripts=[])['status'], 'passed')

    def test_missing_bibliography_fails_closed(self):
        rep = self.run_check([{'citation': 'Davis and Yin (2017), A three-operator splitting scheme and its '
                                           'optimization applications.', 'url': 'https://doi.org/' + DAVIS}], manuscripts=[])
        self.assertIn('bibliography unavailable', rep['problems'][0])

    def test_body_dois_resolve_and_must_be_in_bibliography(self):
        rep = self.run_check([], body='As shown in doi:10.1007/s11228-017-0421-z and 10.9999/not-real.')
        statuses = {i['doi']: i['status'] for i in rep['items']}
        self.assertEqual(statuses, {DAVIS: 'OK', '10.9999/not-real': 'NOT-RESOLVING'})

    def test_citations_json_must_match_verified_related_works(self):
        cits = [{'id': 'c1', 'citingReleaseSlug': 'fixture', 'citedDoi': '10.1112/plms.12429'}]
        rep = self.run_check([], citations=cits)
        self.assertIn('not a verified relatedWorks DOI', rep['problems'][0])

    def test_unreachable_network_is_unverified_not_passed(self):
        rep = self.run_check([{'citation': 'x', 'url': 'https://doi.org/' + DAVIS}], FakeNet(RECORDS, down=True),
                             mode='auto')
        self.assertFalse(rep['online'])
        self.assertEqual(rep['items'][0]['status'], 'UNVERIFIED')

    def test_offline_ledger_fallback(self):
        work = {'citation': 'Davis and Yin (2017), A three-operator splitting scheme and its optimization applications.',
                'url': 'https://doi.org/' + DAVIS}
        ledger = crc.load_ledger(None)
        online = crc.check_release(meta([work], pdfUrl='https://example.invalid/p.pdf'), '', None, [self.bib],
                                   FakeNet(RECORDS), 'online', ledger, log=lambda *_: None)
        self.assertEqual(online['status'], 'passed')
        self.assertIn(DAVIS, ledger['dois'])
        path = os.path.join(self.dir.name, 'ledger.json')
        crc.save_ledger(path, ledger)
        offline = crc.check_release(meta([work], pdfUrl='https://example.invalid/p.pdf'), '', None, [],
                                    FakeNet({}, down=True), 'offline', crc.load_ledger(path), log=lambda *_: None)
        self.assertEqual(offline['status'], 'passed', offline['problems'])
        stale = crc.check_release(meta([work], pdfUrl='https://example.invalid/new.pdf'), '', None, [],
                                  FakeNet({}, down=True), 'offline', crc.load_ledger(path), log=lambda *_: None)
        self.assertEqual(stale['status'], 'failed')


DAVIS_CITATION = 'Davis and Yin (2017), A three-operator splitting scheme and its optimization applications.'
PROSE = """A note on splitting

The three-operator scheme of Davis and Yin (2017) is the start-
ing point; their convergence rate is used in Section 3. For the Bercovici\u2013Voiculescu
weak continuity result see the list below. Davis\u2013Yin splitting is e\ufb03cient here and the
degree-di\ufb00erence principle is not needed.

References
[1] M. Menshikov and D. Petritis. Explosion, implosion, and moments of passage times for
    continuous-time Markov chains. Stoch. Proc. Appl. 124 (2014).
[2] H. Bercovici and D. Voiculescu. Free convolution of measures with unbounded support.
    Indiana Univ. Math. J. 42 (1993). doi:10.1512/iumj.1993.42.42033
[3] A. Author. An arXiv-only entry. arXiv:2001.00001 (2020).
"""
IUMJ = '10.1512/iumj.1993.42.42033'
REPO = 'https://github.com/example/release-repo'
RELEASE = {'pdfUrl': REPO + '/releases/download/v1.0/main.pdf', 'repoUrl': REPO, 'releaseUrl': REPO + '/releases/tag/v1.0'}
AUDIT_URL = 'https://raw.githubusercontent.com/example/release-repo/v1.0/searches/audit.txt'
SECOND_URL = REPO + '/releases/download/v1.0/second.txt'


class Confirmations(Scratch):
    """manuscriptQuote and registryTitleAbsent: narrow, reasoned, checked against the text, refused when not needed."""

    def setUp(self):
        super().setUp()
        with open(self.bib, 'w', encoding='utf-8') as f:
            f.write(PROSE)

    def quoted(self, quote='scheme of Davis and Yin (2017) is the starting point', reason='Cited in running text only.',
               **extra):
        work = {'citation': DAVIS_CITATION, 'url': 'https://doi.org/' + DAVIS, 'manuscriptQuote': quote, **extra}
        if reason is not None:
            work['manuscriptQuoteReason'] = reason
        return work

    def problems(self, rep):
        return ' | '.join(rep['problems'])

    def test_running_text_citation_fails_without_a_quote(self):
        rep = self.run_check([{'citation': DAVIS_CITATION, 'url': 'https://doi.org/' + DAVIS}])
        self.assertEqual(rep['items'][0]['status'], 'NOT-IN-BIBLIOGRAPHY')

    def test_quote_in_the_manuscript_text_is_accepted(self):
        # The manuscript breaks 'start-/ing' across a line; the quote is compared on letters and digits.
        rep = self.run_check([self.quoted()])
        self.assertEqual(rep['status'], 'passed', rep['problems'])
        self.assertEqual(rep['items'][0]['bibliography'], 'manuscript-quote')

    def test_quote_ignores_case_accents_ligatures_and_punctuation(self):
        rep = self.run_check([self.quoted('DAVIS-YIN SPLITTING IS EFFICIENT HERE; and the degree-difference principle')])
        self.assertEqual(rep['status'], 'passed', rep['problems'])

    def test_quote_must_name_the_work(self):
        # In the manuscript, long enough, reasoned, and about nothing in particular.
        vague = self.run_check([self.quoted('their convergence rate is used in Section 3')])
        self.assertIn('manuscriptQuote does not name the work', self.problems(vague))
        self.assertTrue(crc.quote_names_work('see doi:10.1007/s11228-017-0421-z for the scheme', DAVIS, {}))
        self.assertTrue(crc.quote_names_work('as in arXiv:2501.09272, Section 2', '10.48550/arxiv.2501.09272', {}))
        rec = {'title': 'A three-operator splitting scheme and its optimization applications', 'authors': ['Davis', 'Yin']}
        self.assertTrue(crc.quote_names_work('the three-operator splitting scheme', DAVIS, rec))
        self.assertFalse(crc.quote_names_work('the splitting scheme of the previous section', DAVIS, rec))
        self.assertFalse(crc.quote_names_work('a passage naming nobody and nothing', DAVIS, {'title': '', 'authors': []}))
        self.assertTrue(crc.quote_names_work('Lorentzian polynomials are used', '10.1/x', {'title': 'Lorentzian polynomials'}))

    def test_quote_absent_from_the_manuscript_fails(self):
        rep = self.run_check([self.quoted('the scheme of Davis and Yin (2018) is the starting point')])
        self.assertEqual(rep['items'][0]['status'], 'NOT-IN-BIBLIOGRAPHY')
        self.assertIn('manuscriptQuote is not in the text of the manuscript', self.problems(rep))

    def test_quote_needs_length_and_reason(self):
        self.assertIn('at least 20 letters or digits', self.problems(self.run_check([self.quoted('Davis and Yin')])))
        self.assertIn('at least 20 letters or digits', self.problems(self.run_check([self.quoted(None)])))
        self.assertIn('non-empty manuscriptQuoteReason', self.problems(self.run_check([self.quoted(reason=' ')])))
        self.assertIn('non-empty manuscriptQuoteReason', self.problems(self.run_check([self.quoted(reason=None)])))
        lone = {'citation': DAVIS_CITATION, 'url': 'https://doi.org/' + DAVIS, 'manuscriptQuoteReason': 'No quote.'}
        self.assertEqual(self.run_check([lone])['status'], 'failed')

    def test_quote_is_refused_where_the_reference_list_already_matches(self):
        work = {'citation': 'Menshikov and Petritis (2014), Explosion, implosion, and moments of passage times for '
                            'continuous-time Markov chains.', 'url': 'https://doi.org/' + MENSHIKOV,
                'manuscriptQuote': 'M. Menshikov and D. Petritis. Explosion, implosion', 'manuscriptQuoteReason': 'x'}
        self.assertIn('manuscriptQuote is not needed', self.problems(self.run_check([work])))

    def test_quote_does_not_waive_the_registry_comparison(self):
        work = self.quoted()
        work['citation'] = 'Smith (2009), An unrelated paper.'
        rep = self.run_check([work])
        self.assertEqual(rep['items'][0]['status'], 'MISMATCH')
        missing = self.quoted()
        missing['url'] = 'https://doi.org/10.9999/not-real'
        self.assertEqual(self.run_check([missing])['items'][0]['status'], 'NOT-RESOLVING')

    def test_quote_cannot_be_combined_with_page_only(self):
        work = self.quoted(pageOnly=True, pageOnlyReason='Reader context.')
        self.assertIn('cannot be combined with pageOnly', self.problems(self.run_check([work])))

    def test_quote_source_must_be_a_file_of_the_release(self):
        files = {AUDIT_URL: b'The Davis and Yin splitting paper (DOI 10.1007/s11228-017-0421-z) was inspected.',
                 SECOND_URL: 'Second manuscript. [3] D. Davis and W. Yin, A three-operator splitting scheme.'.encode()}
        net = lambda: FakeNet(RECORDS, files=files)
        run = lambda work, **m: crc.check_release(meta([work], **{**RELEASE, **m}), '', None, [self.bib], net(),
                                                  'online', None, log=lambda *_: None)
        tagged = self.quoted('Davis and Yin splitting paper (DOI 10.1007/s11228-017-0421-z)', manuscriptQuoteSource=AUDIT_URL)
        self.assertEqual(run(tagged)['status'], 'passed')
        second = self.quoted('D. Davis and W. Yin, A three-operator splitting scheme', manuscriptQuoteSource=SECOND_URL)
        self.assertEqual(run(second)['status'], 'passed')
        # The same quote is not in the main manuscript, so the source is what carries it.
        self.assertIn('not in the text of the manuscript',
                      self.problems(run(self.quoted('D. Davis and W. Yin, A three-operator splitting scheme'))))
        self.assertIn('not in the text of ' + AUDIT_URL, self.problems(run(self.quoted(manuscriptQuoteSource=AUDIT_URL))))
        for foreign in ('https://example.org/elsewhere.txt', AUDIT_URL.replace('/v1.0/', '/main/'),
                        REPO + '/releases/download/v2.0/second.txt', REPO + '/releases/download/v1.0/',
                        REPO + '/releases/download/v1.0/../v2.0/x.txt', AUDIT_URL + '?token=1', None, 7,
                        AUDIT_URL.replace('/v1.0/', '/v1.0/%2e%2e/main/'), AUDIT_URL.replace('https://', 'https://x@')):
            rep = run(self.quoted(manuscriptQuoteSource=foreign))
            self.assertIn('manuscriptQuoteSource must be a file of this release', self.problems(rep), foreign)
        gone = self.quoted(manuscriptQuoteSource=REPO + '/releases/download/v1.0/absent.txt')
        self.assertIn('cannot download manuscriptQuoteSource', self.problems(run(gone)))
        # Without a GitHub release recorded, only the folder of the manuscript PDF counts.
        self.assertIn('must be a file of this release', self.problems(run(tagged, releaseUrl=None)))

    def test_quote_with_a_source_serves_a_release_that_has_no_manuscript_pdf(self):
        files = {AUDIT_URL: b'The Davis and Yin splitting paper (DOI 10.1007/s11228-017-0421-z) was inspected.'}
        release = {k: v for k, v in RELEASE.items() if k != 'pdfUrl'}
        work = self.quoted('Davis and Yin splitting paper (DOI 10.1007/s11228-017-0421-z)', manuscriptQuoteSource=AUDIT_URL)
        rep = crc.check_release(meta([work], **release), '', None, [], FakeNet(RECORDS, files=files), 'online', None,
                                log=lambda *_: None)
        self.assertEqual(rep['status'], 'passed', rep['problems'])
        bare = crc.check_release(meta([self.quoted()], **release), '', None, [], FakeNet(RECORDS), 'online', None,
                                 log=lambda *_: None)
        self.assertIn('manuscript unavailable', self.problems(bare))

    def test_quote_offline_needs_the_same_quote_in_the_ledger(self):
        ledger = crc.load_ledger(None)
        args = dict(pdfUrl='https://example.invalid/p.pdf')
        online = crc.check_release(meta([self.quoted()], **args), '', None, [self.bib], FakeNet(RECORDS), 'online',
                                   ledger, log=lambda *_: None)
        self.assertEqual(online['status'], 'passed', online['problems'])
        offline = lambda work: crc.check_release(meta([work], **args), '', None, [], FakeNet({}, down=True), 'offline',
                                                 json.loads(json.dumps(ledger)), log=lambda *_: None)
        self.assertEqual(offline(self.quoted())['status'], 'passed')
        self.assertIn('cannot be checked offline', self.problems(offline(self.quoted('their convergence rate is used in Section 3'))))
        # A quote recorded in the ledger admits that quote only: the same DOI without it is not a member.
        plain = {'citation': DAVIS_CITATION, 'url': 'https://doi.org/' + DAVIS}
        self.assertIn('manuscript bibliography unavailable', self.problems(offline(plain)))

    def titleless(self, **extra):
        return {'citation': 'Bercovici and Voiculescu (1993), Free convolution of measures with unbounded support.',
                'url': 'https://doi.org/' + IUMJ, **extra}

    def records(self, title=''):
        return dict(RECORDS, **{IUMJ: crossref(title, ['Bercovici', 'Voiculescu'], 1993)})

    def test_registry_record_without_title_fails_unless_declared(self):
        rep = self.run_check([self.titleless()], FakeNet(self.records()))
        self.assertIn('registry record has no title to compare', self.problems(rep))
        explicit = self.run_check([self.titleless(title='Free convolution of measures with unbounded support')],
                                  FakeNet(self.records()))
        self.assertIn('registry record has no title to compare', self.problems(explicit))
        declared = self.titleless(registryTitleAbsent=True, registryTitleAbsentReason='Crossref holds no title.')
        ok = self.run_check([declared], FakeNet(self.records()))
        self.assertEqual(ok['status'], 'passed', ok['problems'])
        self.assertIn('non-empty registryTitleAbsentReason',
                      self.problems(self.run_check([self.titleless(registryTitleAbsent=True)], FakeNet(self.records()))))

    def test_title_absent_is_refused_once_the_registry_has_a_title(self):
        declared = self.titleless(registryTitleAbsent=True, registryTitleAbsentReason='Crossref holds no title.')
        rep = self.run_check([declared], FakeNet(self.records('Free convolution of measures with unbounded support')))
        self.assertIn('registryTitleAbsent is not needed', self.problems(rep))

    def test_title_absent_still_needs_the_doi_in_the_reference_list_and_the_author(self):
        declared = self.titleless(registryTitleAbsent=True, registryTitleAbsentReason='Crossref holds no title.')
        with open(self.bib, 'w', encoding='utf-8') as f:
            f.write(PROSE.replace(' doi:' + IUMJ, ''))
        self.assertEqual(self.run_check([declared], FakeNet(self.records()))['items'][0]['status'], 'NOT-IN-BIBLIOGRAPHY')
        quoted = dict(declared, manuscriptQuote='For the Bercovici–Voiculescu weak continuity result',
                      manuscriptQuoteReason='Named in the text.')
        self.assertIn('registryTitleAbsent cannot be combined', self.problems(self.run_check([quoted], FakeNet(self.records()))))
        page = dict(declared, pageOnly=True, pageOnlyReason='Context.')
        self.assertIn('registryTitleAbsent cannot be combined', self.problems(self.run_check([page], FakeNet(self.records()))))
        with open(self.bib, 'w', encoding='utf-8') as f:
            f.write(PROSE)
        wrong = dict(declared, citation='Smith (1993), Free convolution of measures with unbounded support.')
        self.assertIn('first author', self.problems(self.run_check([wrong], FakeNet(self.records()))))

    def test_title_absent_takes_the_manuscript_reference_in_place_of_the_title(self):
        # A registry record with no title, author or year compares nothing, so the manuscript's entry must.
        sparse = dict(RECORDS, **{IUMJ: json.dumps({'message': {'title': [], 'type': 'journal-issue'}}).encode()})
        declared = self.titleless(registryTitleAbsent=True, registryTitleAbsentReason='Crossref holds no title.')
        self.assertEqual(self.run_check([declared], FakeNet(sparse))['status'], 'passed')
        other = dict(declared, citation='Smith (1993), On something else entirely.')
        self.assertIn('does not match the manuscript reference list beside this DOI',
                      self.problems(self.run_check([other], FakeNet(sparse))))
        # The comparison does not depend on entry splitting: a year at the start of a line cuts the entry here.
        with open(self.bib, 'w', encoding='utf-8') as f:
            f.write(PROSE.replace('Indiana Univ. Math. J. 42 (1993). doi:', 'Indiana Univ. Math. J. 42,\n    1993. doi:'))
        self.assertEqual(self.run_check([declared], FakeNet(sparse))['status'], 'passed')
        blank = dict(RECORDS, **{IUMJ: crossref('  ', ['Bercovici', 'Voiculescu'], 1993)})
        self.assertEqual(self.run_check([declared], FakeNet(blank))['status'], 'passed')
        # An arXiv identifier in the list is not the DOI itself.
        ax = '10.48550/arxiv.2001.00001'
        arxiv = {'citation': 'Author (2020), An arXiv-only entry.', 'url': 'https://arxiv.org/abs/2001.00001',
                 'registryTitleAbsent': True, 'registryTitleAbsentReason': 'No title registered.'}
        rep = self.run_check([arxiv], FakeNet(dict(RECORDS, **{ax: crossref('', ['Author'], 2020)})))
        self.assertIn('needs the DOI itself', self.problems(rep))

    def test_confirmation_fields_are_typed_and_never_silently_ignored(self):
        records = FakeNet(self.records())
        for flag in ('true', 1, False, None):
            work = self.titleless(registryTitleAbsent=flag, registryTitleAbsentReason='Crossref holds no title.')
            self.assertIn('registryTitleAbsent must be true', self.problems(self.run_check([work], records)), flag)
        orphan = self.titleless(registryTitleAbsentReason='Crossref holds no title.')
        self.assertIn('registryTitleAbsent must be true', self.problems(self.run_check([orphan], records)))
        for reason in (['a', 'list'], {'why': 'x'}, 7, True):
            work = self.titleless(registryTitleAbsent=True, registryTitleAbsentReason=reason)
            self.assertIn('non-empty registryTitleAbsentReason', self.problems(self.run_check([work], records)), reason)
            self.assertIn('non-empty manuscriptQuoteReason', self.problems(self.run_check([self.quoted(reason=reason)])), reason)
        # An entry with no DOI is not checked at all, so it cannot carry a confirmation.
        for extra in ({'manuscriptQuote': 'scheme of Davis and Yin (2017) is the starting point', 'manuscriptQuoteReason': 'x'},
                      {'registryTitleAbsent': True, 'registryTitleAbsentReason': 'x'}):
            rep = self.run_check([{'citation': 'A web page.', 'url': 'https://example.org/page', **extra}])
            self.assertIn('this entry gives neither', self.problems(rep))
        self.assertEqual(self.run_check([{'citation': 'A web page.', 'url': 'https://example.org/page'}])['status'], 'passed')

    def test_release_file_prefixes(self):
        self.assertEqual(crc.release_file_prefixes(RELEASE),
                         [REPO + '/releases/download/v1.0/', REPO + '/releases/download/v1.0/',
                          'https://raw.githubusercontent.com/example/release-repo/v1.0/'])
        self.assertEqual(crc.release_file_prefixes({'pdfUrl': 'https://zenodo.org/records/1/files/p.pdf'}),
                         ['https://zenodo.org/records/1/files/'])
        self.assertEqual(crc.release_file_prefixes({'repoUrl': REPO, 'releaseUrl': 'https://github.com/other/repo/releases/tag/v1'}), [])
        self.assertEqual(crc.release_file_prefixes({}), [])


class Emit(unittest.TestCase):
    def test_emit_takes_dois_verbatim_from_bib(self):
        with tempfile.TemporaryDirectory() as d:
            p = os.path.join(d, 'refs.bib')
            with open(p, 'w') as f:
                f.write('@article{dy,\n  title = {A three-operator splitting scheme},\n  doi = {10.1007/s11228-017-0421-z},\n}\n'
                        '@book{nodoi,\n  title = {No DOI here},\n}\n')
            out = crc.emit_related_works([p])
        self.assertEqual(out, [{'citation': 'A three-operator splitting scheme',
                                'url': 'https://doi.org/10.1007/s11228-017-0421-z', 'bibliographySource': 'refs.bib'}])


class ChangedReleases(unittest.TestCase):
    def test_changed_slugs_from_git(self):
        with tempfile.TemporaryDirectory() as d:
            def git(*a):
                subprocess.run(['git', *a], cwd=d, check=True, capture_output=True)
            git('init', '-q', '-b', 'main')
            git('config', 'user.email', 'f@example.invalid')
            git('config', 'user.name', 'Fixture')
            for s in ('a', 'b'):
                os.makedirs(os.path.join(d, 'papers', s))
                with open(os.path.join(d, 'papers', s, 'meta.json'), 'w') as f:
                    f.write('{}')
            git('add', '.')
            git('commit', '-qm', 'base')
            git('checkout', '-qb', 'pr')
            with open(os.path.join(d, 'papers', 'b', 'body.md'), 'w') as f:
                f.write('x')
            git('add', '.')
            git('commit', '-qm', 'change b')
            self.assertEqual(crc.changed_slugs(d, 'main'), ['b'])


class NonLatinTitles(unittest.TestCase):
    """A registry title without a Latin word is compared in its own script; every other title as before."""
    JA = {'title': '斜面流に起る転波列', 'authors': ['東郷'], 'years': [1979]}
    RU = {'title': 'Катящиеся волны в кольцевом канале', 'authors': ['Истомина'], 'years': [2014]}

    def ok(self, meta, citation):
        return crc.match_citation(meta, citation)[0]

    def test_exact_titles_match(self):
        self.assertTrue(self.ok(self.JA, 'H. Tougou, 斜面流に起る転波列 [Roll waves in slope flow], Nagare 11 (1979).'))
        self.assertTrue(self.ok(self.RU, 'M. A. Istomina, Катящиеся волны в кольцевом канале [Roll waves], 54 (2014).'))

    def test_wrong_or_missing_titles_fail(self):
        self.assertFalse(self.ok(self.JA, 'H. Tougou, 斜面流に起る衝撃波 [Shocks], Nagare 11 (1979).'))
        self.assertFalse(self.ok(self.JA, 'H. Tougou, Roll waves in slope flow, Nagare 11 (1979).'))
        self.assertFalse(self.ok(self.RU, 'M. A. Istomina, Поющие пузыри в прямом канале, 54 (2014).'))
        self.assertFalse(self.ok(self.RU, 'M. A. Istomina, Roll waves in an annular channel, 54 (2014).'))

    def test_wrong_year_still_fails(self):
        self.assertFalse(self.ok(self.JA, 'H. Tougou, 斜面流に起る転波列, Nagare 11 (1990).'))

    def test_latin_titles_use_only_latin_words(self):
        self.assertEqual(crc.containment('Волны roll waves', 'roll waves'), 1.0)
        self.assertEqual(crc.containment('!!!', '!!!'), 0.0)


if __name__ == '__main__':
    unittest.main()
