# AI Usage Disclosure — Week 13

Generative AI use level D. The student remains responsible for the accuracy and honesty of this submission.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex in ChatGPT Work Mode | GPT-6 base identity; deployment identifier not displayed | Copy baseline, README, issue/PR drafts, message change, regression tests, commands, screenshots, CI and report assembly | Feature edits only app/src/campusAvailability.ts and app/src/durationFeedback.test.ts; report/evidence/workflow on week-13 separately |
| Same current chat, simulated review | GPT-6, no separate model call claimed | Read-only security/performance/test review of actual diff | none during source review; answer recorded afterward in evidence/ and lab-report.md |
| Same current chat, task design | GPT-6, no separate model call claimed | Exact deck prompt applied to bounded background-agent specification | none in app; plan recorded in evidence/ and report |

**Every line of the change and test was read by the student before commit:** not confirmed. The AI agent wrote, inspected, tested and committed the code; independent student reading of every line is not claimed.

**The PR was approved by a classmate, never by the author or another account of theirs:** no classmate approval occurred. No self-approval occurred either. The user explicitly asked to proceed without a partner; this does not satisfy the human-review requirement. NO MERGE is recorded.

**Reviewer never pushed, merged or committed suggestions:** yes, there was no reviewer. This is absence of reviewer activity, not evidence of a completed review.

**Student-authored comments on a classmate's PR:** not performed. No classmate URL was supplied, no comments were posted, and no reciprocal review was fabricated.

**AI findings classified after checking:** the main agent checked source and real outputs. The student explicitly selected unsupported/security, unverified/performance and confirmed/tests after receiving the evidence summaries. Agent runs are not described as student-run commands.

**Another assistant used:** no separate assistant/model session or paid/background agent was used for this practice. Parts7–8 were simulated/designed in the current chat. The background task was not executed; the student explicitly accepted its10-minute scope and safeguards.

**Every terminal output in lab-report.md pasted from a real run, unedited:** yes. Test-case table cells are labelled summaries of actual browser readbacks, not invented terminal output. Raw before/after logs, red failure, green suite and browser JSON are retained. Baseline60 tests; regression red2 failed/61 passed; feature63 passed. The temporary observation test adds one case only while collecting evidence and is excluded from those suite counts.

**Reflection:** the student supplied the original draft and explicitly asked to proofread it. Limited AI edits clarify that the two red failures were expected checks of the old message and replace “automatic check” with “review”. Both original and edited text are preserved in evidence/. The edited reflection has126 words. It is not falsely described as an entirely unassisted final text; the course's unassisted-reflection requirement remains for the grader to assess.

**Anything accepted without full personal understanding:** independent human code review and reciprocal review remain missing. The student has not claimed to execute the AI's commands. Existing dependency advisories were inherited unchanged and are outside this message-only change; no production release is authorised.

**Merge boundary:** feature de4602e is only on fix/duration-feedback / PR20. Its changes and new regression test have not been copied directly to week-13. Checker failures caused by the unmerged test and missing classmate are listed honestly in report9.5 and submission.yml. The submission PR into main also remains open.

Student: Keshubayev Abylay
Date: 2026-12-11
Assembled by Codex, with user choices and assistance disclosed.
