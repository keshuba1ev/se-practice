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

The user authorized a separate fresh-context reviewer. It received only pasted source excerpts, relevant AGENTS instructions and explicitly identified implementer-reported baseline results, in a chat-only request forbidding all tools, commands, writes and delegation. It returned text only; no filesystem access or command execution was performed by that reviewer. Project file hashes and git status matched before/after the initial review (review-integrity.txt). This is a protocol-constrained chat-only review, not a claim of OS-enforced tool-capability isolation. The implementing agent separately reproduced/verified claims; student opinions and reported checks are disclosed. The prompt was AI-assisted, not claimed to be independently authored by the student.

What you sent, exactly:

```text
You are the separately authorized read-only AI reviewer for SIS 05. CHAT-ONLY review of pasted code: DO NOT call any tools, do not read/write filesystem, do not execute commands, do not delegate. Return plain text only. No files may be modified. Do not invent test results. Propose at least five concrete findings spanning >=3 categories (correctness, maintainability, security, dependency, agent operations); distinguish confirmed-from-source from plausible and unsupported. Cite pasted file/line/function evidence and a reproduction/verification method. Context: Smart Campus local-only fictional Room A-101. Existing UI validates strict HH:MM, positive whole duration and yes/no status; passes a frozen B1 600–660/B2 840–900 list into shared policy. No real data, login/database/remote AI. Baseline 60 tests/typecheck/lint/build passed (reported evidence supplied by implementer, you did not run them). New baseline npm audit reports24 findings:2low/7moderate/12high/3critical; production-only audit0 findings. Dependency exploitability NOT assessed. No project README existed at baseline; fresh README now documents Node22/npm ci/test/typecheck/lint/build/dev loopback and modules. No SIS-specific CI yet. All old source/tests unchanged so far.

Instructions supplied to you (AGENTS.md): Purpose local-only fictional checker; Architecture src/App.tsx UI -> src/validation.ts -> src/campusAvailability.ts -> src/booking.ts / src/lib/availabilityPolicy.ts; src/lib/availability.ts also uses the same policy; src/explain.ts mock retained but not called by current UI. Setup Node22, npm ci --ignore-scripts with lockfile. Safe commands npm test, npm run typecheck/lint/build, npm audit --json, npm audit --omit=dev --json; npm run dev -- --host127.0.0.1 and preview on127.0.0.1:4173. Conventions strict TS, pure rules, no DOM/network/clock reads/mutations, React text rendering, preserve valid return shapes. Test expectations retain60 baseline tests, risk-ID regressions fail before fix, rerun all four checks, record skipped checks and audit failures. Forbidden: commit secrets/personal data/.env; production/external deployments/public dev servers; destructive commands/history rewriting; unreviewed dependency changes (no npm audit fix/update/new deps without human review). Human approval before merge; coursework PR stays open. Your review is narrower: NO TOOLS, NO WRITES, NO EXECUTION.

Pasted src/lib/availabilityPolicy.ts (line20 function; lines21–30 body):
export interface BookingInterval { start:number; end:number }
export interface BookingRequest {start:number;end:number;now:number;blocked:boolean;bookings:readonly BookingInterval[]}
export type AvailabilityEvaluation = {ok:true}|{ok:false;reason:'invalid-interval'|'reversed-interval'|'past-start'|'too-long'|'room-blocked'}|{ok:false;reason:'overlap';booking:BookingInterval};
export function evaluateBooking({start,end,now,blocked,bookings}:BookingRequest):AvailabilityEvaluation {
 if(!Number.isFinite(start)||!Number.isFinite(end)) return {ok:false,reason:'invalid-interval'};
 if(start<0||end>1440)return {ok:false,reason:'invalid-interval'};
 if(start>=end)return {ok:false,reason:'reversed-interval'};
 if(start<=now)return {ok:false,reason:'past-start'};
 if(end-start>120)return {ok:false,reason:'too-long'};
 if(blocked)return {ok:false,reason:'room-blocked'};
 for(const booking of bookings){if(start<booking.end&&booking.start<end)return {ok:false,reason:'overlap',booking};}
 return {ok:true};
}
Pasted src/booking.ts:
import {evaluateBooking,type BookingRequest} from './lib/availabilityPolicy';
export function canBook(request:BookingRequest):boolean{return evaluateBooking(request).ok;}
export type AvailabilityReason='available'|'invalid_time'|'past_time'|'too_long'|'room_blocked'|'overlap';
export function availabilityReason(request:BookingRequest):AvailabilityReason{const result=evaluateBooking(request);if(result.ok)return 'available';switch(result.reason){case 'invalid-interval':case 'reversed-interval':return 'invalid_time';case 'past-start':return 'past_time';case 'too-long':return 'too_long';case 'room-blocked':return 'room_blocked';case 'overlap':return 'overlap';}}
Pasted src/validation.ts:
export interface FormInput {start:unknown;durationMinutes:unknown;roomBlocked:unknown;now:unknown}
export function clockMinutes(value:unknown):number|null{if(typeof value!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))return null;return Number(value.slice(0,2))*60+Number(value.slice(3));}
export function validateInput(input:FormInput){const start=clockMinutes(input.start),now=clockMinutes(input.now),raw=input.durationMinutes;if(typeof raw!=='number'&&(typeof raw!=='string'||!/^\d+$/.test(raw)))return null;const duration=Number(raw);if(start===null||now===null||!Number.isSafeInteger(duration)||duration<=0||start+duration>1440)return null;if(input.roomBlocked!=='yes'&&input.roomBlocked!=='no')return null;return{start,end:start+duration,now,blocked:input.roomBlocked==='yes'};}
Other relevant source facts: UI <input duration maxLength80> then checkCampusAvailability validates input and calls availabilityReason with frozen fixtures. Result is React text {result.message}; no dangerouslySetInnerHTML. Old lib/availability.ts parseTime accepts trimmed H:MM/HH:MM 00–23; explain.ts accepts HH:MM or24:00 for explanation endpoints; optional explain implementation validates output against controlled exact prose and snapshots output string. Existing Adapter already separates presentation from pure policy.

Please review current source, not earlier Week10/11 worksheets. Return >=5 findings, no claim of personally running code, and clarify UI reachability limitations of the numeric API.
```

The answer, pasted unedited:

```text
Read-only review of the pasted current source. I did not run commands, inspect files, or modify anything. The 60 passing tests and successful typecheck/lint/build are implementer-reported evidence.

1. Correctness — non-finite `now` bypasses time validation.
Confirmed from source: `evaluateBooking`, lines 21–30, checks finiteness of `start` and `end`, but not `now`. With `now: NaN`, `start <= now` is false; `now: -Infinity` also allows an otherwise valid request.
Verification: assert that `{start: 700, end: 760, now: NaN, blocked: false, bookings: []}` returns an invalid-input result. The pasted implementation instead reaches `{ok:true}`.
Reachability: direct numeric API only; the current UI validates `now` through strict `clockMinutes`.
Recommendation: define and validate the numeric `now` contract before comparing it.

2. Correctness — fractional minutes are accepted by the shared numeric API.
Confirmed from source: `evaluateBooking` validates finite numbers and interval ordering, but never checks integer values. For example, `start: 700.5, end: 760.5, now: 600` can succeed.
Verification: add a regression for fractional `start`, `end`, and `now`, with the expected behavior explicitly documented.
Reachability: current UI produces integer minutes, so this is not a demonstrated UI defect. Whether fractional minutes are a bug depends on the intended numeric API contract.
Recommendation: require integers if policy inputs represent whole campus clock minutes.

3. Correctness — malformed existing bookings can silently bypass conflict detection.
Confirmed from source: the overlap loop in `evaluateBooking` reads `booking.start` and `booking.end` without validating them. A booking containing `NaN` produces false comparisons; a reversed booking can also fail to block an interval it was intended to represent.
Verification: evaluate a request for 700–760 against `[{start: 720, end: NaN}]` and separately `[{start: 750, end: 710}]`; verify the documented invalid-booking behavior.
Reachability: the current frozen B1/B2 fixtures are valid. No malformed-booking path through the current UI is demonstrated.
Recommendation: validate booking data at an explicit boundary, or document the shared policy’s trusted-input precondition and enforce it in every caller.

4. Maintainability — time parsing has three distinct contracts.
Confirmed from supplied source facts: `validation.ts::clockMinutes` requires exact `HH:MM`; `lib/availability.ts::parseTime` accepts trimmed `H:MM`/`HH:MM`; `explain.ts` also permits `24:00` for explanation endpoints.
Risk is plausible: future callers may assume these parsers are interchangeable and receive inconsistent acceptance behavior. Current UI breakage is not established.
Verification: build a parser contract table covering `9:00`, `09:00`, ` 09:00 `, and `24:00`, and compare each module’s intended outcomes.
Recommendation: document intentional differences and add boundary tests. Preserve endpoint-only support for `24:00` if that distinction is required.

5. Dependency security — development dependency audit findings require triage.
Confirmed from reported evidence: the baseline audit reports 24 findings: 2 low, 7 moderate, 12 high, and 3 critical. The production-only audit reports zero findings.
Exploitability is unassessed. These counts do not establish a remotely exploitable application vulnerability, and production-only zero does not establish that development tooling is safe.
Verification: inspect the audit’s affected packages, dependency paths, advisory prerequisites, and proposed fixes; compare these with actual local development/build usage.
Recommendation: record the triage and proposed dependency changes for human review. Do not run automatic dependency fixes under the supplied project rules.

6. Agent operations — required validation currently lacks SIS-specific CI enforcement.
Confirmed from supplied project context: there is no SIS-specific CI, while project instructions require retaining baseline tests, demonstrating regressions before fixes, rerunning all four checks, and recording skipped checks and audit failures.
Risk is plausible: a later agent or contributor could omit checks without an automated failure. No actual omitted check in this change is established.
Verification: review the eventual PR for recorded regression evidence and all required check results; confirm whether repository-level workflows already cover any requirements.
Recommendation: add appropriate CI checks and keep human approval before merge. Audit findings should be recorded transparently with an explicit disposition.

Security assessment boundary: the supplied current UI renders React text, uses fixed fictional fixtures, and has no described remote execution, authentication, database, or remote AI path. The pasted evidence does not support an XSS, prompt-injection, personal-data exposure, or network-exploitation finding. Numeric API robustness findings above should not be presented as currently reachable UI attacks.
```

### 5.2 The findings, investigated

The reviewer gave source-level candidates, not executed tests. The implementing agent performed the checks below; the student's stated priorities/score decisions are preserved in evidence/student-decisions.txt. Independent student repetition of every command is not claimed.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Non-finite now can bypass future-time check | correctness | Opened baseline availabilityPolicy.ts:21–24; strict-compiled numeric probe and R1 red regression | confirmed | NaN/-Infinity now reported available; current UI rejects such clocks, so this is a numeric API defect |
| 2 | Fractional numeric minutes imply a bug | correctness | Strict-compiled probe accepts700.5–760.5; inspected declared API and existing tests | unsupported | Acceptance is real, but no public numeric integer-only precondition was established; form normalization is stricter by design. Do not silently invent a new restriction |
| 3 | Corrupt stored intervals silently bypass conflict checks | correctness | Opened policy:27–28; baseline-probes.txt NaN/reversed endpoints | confirmed | Invalid data can disappear from conflict evaluation; current frozen UI fixtures are valid |
| 4 | Three parsers may be confused by future maintainers | maintainability | Read validation.ts:10, availability.ts:64, explain.ts:37; parser-probes.txt checks9:00/09:00/spaces/24:00 | plausible | Different intended contracts confirmed; no current scenario breaks, so future confusion is unverified |
| 5 | Dev dependency advisories need triage | dependency | Fresh npm audit and omit-dev audit; dependency-triage.md; read Vite/Vitest advisories | confirmed | 24 reported findings,0 omit-dev; remote exploitability not claimed. Localhost alone is not a complete Vite control |
| 6 | Missing SIS CI may allow a future agent to omit checks | agent operations | Inspected baseline/root workflow paths and package scripts | plausible | CI absence is a fact; actual future omission is not reproduced. Added later as governance verification support, not claimed as an observed incident |

## 6. Task 5 — risk register

### 6.1 The register

Likelihood1 unlikely/2 possible/3 likely; impact1 minor/2 moderate/3 serious; score=L×I. Student selected R1/R2 first at tied6, raised plausible R4 to6, and after advisory discussion retained R3=6. These are context-bound judgments, not vulnerability CVSS values.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Unvalidated now → NaN comparison is false → public API falsely reports available | src/lib/availabilityPolicy.ts | baseline-probes.txt, R1-red.txt | confirmed | 2 | 3 | 6 | Reject nonfinite/out-of-day now before comparisons | Student maintainer; agent patch | R1 regressions plus all60 baseline tests and types/lint/build |
| R2 | correctness | Unvalidated stored endpoints → corrupt booking skipped → false availability | src/lib/availabilityPolicy.ts | NaN/reversed probe, later R2 red tests | confirmed | 2 | 3 | 6 | Validate entire list, fail closed; preserve clear reason through adapters | Student maintainer; agent patch | R2 red/green; endpoints/order/nonmutation; all baseline checks |
| R3 | dependency | Vulnerable dev tool → advisory preconditions may occur → source/build integrity or confidentiality harmed | package-lock.json | fresh audit24, omit-dev0; dependency-triage.md | confirmed | 2 | 3 | 6 | No production release; isolated verification; human-reviewed exposure/upgrade task | Student maintainer | Assess affected paths/prerequisites and upgrade diff; rerun audit and complete suite |
| R4 | agent operations | Missing automation → future change may skip checks → regression enters review | missing: SIS CI in baseline | baseline lacks workflow; no actual omitted-check incident | plausible | 2 | 3 | 6 | Add root CI for this project; keep raw logs and human gate | Student maintainer | Successful run on push/PR; inspect workflow permissions and commands |
| R5 | maintainability | Parser contracts differ → future substitution may broaden input → boundary regression | src/validation.ts; src/lib/availability.ts; src/explain.ts | parser-probes.txt; no current failing scenario | plausible | 2 | 1 | 2 | Document distinctions; retain existing Adapter; no pattern refactor | Student maintainer | Revisit if new formats/client introduced; rerun parser boundaries |

Component paths are relative to project/. R3 confirms reported vulnerable packages, not proven exploitation. R4 and R5 remain plausible events even though their structural causes can be inspected. The current UI does not expose the direct malformed R1/R2 requests.

### 6.2 The top two for action

1. **R1** — confirmed2×3=6. Baseline NaN/-Infinity now returns true. Uncertain current time invalidates the future-start decision, so false availability has serious integrity impact for numeric API reuse.
2. **R2** — confirmed2×3=6. NaN/reversed stored intervals disappear from conflict checking. Validity of existing schedule data is essential to a trustworthy result.

R3 is also confirmed6. The student explicitly prioritised reproducible business-rule integrity fixes R1/R2 at the tie, while keeping R3 as a release blocker. R4 is plausible6 and therefore is not selected as a top-two confirmed risk. This does not mean development-tool advisories are harmless.

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

Audit snapshot before the two patches. A later CI addition is identified separately; do not claim a configured workflow is successful before its actual run.

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | npm test:60/60 baseline tests |
| 1b | Lint or type check | yes | npm run lint and typecheck both exit0 |
| 1c | Build or run from a clean copy | yes | npm ci --ignore-scripts from copied lockfile, build exit0, preview HTTP200 |
| 1d | Pinned dependencies | yes | Committed package-lock.json; pins do not imply no advisories |
| 2a | README accurate | yes | New project/README.md commands were run; explains current architecture and limitations |
| 2b | Reproducible setup | yes | README requires Node22 and locked npm ci; clean copy installation and four checks succeeded |
| 2c | AGENTS.md with safe commands and forbidden actions | yes | project/AGENTS.md seven headings; four explicit prohibitions |
| 3a | CI | no | No SIS workflow at this audit snapshot; later CI support must be verified by a real run |
| 3b | Logging an agent can read | yes | Vitest/typecheck/lint/build/audit stdout and exit codes in evidence/ |
| 3c | Security safeguards | no | Input validation/audit exist, but no configured project secret scan or complete dependency disposition; partial controls do not earn yes |
| 3d | Review gate before merge | yes | AGENTS.md requires human review; no verified GitHub branch-protection enforcement is claimed |

### 7.2 The level and the missing evidence

**Level:** 2

Level1:4/4=100%; Level2:3/3=100%; Level3:2/4=50%, so80% is not met. With four rows,80% requires4/4, not3/4. Lower levels are reached first. Adding successful CI later raises Level3 to3/4=75%, still Level2.

**Missing evidence for the next level:**
- 3a at snapshot: actual SIS CI checks on every push; later evidence is recorded after execution.
- 3c: configured secret scanning and a documented dependency security disposition/upgrade verification; passing tests and a lockfile alone are insufficient.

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
