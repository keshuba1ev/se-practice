# SIS #05 — Report

**Name:** Keshubayev Abylay
**Group:** 16:00–19:00; no group code supplied
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus — fictional Room A-101 availability checker; no booking writes |
| Language and stack | TypeScript, React 18, Vite 5.4.8, Vitest 3.2.4 |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus; current Week 12 app tree 6eecc794786f9e3b25acbc75c4557fb82c90619a from 679afc8 |
| Baseline commit — the project brought in unchanged (§3 of the README) | 7af43ad702a422ea979708dfc4927e93e512a41f |
| Assistant (tool) | Codex in ChatGPT Work Mode; separately authorized chat-only reviewer |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | ChatGPT execution workspace; later CI runs on GitHub Actions Ubuntu 24.04 |

Project files were imported byte-for-byte without .git, node_modules, virtual environments or generated dist. This is a new SIS-specific map, audit, register and decision; no Week 10/11 worksheet was copied. Technical tests/verification were executed by the implementing agent. Student-supplied judgments and later review are identified separately; independent student command execution is not inferred.

## 2. Task 1 — baseline and context

### 2.1 Repository map

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | index.html, src/main.tsx mounts src/App.tsx; labelled start/duration/status/now controls |
| Modules | src/validation.ts strict form parser; src/campusAvailability.ts immutable B1/B2 plus result adapter; src/booking.ts public boolean/reason adapters; src/lib/availabilityPolicy.ts pure shared rules; src/lib/availability.ts legacy UI adapter; src/explain.ts retained mock explanations |
| Dependencies (and where they are declared) | package.json scripts and React/Vite/TypeScript/Vitest packages; package-lock.json fixes graph; no new application packages in SIS |
| Tests | src/booking.test.ts 21, src/explain.test.ts 17, src/campusAvailability.test.ts 22: 60 baseline tests |
| Build / run scripts | package.json test/typecheck/lint/build/dev/preview; Vite builds static dist; all runs from project/ |

The project had no README at baseline; this is documented rather than silently changing the imported baseline.

### 2.2 Commands

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| npm test | test | yes | pass | 60/60 baseline tests; baseline-tests.txt |
| npm run typecheck | type | yes | pass | exit 0, strict project tsconfig; baseline-type.txt |
| npm run lint | lint | yes | pass | exit 0; baseline-lint.txt |
| npm run build | build | yes | pass | exit 0; baseline-build.txt |
| npm run preview -- --host 127.0.0.1 --port 4175 --strictPort | run | yes | pass | Direct Vite entry for same configured command, HTTP 200 and React root; baseline-run.txt; not a mounted-browser test |
| npm audit --json | lint | yes | fail | Security audit exit 1: 24 findings (2 low,7 moderate,12 high,3 critical); not ESLint, classified lint as checker vocabulary has no audit kind |
| npm audit --omit=dev --json | lint | yes | pass | exit 0, zero reported runtime dependency advisories; not proof of overall safety |

All evidence is from new SIS runs. An exploratory standalone TypeScript compile omitted --strict and failed; it was not treated as the configured typecheck. The probe was recompiled successfully with --strict before recording results.

### 2.3 Baseline output

```text

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 /workspace/scratch/ab26a17e9871/sis05-work/sis-05/project

 ✓ src/campusAvailability.test.ts (22 tests) 6ms
 ✓ src/booking.test.ts (21 tests) 6ms
 ✓ src/explain.test.ts (17 tests) 10ms

 Test Files  3 passed (3)
      Tests  60 passed (60)
   Start at  14:13:23
   Duration  484ms (transform 217ms, setup 0ms, collect 288ms, tests 22ms, environment 1ms, prepare 513ms)

npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
```

Additional exact outputs: evidence/baseline-type.txt, baseline-lint.txt, baseline-build.txt, baseline-run.txt, baseline-audit.txt and baseline-audit-production.txt. No old worksheet output was reused.

### 2.4 Weaknesses and missing checks

Student selected the first three priorities in their own response: invalid now, corrupted bookings and missing CI; they also called for the missing README. The agent reproduced/inspected the following facts.

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Non-finite now can make the public numeric checker report available | src/lib/availabilityPolicy.ts:21–24 validates start/end but not now; baseline-probes.txt shows NaN now => true | fact |
| 2 | Corrupt existing booking endpoints can silently disappear from conflict checks | src/lib/availabilityPolicy.ts:27–28; baseline-probes.txt shows NaN/reversed booking => true | fact |
| 3 | No SIS-specific CI at the analysis checkpoint | baseline tree has no root workflow for sis-05/project; no automatic evidence gate on pushes | fact |
| 4 | Baseline lacks a project README | git ls-tree baseline:sis-05/project contains no README.md; added only after freeze | fact |
| 5 | Different clock parsers may be confused by future maintainers | validation.ts:10 strict HH:MM; lib/availability.ts:64 trimmed H:MM; explain.ts:37 allows24:00 endpoint; no current UI regression demonstrated | assumption |

The first two are API robustness defects, not demonstrated current UI attacks: current form parsing and frozen fixtures block these values. No reservation write exists.

### 2.5 Acceptance criteria

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Valid numeric requests obey same-day interval, future start and at most120-minute duration | Existing booking.test.ts; campusAvailability.test.ts T4–T6 and boundary cases |
| AC2 | Blocked and overlapping requests are unavailable; touching endpoints is available | Existing booking.test.ts; campusAvailability.test.ts T2/T3/T7 |
| AC3 | Checking does not mutate rooms/bookings or create a reservation | Existing AC5 tests and T8 unchanged fixture test |
| AC4 | Form validation reports invalid_time for malformed clocks/noninteger or nonpositive duration and returns clear text | campusAvailability.test.ts SC6 cases; outputs in src/App.tsx are React text |
| AC5 | All60 baseline tests and valid-input public boolean/reason/legacy return shapes remain compatible | Full npm test plus existing adapter parity tests; typecheck/lint/build |

The two new regressions add fail-closed behavior for invalid numeric API inputs; they do not change valid booking semantics or fictional fixtures.

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | project/AGENTS.md |
| Created or improved? | Improved inherited instructions after unchanged baseline; project README also created |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it — implementing agent manually read the file; the separate chat-only reviewer received relevant instructions inline, not an assumed automatic load |

The new file adds findable headings, precise commands, explicit destructive/dependency prohibitions and recorded verification expectations. Human review before merge remains mandatory. Same task authorization covers editing these repository instructions, not production deployment or dependency upgrades.

### 3.2 What it covers

| Topic | Where in the file |
| --- | --- |
| Purpose | ## Purpose |
| Architecture | ## Architecture |
| Setup | ## Setup |
| Safe commands | ## Safe commands; scripts exist in package.json |
| Coding conventions | ## Coding conventions |
| Test expectations | ## Test expectations |
| Forbidden actions | ## Forbidden actions; secrets, production deploys, destructive commands, unreviewed dependency changes |

Agent instructions are process rules, not OS isolation or verified GitHub branch protection. Such protection is not claimed.

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

The maintainability concern is that time parsing is spread across project/src/validation.ts:10, src/lib/availability.ts:64 and src/explain.ts:37–45. A maintainer could incorrectly substitute one parser for another. The input contracts differ: exact HH:MM for the form, trimmed H:MM in the legacy adapter, and24:00 only as an explanation endpoint. This is an observed structural difference; actual regression from it is not demonstrated.

### 4.2 The pattern I evaluated

An additional Adapter could unify entry points, while Strategy could choose interchangeable clock formats at runtime. Neither need is shown: src/campusAvailability.ts already adapts validated form data into a single pure policy. A universal parser would either broaden strict input acceptance or remove legitimate24:00 endpoint support. Keeping boundary-specific parsing documented is smaller than adding dispatch or another layer.

### 4.3 My decision, before and after

**Decision:** not warranted

The student chose: «Новый паттерн не нужен: оставить существующий Adapter». No refactoring is performed for the pattern task. Before and after are identical: App -> validation -> campusAvailability/booking adapter -> pure availabilityPolicy; the legacy availability adapter also calls that policy. This is a deliberate rejection of unnecessary abstraction. The later two validation patches are correctness mitigations, not additional pattern refactorings. Reconsider Strategy only if one caller genuinely needs selectable parsing policies.

### 4.4 The acceptance criteria still hold

All four checks were rerun after the documentation/pattern decision; source code was unchanged.

```text
$ npm test

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 /workspace/scratch/ab26a17e9871/sis05-work/sis-05/project

 ✓ src/campusAvailability.test.ts (22 tests) 5ms
 ✓ src/booking.test.ts (21 tests) 6ms
 ✓ src/explain.test.ts (17 tests) 11ms

 Test Files  3 passed (3)
      Tests  60 passed (60)
   Start at  14:18:17
   Duration  474ms (transform 229ms, setup 0ms, collect 297ms, tests 21ms, environment 1ms, prepare 220ms)

npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

exit=0

$ npm run typecheck

> vite-react-typescript-starter@0.0.0 typecheck
> tsc --noEmit -p tsconfig.app.json

npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

exit=0

$ npm run lint

> vite-react-typescript-starter@0.0.0 lint
> eslint .

npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

exit=0

$ npm run build

> vite-react-typescript-starter@0.0.0 build
> vite build

vite v5.4.8 building for production...
transforming...
✓ 36 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.49 kB │ gzip:  0.31 kB
dist/assets/index-CWVDURS7.css   12.79 kB │ gzip:  3.36 kB
dist/assets/index-Dqh2ORhg.js   147.56 kB │ gzip: 47.71 kB
✓ built in 872ms
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
Browserslist: caniuse-lite is outdated. Please run:
  npx update-browserslist-db@latest
  Why you should do it regularly: https://github.com/browserslist/update-db#readme

exit=0
```

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
