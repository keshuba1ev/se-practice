# AI Usage Disclosure — SIS 05

Level D. Actual assistant work, student decisions and limits are distinguished; no unaided authorship of the whole report is claimed.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex in ChatGPT Work Mode | not displayed | Baseline import/checks, instructions/README, probes, red-green mitigations, diff inspection, report/declaration, CI | project/AGENTS.md, README.md, src/lib/availabilityPolicy.ts, src/booking.ts, src/lib/availability.ts, src/lib/types.ts, two risk test files; report/evidence/submission; root workflow |
| Separately authorized fresh-context Codex reviewer | not displayed; no different-model claim | Chat-only risk review, no-pattern review, mitigation proposal; three actual exchanges | none: supplied excerpts only, all tools/commands/writes forbidden |
| Student | own supplied words | Main weaknesses, no-pattern decision, risk priorities/scores, revised NO-GO, needs_review refinement, reflection and reported personal reading | Statements transcribed in report; reflection-student.txt preserves supplied text |

**The risk review ran in a mode where the assistant could not modify files, and git status showed no change afterwards:** chat-only protocol; reviewer used no tools or filesystem, only pasted excerpts. Project hashes and git status matched before/after the initial review. No OS-enforced removal of tool capabilities is asserted.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no independent student execution of every check is claimed. The implementing agent performed fresh verification; the student supplied priorities, read the stated diffs/advisory and reconsidered R3. Labels were formatted by the agent from that evidence; the whole table is not claimed as unaided student prose.

**Every change to project/ was reviewed by me as a diff before I accepted it:** the implementing agent inspected saved R1/R2/refinement diffs. Student reports reading R1/R2 diffs, rejected ordinary Unavailable for corrupted data and requested a distinct needs_review status. Their response preceded the final refinement diff; full independent post-refinement review has not been confirmed. Do not treat initial task authorization as proof of personal line-by-line review.

**AGENTS.md: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:** implementer manually read project/AGENTS.md; relevant instructions were pasted into the reviewer context. Automatic loading is not assumed.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement, written by me:** partly. Student supplied the main-weakness judgment, no-pattern decision, R1/R2 priority, R4 score increase, final R3=6/NO-GO and data-review preference in their own responses. Agent produced technical evidence and formatted tables/prose; unaided authorship of every required judgment is not asserted. The final reflection is student-supplied wording; only the AGENTS.md hyperlink was changed to code formatting, with original preserved.

**Every output in report.md was pasted from a real run, unedited:** yes. Exact baseline, pattern, red, green and refinement runs are preserved. Summaries and evidence interpretations are prose, not fake terminal output. Reviewer outputs are retained without editing.

**No real credentials, confidential data or personal data are anywhere in sis-05/:** project fixtures are fictional; no secrets or real timetable/user records included. Only the required coursework student name/ID/group metadata appears in the report/declaration; it was explicitly requested by the assignment and supplied by the user. Git author metadata is the existing user's identity.

**Anything I accepted from the AI without fully understanding it:** complete independent student rerun and post-refinement file review remain unconfirmed. Reviewer's fractional-minute observation was not adopted as a new restriction. Initial user assumption that production-only zero proves safety was corrected using advisory evidence; user explicitly revised to R3=6 and NO-GO. No silent repair, dependency update or deployment was performed.

Three real reviewer exchanges are in §11 with prompts/outputs under evidence/. No prompt exchange or run was fabricated. The prompt itself was AI-assisted; personal-judgment sections include assistant formatting, transparently. A green structural checker is not a guarantee of full rubric credit for unaided student work.

Prepared by Codex for Keshubayev Abylay; no forged student signature.
Date:2026-12-06.
