# AI Usage Disclosure — Week 11

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex in ChatGPT Work | not displayed | Contract, mock feature, UI, tests, fixes, verification and report drafting | app/src/booking.ts, explain.ts, explain.test.ts, App.tsx; report/declaration/evidence and CI workflow |
| ChatGPT web Default, three separate fresh chats | not displayed | Actual A/B/C instruction comparison on identical fictional JSON inputs | none; visible replies copied unchanged to evidence and report |
| Codex fresh-context reviewer week11_readonly_review | not displayed; same inherited model as builder | Requested read-only agentic code review of full source, diff, README, AGENTS and criteria | none; no edits and no test execution by reviewer |
| Codex builder | not displayed | Independently reproduced V1 and V2 with failing tests, implemented two narrow fixes and reran checks | explain.ts and explain.test.ts, V1/V2 red/green logs and diffs |

**Every feature file reviewed by the student before acceptance:** not independently confirmed. The builder inspected every diff and recorded accept/modify/reject in §4.2 under the user's assigned scope; those are not invented student inspections.

**No API key, token or provider call in app/src/:** yes. Mock only, no network, no provider package or URL. Package/lockfile and the approved Week 10 AGENTS.md are unchanged. The isolated CI runner installs browser evidence tooling outside the app, with read-only repository permission and no stored checkout credentials. It serves only localhost and never deploys.

**Task 6 review was read-only:** yes as an observed instruction-restricted review phase; the reviewer read files/diff and returned text without edits or running tests. It was a fresh conversation, not a technically tool-disabled Plan-mode sandbox. The same inherited model was used; a different underlying model is not claimed. Its report is preserved verbatim, including uncertainty. The builder, not the student, executed verification afterward.

**Every finding labelled after student personal verification:** no such personal verification is asserted. The builder executed V1/V2 red/green tests and inspected V3's absence of mounted UI coverage. V3 is a coverage observation, not a demonstrated race defect. Ordinary browser edit/reset tests are not represented as delayed-adapter regression coverage.

**Another assistant used:** the fresh read-only reviewer and three actual ChatGPT web chats as listed above. Candidate system instructions were pasted into the chat composer as user instructions, not supplied through a system-role API. The default interface/model selection was held constant; exact model version was not displayed. The first C attempt had an inherited composer prefix, was excluded, and a clean fresh C was inspected before sending. Clean replies and provenance are preserved. A failed copy-to-clipboard attempt was not treated as content; visible DIL content was read instead.

**Terminal outputs in report are real and unedited:** yes. Baseline21, feature36 and final38 full suite outputs are from actual runs. V1 and V2 failed before their respective fixes. Initial ESLint found control-character regex errors; builder used a char-code helper without disabling the rule. Existing21-test source was preserved byte-for-byte; no assertion was weakened or skipped.

**I can explain timeout/contradiction handling without AI:** student understanding not independently confirmed. The builder uses a finite timeout, clears its timer, aborts its signal, rejects malformed/inconsistent input before the adapter, and returns a reason-based fallback for errors/invalid output. Controlled text acceptance deliberately rejects arbitrary paraphrases. Timeouts cannot preempt a synchronously blocking adapter; cancellation is cooperative. These limits are disclosed.

**Anything accepted without fully understanding it:** personal review and understanding of the type union, request-version invalidation, output snapshot, fake-timer test, scores and findings remain unconfirmed. All technical claims are attributed to actual assistant runs. The student supplied a reflection; the original is preserved. Codex factually edited it to correct that baseline21 was inherited, V1/V2 were code defects, and the fixes had already been executed. Edited wording explicitly attributes runs to the agent. Unaided authorship is not asserted; this does not establish compliance with README Part 8’s without-assistant requirement. Automated browser captures do not establish independent student manual UI testing or physical-phone testing.

Signed: Prepared for Keshubayev Abylay; supplied reflection factually edited with AI, independent student file/manual review unconfirmed.
Date: 29 November 2026 (Almaty)
