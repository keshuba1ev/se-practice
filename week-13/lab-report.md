# Week 13 — Lab report

**Name:** Keshubayev Abylay
**Group:** 16:00–19:00 (no group code)
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| Field | Value |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | e08a9739f65199be31af5145b06b36109859704f |
| Stack (language, framework, test runner) | TypeScript, React18, Vite5, Vitest3.2.4; Node24 workspace/Node22 CI |
| Test command | cd week-13/app && npm test |
| My GitHub username | keshuba1ev |
| My reviewer's GitHub username (reviews my PR) | not provided (no classmate) |
| The classmate whose PR I review (GitHub username) | not provided (no classmate) |
| AI chat for Parts 7–8 (tool) | Codex in ChatGPT Work Mode, current chat |
| Its exact model (with its version, or `not displayed`) | GPT-6 (deployment identifier not displayed) |

Starting source: Week12 commit679afc826fbf8a7602ea4d8f21a7548b6a4493bd. Tracked app files were copied without dependencies or generated outputs; baseline added app/README.md, and the existing .gitignore was verified. AGENTS.md was read before edits. It uses older AC numbering; the Week13 issue criteria use the current README's exact AC2/AC6 wording.

The user explicitly asked to proceed without a classmate. No collaborator, review, approval or reciprocal review has been invented. This is a technical submission with the human-collaboration requirement incomplete. NO MERGE preserves the gate but does not make missing human review complete.

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| Field | Value |
| --- | --- |
| Setup command in `app/README.md` | npm ci --ignore-scripts |
| Test command in `app/README.md` | npm test |
| What `app/.gitignore` excludes | .env, node_modules, dist, logs, local/editor outputs |

Actual output of git check-ignore -v from repository root:

```text
week-13/app/.gitignore:23:.env	week-13/app/.env
week-13/app/.gitignore:9:node_modules	week-13/app/node_modules
```

Dependencies used for local checks were then moved outside app/ before the course checker, so the submitted source folder contains no installed packages. No dependency manifest or lockfile was changed.

### 2.2 The baseline tests

Command: cd week-13/app && npm test. Actual unedited baseline output:

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 /workspace/scratch/ab26a17e9871/week13-work/week-13/app

 ✓ src/explain.test.ts (17 tests) 11ms
 ✓ src/campusAvailability.test.ts (22 tests) 9ms
 ✓ src/booking.test.ts (21 tests) 8ms

 Test Files  3 passed (3)
      Tests  60 passed (60)
   Start at  23:02:30
   Duration  496ms (transform 162ms, setup 0ms, collect 220ms, tests 27ms, environment 0ms, prepare 336ms)
```

Baseline60/60; typecheck, lint and build also succeeded. Separate exact outputs are in evidence/baseline-typecheck.txt, baseline-lint.txt and baseline-build.txt. The seven fixed-case observations are in before-cases.txt; its temporary observation test is additional to the baseline suite count and was removed before commit.

## 3. Task 2 — the issues

### 3.1 Two issues

| Field | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #18 | #19 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | Old message gives120 limit but omits entered duration and next action | Existing test checks too_long but does not pin the detailed message |
| Expected behaviour | 121-minute feedback names121,120 and Choose120 minutes or less | C3 pins reason and message; C2 stays available at120 |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes.; AC6 invalid inputs show understandable feedback. | C3 checked with121 and120/action; C2 remains available; AC2 andAC6 quoted in issue |
| Owner (assignee) | keshuba1ev | keshuba1ev |
| Labels | enhancement | bug |
| Status (board column or open / closed) | open; awaiting human review and gate | open; awaiting human review and gate |
| Linked to | Feature PR #20; related regression issue #19 | Related to #18; feature PR #20 |

### 3.2 The board

evidence/issues.jpg is an actual GitHub issue-list screenshot showing #18 and #19 open, with enhancement/bug labels and the author as assignee. The README permits the issue list instead of a Project board. No fabricated board or issue status is claimed.

![Issues](evidence/issues.jpg)

## 4. Task 3 — the branch and the change

### 4.1 The branch

| Field | Value |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 baseline e08a973; separate feature worktree |

### 4.2 Its commits

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| f07553b | test: pin C3 duration feedback and C2 boundary (#19) | #19 |
| de4602e | fix: explain entered duration and 120-minute limit (#18) | #18 |

The first commit captures a real red regression. The second makes it green. Only app/ files are changed on this branch; report, logs, screenshots, workflow and diff are committed separately on week-13. Server timestamps are real.

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| app/src/campusAvailability.ts | Only too_long message formatting, using validated end minus start | #18 |
| app/src/durationFeedback.test.ts | New C3 exact-feedback/reason checks, C2 boundary and122-minute feedback; exists on feature branch only | #19 |

Feature PR #20 changes exactly two files. app/src/booking.ts, src/lib/availabilityPolicy.ts, validation.ts, App.tsx, package.json and package-lock.json are byte-identical between baseline and feature, verified in evidence/verification.json. The new test remains off week-13 until a permitted merge; any source-presence checker failure caused by this is disclosed rather than bypassing the gate.

### 4.4 The message, before and after

| Version | Message for11:30,121 min |
| --- | --- |
| Before (baseline) | Unavailable: duration must not exceed 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. |

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30,0 min | invalid_time | invalid_time; Enter valid HH:MM clocks and a positive whole duration within this day; choose yes or no for blocked. | invalid_time; Enter valid HH:MM clocks and a positive whole duration within this day; choose yes or no for blocked. | PASS |
| C2 | 11:30,120 min | available | available; Available: this interval does not overlap a booking. | available; Available: this interval does not overlap a booking. | PASS |
| C3 | 11:30,121 min | too_long | too_long; Unavailable: duration must not exceed 120 minutes. | too_long; 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30,60 min | overlap | overlap; Unavailable: this interval overlaps an existing booking. | overlap; Unavailable: this interval overlaps an existing booking. | PASS |
| C5 | 11:30,60 min,blocked=yes | room_blocked | room_blocked; Unavailable: this room is blocked. | room_blocked; Unavailable: this room is blocked. | PASS |
| C6 | 13:00,60 min | available | available; Available: this interval does not overlap a booking. | available; Available: this interval does not overlap a booking. | PASS |
| C7 | Run C1–C6 then inspect B1/B2 | unchanged | unchanged; B1 / 10:00 — 11:00 / B2 / 14:00 — 15:00 | unchanged; B1 / 10:00 — 11:00 / B2 / 14:00 — 15:00 | PASS |

All cases use Room A-101, now09:00, B1 10:00–11:00 and B2 14:00–15:00; blocked=no unless C5. Values above are the actual browser readbacks, summarized as code plus message. Raw browser-cases.json preserves exact output. Both Vitest observations and GitHub Actions run48843857051 confirm unchanged codes; only C3 message differs.

### 5.2 The suite on the branch

Regression file on feature branch: app/src/durationFeedback.test.ts. Test: C3:121 minutes is too_long and explains120,entered duration and next action. Two other tests cover C2 and122.

Command: cd week-13/app && npm test. Actual unedited branch output:

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 /workspace/scratch/ab26a17e9871/week13-feature/week-13/app

 ✓ src/durationFeedback.test.ts (3 tests) 3ms
 ✓ src/campusAvailability.test.ts (22 tests) 5ms
 ✓ src/booking.test.ts (21 tests) 5ms
 ✓ src/explain.test.ts (17 tests) 12ms

 Test Files  4 passed (4)
      Tests  63 passed (63)
   Start at  23:05:37
   Duration  632ms (transform 224ms, setup 0ms, collect 374ms, tests 25ms, environment 1ms, prepare 356ms)
```

The red run before changing the message was2 failed/61 passed, preserved unedited in evidence/regression-red.txt. Final63/63; typecheck/lint/build outputs are separately retained. The observation-runner adds one temporary test while collecting C1–C7 and is not included in the63-test suite count.

### 5.3 Before and after

evidence/before.png and evidence/after.png are actual Chromium screenshots of11:30,121 minutes at the pinned baseline/feature commits. The old text lacks entered121 and a next action; the new text includes both. Both pages show Unavailable and too_long. They were captured in isolated CI previews, not a deployment.

![Before](evidence/before.png)

![After](evidence/after.png)

## 6. Task 5 — the pull request

| Field | Value |
| --- | --- |
| Pull request URL | https://github.com/keshuba1ev/se-practice/pull/20 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the entered duration and 120-minute limit |
| Issues linked | #18 and #19 |

The description as it stands on GitHub, pasted:

```text
## Problem

#18: improve feedback for a valid 121-minute request without changing too_long or any booking decision. #19: pin that feedback and the 120-minute boundary with regression coverage. Related to #18 and #19.

## Changed files

- week-13/app/src/campusAvailability.ts: format the entered validated duration, limit120 and next action only for too_long.
- week-13/app/src/durationFeedback.test.ts: C3 exact message/reason, C2 boundary, and122-minute feedback.

## Test evidence

Baseline e08a973:60/60 tests. Red regression:2 failed,61 passed. Feature de4602e:63/63 tests; typecheck, lint and build passed. C1–C7 observed before and after: invalid_time, available, too_long, overlap, room_blocked, available, unchanged. Only C3 message changes. Logs and actual before/after screenshots are on week-13/evidence. GitHub Actions run48843857051 also checked both pinned commits in Chromium: C1–C7 codes match, only C3 feedback changes, failures=[].

![Before](https://raw.githubusercontent.com/keshuba1ev/se-practice/week-13/week-13/evidence/before.png)
![After](https://raw.githubusercontent.com/keshuba1ev/se-practice/week-13/week-13/evidence/after.png)

## Risks

Presentation-only change; validated end-start supplies the entered duration. No changes to policy, validation order, existing bookings, dependencies or permissions. Existing development dependency advisories are outside scope. NO MERGE until five gates pass, including a real classmate approval and answered questions. No reviewer is currently provided; this is an explicit blocker, not an approval.
```

No classmate reviewer was requested because no username was provided. The PR stays open and unmerged. GitHub may report a temporary merge_commit_sha for its synthetic mergeability check; that is not an actual merged commit and is not used as merge evidence.

## 7. Task 6 — the human code review

### 7.1 The review I received

| Field | Value |
| --- | --- |
| Reviewer (GitHub username) | not provided (no classmate) |

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |

**Decision:** NOT REVIEWED

No substantive classmate comments, replies or approval exist. The GitHub reviews endpoint returned an empty reviews list. evidence/pr-no-review.jpg shows the actual PR with No reviews. No author self-approval or second account was used. Gate4 and gate5 remain no.

![Actual PR without human review](evidence/pr-no-review.jpg)

### 7.2 The review I gave

| Field | Value |
| --- | --- |
| The pull request I reviewed (URL) | not performed; no classmate PR supplied |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |

**Decision:** NOT PERFORMED

No classmate PR was supplied and no reciprocal review was posted. The assignment reserves these comments and decision for the student; the agent did not manufacture a conversation or submit an AI-written approval. Next step: obtain a course classmate, inspect their actual diff and write the required two substantive comments and decision personally.

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

Simulated read-only review in the current Codex/GPT-6 chat, not a separate human or paid agent. The worksheet prompt was applied to the actual fix.diff under the user's request. No provider API call or separate fresh-model session is claimed. Source files were not modified as part of this review.

What was sent (prompt and attached context):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
Attached: evidence/fix.diff, baseline e08a973, feature de4602e, validation.ts and App.tsx context. Review simulated by current Codex/GPT-6 chat; no separate reviewer account or human approval implied.
```

The answer, unedited:

```text
Read-only simulated review by Codex, GPT-6 base identity; exact deployment identifier not displayed. This review does not modify the feature files and does not count as human approval.

Security reviewer — low — app/src/campusAvailability.ts:22-24. The new feedback reflects the validated duration. A possible concern is disclosure of the entered value, but the value is supplied by the same user, is fictional in the fixed cases and is not sent to a network service. The interpolation uses numeric end minus start, not raw HTML. App.tsx renders message as React text. I see no evidence supporting a secret-disclosure or XSS vulnerability in this diff; this is a hypothesis to reject after checking the input and output paths, not a confirmed vulnerability.

Performance reviewer — low — app/src/campusAvailability.ts:22-24. The too_long path adds one subtraction and constructs a short string. There is no new loop, I/O, request or booking traversal in the added lines. A measurable runtime/allocation impact has not been benchmarked. Any claim of a significant slowdown remains unverified; the source shows only constant extra work for this small form.

Test reviewer — low — app/src/durationFeedback.test.ts:4-16, covering app/src/campusAvailability.ts:22-24. The C3 test pins too_long, false, the exact121/120/action message and unchanged bookings; C2 keeps120 available; another case covers122. These are direct coverage observations, not a missing-test defect. Verify the red/green logs rather than accepting the assertions alone. Existing C1–C7 observations are also needed to show no booking decision changed. Exact English wording is deliberately pinned by the chosen feedback contract, though a future localization change would require an intentional test update.
```

### 8.2 The findings, classified

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | Hypothesis that showing entered duration leaks a secret | app/src/campusAvailability.ts:22-24 | low | unsupported | Main agent traced validated numeric input and React text output; fictional user value stays local. Student explicitly accepted unsupported. |
| performance | Potential significant cost of subtraction/string construction not measured | app/src/campusAvailability.ts:22-24 | low | unverified | Diff adds constant scalar work, no loop/I/O. No profiling evidence establishes impact; student accepted unverified, no zero-impact guarantee. |
| tests | C3 exact feedback and C2 boundary coverage exists on feature branch | app/src/campusAvailability.ts:19-24; feature app/src/durationFeedback.test.ts:4-16 | low | confirmed | Opened feature test and actual red/green logs: C3 pins too_long/false/121/120/action; C2 stays available; student accepted confirmed. |

The student supplied the classifications explicitly. Main-agent execution is not claimed as student-run commands. A significant slowdown is not established, and neither is a guarantee that degradation is impossible; no benchmark was run.

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

The task was designed in this chat only; no background agent ran. Exact deck prompt followed by real file/command context:

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project file list: week-13/app/src/campusAvailability.ts, week-13/app/src/campusAvailability.test.ts, week-13/app/src/validation.ts, week-13/app/src/booking.ts, week-13/app/src/lib/availabilityPolicy.ts, week-13/app/src/App.tsx, week-13/app/AGENTS.md.
Test command: cd week-13/app && npm test. Additional required checks: npm run typecheck; npm run lint; npm run build. Issue #19 is linked to #18. This is a task design, not an agent run.
```

The answer, unedited:

```text
Proposed bounded task: add the Issue #19 regression test on an isolated feature branch using only Room A-101, B1 10:00–11:00, B2 14:00–15:00 and now09:00. Read the project instructions first. Assert that11:30 plus121 minutes remains too_long and that feedback names120,121 and an action; retain the120-minute available boundary.

Limit edits to the approved test file. The agent must not change the checker to make its new assertion pass. If the baseline message does not meet the new contract, return the failing output and identify Issue #18 as a dependency. Work in an isolated checkout for at most10 minutes, with no production access, secrets, deployment, destructive commands or dependency changes. Existing installed dependencies may be used for local tests only.

Return the isolated branch name, complete diff, exact test output, results of the allowed checks and a reviewable draft PR description that links both issues. State blockers clearly instead of declaring success. A classmate must review and the human author must approve any integration after all five gates pass. Never merge directly into main or week-13. Rollback means leaving the proposed branch unmerged and retaining the baseline; if an approved change later needs reversal, the author prepares a reviewed revert rather than rewriting shared history. No background agent has been run for this specification.
```

### 9.2 My background-agent task

| Field | Value |
| --- | --- |
| Goal (the issue) | #19: pin C3 feedback/reason and C2 boundary using fictional Room A-101; report dependency on #18 if baseline stays red |
| Allowed files | Read-only: app/src/booking.ts, app/src/validation.ts and app/AGENTS.md plus relevant adapter context; edit only app/src/campusAvailability.test.ts in an isolated proposal checkout |
| Allowed commands | git status, git diff, git show, rg; npm test; npm run typecheck; npm run lint; npm run build; no installation or network commands |
| Runtime limit | 10 minutes; stop on scope expansion, missing dependency or unexpected failure |
| Sandbox | Isolated worktree and agent/121-regression-19 branch from baseline e08a973; fictional data; no production credentials; plan only, not executed |
| Forbidden | Secrets/.env/credentials, production access, deployment, destructive commands, dependency changes, editing policy to force a test pass, direct merge or push to main/week-13 |
| Must return | Branch name and complete diff, exact test logs including red failures, blockers and a reviewable draft pull request description linked to #18/#19 |
| Human approval | Course classmate reviews; author decides only after all five gates pass. No classmate currently assigned; agent cannot approve or merge |
| Rollback | Leave the proposal unmerged and retain baseline; close the draft if rejected. After any authorised later merge, prepare a reviewed revert without rewriting shared history |

Scope modification from the generic answer: use the real existing campusAvailability.test.ts path, and explicitly prohibit editing the message/policy to make the test pass. A red baseline is evidence, not permission to broaden scope. The student explicitly accepted this AI-assisted task specification. It remains a plan, not an agent execution, code-review approval or permission to merge.

### 9.3 The merge gate

| Gate (deck slide29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #18/#19 describe current/expected behaviour and ACs; PR #20 names both |
| Diff is focused; no secrets or unrelated changes | yes | fix.diff touches two app files only; verification.json confirms policy/data/dependencies unchanged |
| Required tests pass and evidence is visible | yes | Baseline60/60, feature63/63; C1–C7 browser output has failures=[]; CI48843857051; actual before/after captures |
| Reviewer questions are answered | no | No substantive human review has occurred, so the review-and-reply process is incomplete; absence is not treated as approval |
| Human reviewer approves before merge | no | No classmate supplied; GitHub reviews=[]; PR #20 open/unmerged |

**Decision:** NO MERGE

| Field | Value |
| --- | --- |
| Merge commit (if merged) | none; no merge occurred |
| Blocker and next step (if NO MERGE) | No independent classmate review or reciprocal review. Find a course classmate, add/verify collaborator access, obtain two substantive comments, answer them, and obtain explicit approval before rerunning gates. |

Actual git log --oneline --graph -n12 on week-13 after the no-merge decision:

```text
* b8cf4a3 week-13: document evidence and preserve NO MERGE for missing human review
* 9c26b07 week-13: preserve red-green logs and compare baseline with feature in CI
* e08a973 week-13: baseline with README and .gitignore
* 4e8a0cd week-01: manual solution for marks statistics
```

Both issues remain open because their feature has not passed the human gate. The submission PR into main also stays open. No feature commit was directly pushed onto week-13 to bypass the gate.

### 9.4 The evidence trace

| Field | Value |
| --- | --- |
| Issue IDs | #18 and #19 |
| Branch | fix/duration-feedback from week-13/e08a973 |
| Commit IDs | f07553b (regression #19), de4602e (message #18); baseline e08a973 |
| Pull request | https://github.com/keshuba1ev/se-practice/pull/20 |
| Reviewer | not provided; GitHub reviews list empty; no reciprocal PR |
| Test result | 60 baseline/63 feature tests passed; C1–C7 seven PASS; feature typecheck/lint/build passed; CI48843857051 successful |
| Final merge status | NO MERGE; feature PR #20 remains open, awaiting independent human review |

### 9.5 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| A1 | Regression test exists on fix/duration-feedback at de4602e, not in unmerged week-13/app. Its complete diff and passing feature output are provided; copying it directly would bypass the human gate. |
| L1 | No classmate or reciprocal-review username was supplied. No username is invented. |
| L4 | New app/src/durationFeedback.test.ts exists only on the feature branch; the source-presence checker inspects week-13, which remains unmerged. Full actual patch is in evidence/fix.diff. |
| L7 | No classmate comments or approval occurred; GitHub reviews list is empty. |
| L8 | No classmate PR was supplied; reciprocal student review was not performed. |

The validator also fails its workflow-completeness check D12 because reviewer and reviewed_pr cannot truthfully be valid identifiers without a classmate. This is disclosed separately; submission.yml known_fails accepts course-checker IDs only. NO MERGE passes the gate check but does not complete the missing collaboration. No actual test failure remains on the feature branch. Final measured course checker:16 PASS,5 FAIL,0 ERROR; declaration validator:13 PASS,1 FAIL(D12). Full unedited outputs are evidence/checker-final.txt and evidence/validator-final.txt.

## 10. Reflection

<!-- Write your reflection below this line -->

Работа по задачам #18 и #19 в рамках feature PR #20 наглядно показала важность проверки изменений на реальных сценариях. Изначально проект опирался на базовый набор из 60 тестов. После добавления регрессионных проверок первый прогон дал 2 ожидаемых падения на старом сообщении; после изменения текста сообщения удалось довести результат до 63/63 успешных проверок, сохранив корректность кодов C1–C7.
Однако ветка остаётся в статусе NO MERGE. Из-за отсутствия одногруппника обязательное человеческое ревью не состоялось. Ревью с помощью ИИ не может заменить полноценный approval от другого разработчика: алгоритм способен найти синтаксические или логические несоответствия по шаблону, но не несёт ответственности за архитектуру, контекст задачи и долгосрочную поддержку кода. Без живого взгляда со стороны есть риск пропустить неочевидные ошибки в логике, поэтому слияние отложено до получения независимой оценки человека.

<!-- Student supplied the original draft and explicitly requested proofreading. Limited AI factual/wording edits are disclosed in AI_USAGE.md; original and edited copies are preserved. -->

