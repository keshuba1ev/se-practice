# AI Usage Disclosure — SIS 06

Generative AI use level D. The student remains responsible for the submission.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex in ChatGPT Work Mode | GPT-6 system-provided identity; deployed identifier not displayed | New code build, shared contract draft, tests, Sheets configuration, evidence, report assembly and Git operations | code/, lowcode/, evidence/, report.md, submission.yml, AI_USAGE.md and root CI workflow |
| Separate authorised chat-only Codex reviewer | GPT-6 base identity; deployed identifier unavailable | Read-only review of pasted original source; five findings and confirmation | none — no tools, commands or file access permitted |

**The low-code platform's built-in AI:** not used. Only ordinary Google Sheets formulas and free spreadsheet functions were used. No subscription was bought. Existing account billing was not audited.

**The code review ran in a mode where the assistant could not modify files, and git status showed no change afterwards:** yes, no reviewer-induced change. The reviewer received pasted text and made no tool calls. Main-agent evidence/CI edits and later fixes were separate. Review scope and source hashes are in evidence/review-integrity.json.

**Every finding was labelled after the file was opened or the case run:** yes by the main AI agent; the student approved the labels/priorities from evidence summaries. The student's own statement about personal review is preserved verbatim; agent execution is not claimed as student execution.

**The eight test cases were written before either version was built:** yes, commit0864865, after the empty/new baseline9e73a09 and before initial build80974b9.

**No simulated or mocked result is counted as PASS:** yes. T8 contains genuinely invalid event numbers. The intentionally altered owned-page fixture is labelled a regression fixture, outside the common eight-case denominator.

**Only our own application or our own account was tested:** yes. No scanning of Google, university infrastructure or unrelated systems occurred.

**Acceptance criteria, labels, verdicts, threat model, selection, decision and reflection are all written by the student alone:** no. The agent drafted the contract details, criteria, report prose and test evidence. The student chose the feature, approved risk priorities and threat model, selected code-based and Ready with conditions, and supplied the 161-word reflection without agent rewriting. AI assistance is disclosed rather than presenting agent prose as independent student writing.

**Every output in report.md is pasted from a real run, unedited:** yes. Full raw files are retained; comparison cells are explicitly summaries rather than verbatim logs. The original review answer and follow-up answer are unedited. The reflection is the user's exact message, dated before the final browser confirmation.

**No real credentials, payment information, student records or personal application data in sis-06/:** yes. Application data is fictional. Required submission identity is the only real student metadata. The private workbook URL/identifier is omitted; screenshot excludes account details.

**Anything accepted without fully understanding it:** the student says final browser logs and reserved-specific test coverage still need personal review. Agent checks do not replace that review. The hosted Google platform and full toolchain security were not audited.

Known mistakes and limits: the reviewer inferred a possible missing export from an abbreviated excerpt; actual source disproved it. The agent initially pasted apostrophe-prefixed values into already-text-formatted LIVE cells, then corrected them. The first XSS test retained invalid catalog data from T8; this expectation was corrected and the whole browser suite rerun. Native XLSX export returned an inaccessible path, so only reproducible formula TSV export is claimed. Timings are narrowly measured automation windows with explicit exclusions, not invented student labour.

Student: Keshubayev Abylay
Date: 2026-12-11
Assembled by Codex; this file is a disclosure, not a claim of an independent student execution.
