# AI Usage Disclosure — Week 12

AI use level D. Actual agent work and student-supplied statements are distinguished below.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex in ChatGPT Work Mode | not displayed | Contract, code under deck prompt, tests, UI operation, report and checks | app/src/validation.ts, campusAvailability.ts, campusAvailability.test.ts, App.tsx, campus.css, main.tsx; app/index.html; report/declaration/evidence; root CI workflow |
| Google Sheets | free core features; existing account billing not inspected | Real low-code formula engine, input form and dropdown; Gemini NOT used | Live private spreadsheet and exact lowcode/ text configuration exports |
| Same implementing Codex | not displayed | Exact deck comparison prompt and evidence; same-assistant limitation | evidence/comparison-prompt.txt, comparison-answer.txt; lab-report.md §9 |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** no — agent reviewed source/diff and recorded proposed decisions; full student independent file review is not confirmed.

**The contract and T1–T8's expected results were committed before either build:** yes — dcedbc7 after baseline a717479 and before source implementation or spreadsheet creation.

**No booking rule was changed to make one build pass:** yes — booking.ts / lib/availabilityPolicy.ts unchanged. Week 12 adapter normalizes the assigned start/duration contract first.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes — actual Vitest and Chromium/Sheets UI outputs; no Week 11 mock explanation decides any T result.

**I tested only my own builds and my own account in §8:** yes — agent used the user's own project and account. No vendor scan.

**I labelled every claim in §9.3 after checking it myself:** no — agent performed the documented evidence checks. Student independent repetition is not inferred.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** no — same Codex throughout; fresh ChatGPT navigation was blocked by browser policy, not bypassed. No separate reviewer/model claimed.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes — exact baseline outputs; final raw outputs in evidence/code-*.txt. Summaries/timings/claim checks are analysis, not raw output. Private sheet identifier was removed only from metadata before repository publication; output observations/formulas were unchanged.

**Anything I accepted from the AI without fully understanding it:** full student source/formula review has not been confirmed. Student reports rechecking T7/T8 logic and not yet examining npm audit. Agent proposals/checks do not certify student understanding or production safety.

Reflection: student supplied Russian text. At explicit student request AI corrected two factual terms (B1/B2 booking IDs rather than cell addresses; T7 interval specified). No new personal experience/verification added. Original is evidence/reflection-student-original.txt. Edited text is not claimed as entirely without AI assistance.

Prepared by Codex for Keshubayev Abylay; not a forged student signature.
Date: 2026-12-06.
