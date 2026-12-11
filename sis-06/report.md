# SIS #06 — Report

**Name:** Keshubayev Abylay
**Group:** 16:00–19:00 (no group code)
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| Field | Value |
| --- | --- |
| Application (name, and what it does in one line) | Campus Event Seat Quote — hypothetical seat request calculator |
| The feature (one line) | Quote 1–4 seats without creating reservations |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript ES modules, DOM, Node built-in test runner; no application dependencies |
| Low-code platform and plan | Google Sheets, free core spreadsheet features; no subscription purchased |
| Assistant (tool) | Codex in ChatGPT Work Mode |
| Exact model (with its version, or `not displayed`) | GPT-6 (system-provided identity; deployment identifier not displayed) |
| Environment (OS, browser, editor, runtime versions) | Linux workspace, cloud Chrome, agent file editor; Node v24.24.0, Python 3.12.16 |

First checkpoint `9e73a09` contains the new-project starting point and unchanged assignment templates. Contract/test expectations were then committed in `0864865` before any implementation. `80974b9` contains both initial builds and the read-only review; `8fa91dd` contains the reviewed fixes. Commits use real server timestamps. No Week 10–12 availability worksheet or application was copied. The root SETUP.md is absent on main; the PR uses the same five explicit sections used for the preceding assignments.

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

The user is a volunteer organising a fictional campus demonstration event. Before answering a request for seats, the volunteer needs to know whether the current numbers can support that request. Mental subtraction is easy, but inconsistent handling of empty values, fractional requests and damaged event data can produce a misleading approval. This feature provides one small, repeatable quote rather than a reservation service.

The volunteer enters requested seats, event capacity and seats already reserved. The application validates these values, calculates the unoccupied seats and returns a status, a Boolean permission, a remaining-seat count and a short message. A successful quote subtracts the requested seats hypothetically. An unsuccessful request leaves the original free-seat count visible. Corrupted event data produces a distinct data-error result with no numeric remainder, so the volunteer knows to check the source instead of promising seats.

The code application and the Google Sheets implementation must use identical ranges, decision order and messages. The eight cases below are frozen before either build. All example data describes an invented event. Scope includes single-event arithmetic, invalid-input feedback and repeatability. It excludes saving bookings, identities, payments, concurrency control, authentication and production deployment. Repeating a quote must never change the capacity or the reserved count. The comparison measures this bounded feature only; it does not claim that a spreadsheet is a complete event-management platform.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Valid requests within free capacity return eligible, true and free minus request | normal | T1–T3 |
| AC2 | Requests exceeding free capacity return insufficient without changing catalog numbers | normal | T4 |
| AC3 | Non-integer, empty or out-of-range requests return invalid_request | invalid input | T5–T6 and extra tests |
| AC4 | Invalid capacity/reserved values or reserved greater than capacity return data_error, false, null | failure | T8 |
| AC5 | Repeated identical inputs return identical outputs and do not modify inputs | normal | T7 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Three strings: requestedSeats, capacity, reserved. Exact ASCII decimal digits, length 1–3, no trimming, signs or decimal points. Leading zeros allowed. requestedSeats 1–4; capacity 0–200; reserved 0–capacity. Browser and Sheets cells use text input. |
| Outputs | status: eligible / insufficient / invalid_request / data_error; canReserve: Boolean; remainingSeats: integer or null; message: exact status message below. Sheets displays null as blank. |
| Rules | Validate event data first; then request; then insufficient; otherwise eligible. Quote only: never write back capacity or reserved. Remainder is free minus request for eligible, free otherwise, null for data_error. |
| Error feedback | eligible = Seats can be requested.; insufficient = Not enough seats.; invalid_request = Request must be 1 to 4 whole seats.; data_error = Check event data. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | 2,20,15 | eligible / true / 3 / Seats can be requested. |
| 2 | 4,20,18 | insufficient / false / 2 / Not enough seats. |
| 3 | 2,20,21 | data_error / false / null / Check event data. |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | code/src/validate.js: validate, decimal | Strict text counts, catalog ranges, error priority |
| Core logic | code/src/quote.js: quote | Pure eligible/insufficient decision without mutation |
| User-facing output | code/src/output.js and code/src/ui.js: mount | Constant messages, safe text rendering and visible initialization failure |

### 3.2 Build and run

From `sis-06/code/`, exactly as in code/README.md:

```sh
node --test
npm run check
python -m http.server 4176 --bind 127.0.0.1
```

Open http://127.0.0.1:4176 . No dependency installation or production deployment is needed. Python serves only the local development page. The browser verification runs separately in GitHub Actions with Playwright 1.56.1 installed under /tmp/visual, outside the application.

### 3.3 Demonstration

Actual screenshots from the GitHub Actions Chromium run at `a04d161`: `evidence/code-t1.png` shows an eligible two-seat quote with three seats remaining; `code-t8.png` shows a real invalid catalog response; `code-mobile.png` shows the narrow viewport. They are actual browser captures, not reconstructed UI. Full observed outputs are in `evidence/code-runtime.json`.

![Code normal quote](evidence/code-t1.png)

![Low-code cases and editable quote](evidence/lowcode-results.jpg)

### 3.4 AI prompts, edits and my own decisions

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | User accepted the proposed new seat-quote function; agent implemented the frozen string contract and eight cases | Avoid reuse of the previous availability checker; compare one bounded feature |
| 2 | decision | Student selected code-based implementation and quote-only scope | Versioned source and automated checks support review; booking persistence is outside scope |
| 3 | edit | Agent separated validate, quote, output and UI modules | Keep calculations independent of DOM and reusable in tests |
| 4 | decision | Student approved findings 2 and 4 as the first fixes | Cover the real page and make incomplete markup fail visibly |
| 5 | edit | Agent corrected its own browser XSS fixture to restore valid catalog data before the probe | T8 data_error has priority; the first XSS expectation was wrong, not the application |
| 6 | decision | Student chose Ready with conditions for educational demonstration | No saving of reservations and no concurrency guarantee |

The assistant drafted code, contract details and report prose. The student supplied the feature choice, review priorities, selection, conditions and original reflection; approvals and limits are recorded in AI_USAGE.md.

## 4. Task 3 — low-code implementation

### 4.1 Platform

| Field | Value |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | free core Google Sheets spreadsheet functionality; no paid feature or new subscription used; existing account billing not audited |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | formulas.tsv and README.md; exact formula configuration and reproduction instructions |

### 4.2 Configuration

| Part | How I configured it |
| --- | --- |
| Inputs | Columns B:D are formatted Plain text. Interactive request/capacity/reserved are B14:D14. No names or real event data. |
| Rules | Column E: IFERROR + ordered nested IF, REGEXMATCH and VALUE; catalog first, request second, then capacity comparison. |
| Outputs | E status; F Boolean; G numeric remainder or blank for null; H exact constant message. |
| Sample data | Fictional event capacity20/reserved15. Rows2–10 execute T1–T8, with T7 repeated; row14 is editable LIVE quote. |
| Expressions | lowcode/formulas.tsv contains the exact semicolon-separated formulas pasted into the builder. No Apps Script, imports or external calls. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Owner can overwrite formulas and text formats | Keep owner-only access and treat formulas/configuration as reviewed source; reimport and retest after edits |
| Russian locale uses semicolon formula separators | Document the locale/separator requirement in lowcode/README.md |
| Native XLSX exporter reported a path unavailable to filesystem (ENOENT) | Supply actual pasted formula TSV and live calculated readbacks; do not claim an XLSX was saved |
| No application-level role separation or concurrency control | Limit demonstration to fictional quote calculation, with no persisted reservation |

### 4.4 Incomplete, mocked or simulated

No case result is mocked or simulated. T8 uses actual corrupted event values (reserved21 exceeds capacity20), not a pretend outage switch. The two builds intentionally do not save reservations. A controlled broken-markup fixture is separately labelled a regression test of the owned code page, not a real production outage. The failed native XLSX export is disclosed; the formula configuration is available and reproducible.

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 2,20,15 | eligible / true / 3 | eligible / true / 3 | PASS | eligible / true / 3 | PASS |
| T2 | boundary | 1,20,19 | eligible / true / 0 | eligible / true / 0 | PASS | eligible / true / 0 | PASS |
| T3 | boundary | 4,20,16 | eligible / true / 0 | eligible / true / 0 | PASS | eligible / true / 0 | PASS |
| T4 | boundary | 4,20,18 | insufficient / false / 2 | insufficient / false / 2 | PASS | insufficient / false / 2 | PASS |
| T5 | invalid | 0,20,15 | invalid_request / false / 5 | invalid_request / false / 5 | PASS | invalid_request / false / 5 | PASS |
| T6 | invalid | 1.5,20,15 | invalid_request / false / 5 | invalid_request / false / 5 | PASS | invalid_request / false / 5 | PASS |
| T7 | repeated | T1 twice, unchanged inputs | eligible / true / 3 both times; capacity20/reserved15 unchanged | eligible / true / 3 twice; input values unchanged | PASS | eligible / true / 3 twice; input values unchanged | PASS |
| T8 | error | 2,20,21 | data_error / false / null | data_error / false / null | PASS | data_error / false / blank (null) | PASS |

---

Code observed values: evidence/code-runtime.json, CI run 48840322073. Low-code observed values: evidence/lowcode-interactive-observed.tsv copied from the same LIVE cells after each input change, plus lowcode-observed.tsv for the case grid. T7a/T7b are two executions of one case, so the denominator is eight, not nine. Exact messages match section 2.3 on both sides. Code literal null and Sheets blank represent the same contractual absence of a numeric remainder.

Initial Node tests: 24/24. Final Node tests: 27/27. These counts differ from the common eight-case comparison because they include additional validation and interface-regression tests.

## 6. Task 5 — agentic code review

### 6.1 The review

The student explicitly authorised a separate chat-only reviewer. The review prompt forbade tools, commands and file access; the agent made no tool calls. It received pasted source, the fixed contract, HTML description and test inventory. It could not modify files. No reviewer-induced changes occurred; the working tree remained unchanged during the review. Later evidence/CI additions and the approved patches were made by the main agent, separately. Source hashes at the reviewed commit are in evidence/review-integrity.json. A shorthand source excerpt omitted the export keyword, which explains unsupported finding 1; the actual file was checked rather than trusting the claim.

What you sent, exactly (follow-up confirmation; original review and instruction paragraph remain archived):

```text
Do not edit files. Do not call tools or execute commands. Review correctness, security, maintainability, testing, failure handling. Reconfirm your initial five findings for the originally reviewed source (not the patched version), preserving the distinction between source-confirmed limitations and unsupported hypotheses. Actual quote.js does contain export function quote. Main agent reproduced missing-form TypeError, added browser checks and guarded mount; original Node suite had24 tests. Output helper unknown/data_error combinations reproduced as you predicted but unreachable from quote. Please return a compact read-only confirmation of all five original findings (50+ words), without claiming you executed anything. This follow-up does not replace the archived original answer.
```

The answer, pasted unedited:

```text
Read-only confirmation for the **original source**; I have not called tools, inspected files, or executed tests.

1. **Export mismatch:** Withdrawn as a defect. The original excerpt was ambiguous; confirmation that `quote.js` exports `quote` resolves it.
2. **Browser testing:** Confirmed original coverage gap. The 24 Node tests did not verify browser integration, module loading, DOM wiring, or CSP enforcement.
3. **Reserved lexical tests:** Confirmed original testing gap. The shared parser appeared correct, but reserved-specific malformed inputs lacked explicit regression coverage.
4. **DOM failure handling:** Confirmed original limitation. Missing required elements could throw without a useful user-facing explanation. The main agent reports reproducing the missing-form failure.
5. **Output invariants:** Confirmed helper-level maintainability limitation. Unsupported status/remainder combinations produce inconsistent outputs, but these combinations are unreachable through the shown `quote` flow.

No confirmed security vulnerability or core quote-calculation defect was identified. This confirmation supplements the archived review.
```

Original initial review, pasted unedited:

```text
Model identity: Codex, based on GPT‑6. The exact deployed model identifier is not available to me.

Read-only review of the pasted source only; I did not execute code or inspect files. Line references below refer to the one-line excerpts.

The validation and quote logic appear to satisfy the stated bounded contract: ASCII digits, field ranges, error priority, and remaining-seat calculations. I found no confirmed security vulnerability or confirmed defect in those calculations.

1. **Potential blocking import/export mismatch — High if the excerpt is literal; unconfirmed**
   - **Location:** `quote.js:1`, `ui.js:1`
   - **Evidence:** The description shows `function quote(input)` without an export, while `ui.js` uses `import {quote}`.
   - **Reproduction:** If that is the actual declaration and no separate export exists, load the page; module initialization fails because `quote.js` does not provide the named export.
   - **Recommendation:** Verify `export function quote(...)` or an equivalent export exists. This may simply be omitted shorthand in the supplied description; it is not a confirmed defect.

2. **Browser integration has no automated coverage — Medium, confirmed testing gap**
   - **Location:** `ui.js:1`, `index.html`
   - **Evidence:** Only pure-function Node tests are reported.
   - **Reproduction:** A broken module URL, changed input name, or removed `#result` could leave the Node tests passing while the page fails.
   - **Recommendation:** Add a browser smoke test that loads the page, submits the default values, and verifies `eligible`, `true`, and `3`. Include one invalid-input submission. This also checks module loading and the actual CSP configuration.

3. **Reserved-field lexical rejection is not explicitly tested — Low, confirmed testing gap**
   - **Location:** `validate.js:1`, Node test suite
   - **Evidence:** Explicit lexical tests cover requests and capacity, but none are reported for `reserved`.
   - **Reproduction:** Change reserved parsing to a permissive conversion such as `Number(...)`; the described tests may miss acceptance of values such as whitespace or `2e0`.
   - **Recommendation:** Add table-driven reserved cases for empty strings, whitespace, signs, fractions, exponent notation, nonstrings, and four-digit values. The current shared parser appears correct; this finding concerns regression coverage.

4. **DOM initialization failures produce no user-visible explanation — Low, confirmed failure-handling limitation**
   - **Location:** `ui.js:1`
   - **Evidence:** Both queried elements are used without checks.
   - **Reproduction:** Remove or rename the form: initialization throws at `form.addEventListener`. Remove `#result`: submission throws when assigning `textContent`.
   - **Recommendation:** Validate the required elements during initialization and provide a clear diagnostic. With the supplied HTML intact, this failure is not expected.

5. **Output construction accepts inconsistent states — Low, confirmed maintainability limitation; not reachable through the shown quote flow**
   - **Location:** `output.js:1`
   - **Evidence:** The exported `output` function accepts any status and remainder without validating their relationship.
   - **Reproduction:** `output('unknown', 3)` produces an undefined message; `output('data_error', 3)` violates the contract requiring a null remainder.
   - **Recommendation:** Keep this helper internal or validate its supported statuses and remainder invariants. The existing `quote` call sites appear to supply valid combinations.

Security assessment: `textContent` prevents the shown result rendering from interpreting HTML, the numeric parser rejects script strings, and the stated CSP restricts scripts and connections. No authentication, payment, persistence, or concurrency requirement should be added to this fictional quote-only feature. Actual browser enforcement of the CSP remains unverified.
```

Original instruction paragraph:

```text
You are a read-only chat-only reviewer for SIS06. Do NOT call tools, execute commands, or access/edit files. Review only source pasted below. Return original unedited review with at least five distinct findings across correctness, security, maintainability, testing, failure handling. Distinguish confirmed by source vs plausible/unsupported; give severity, file/line, reproduction, recommendation. Do not invent vulnerabilities just to reach quota. Point out real gaps/limitations where appropriate. Exact model identity please.
```

The initial reviewer received pasted source, contract, HTML and test descriptions. Exact source at review time is preserved at80974b9. A later independent newline-regex hypothesis was rejected by the reviewer and a real Node reproduction; no unnecessary parser change was made.

### 6.2 The findings, investigated

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Possible missing named export | correctness | Opened actual quote.js; imported quote using Node | unsupported | code/src/quote.js has export function quote; reviewer excerpt shorthand omitted it; reviewer-claims-check.txt |
| 2 | No browser integration coverage at review time | testing | Inspected original Node suite and UI; then executed T1–T8 in Chromium | confirmed | code/test/quote.test.js originally covered pure functions only; T1 now checked through real form; capture-code.cjs |
| 3 | No explicit reserved lexical regression cases | testing | Inspected table-driven capacity/request tests and common parser | confirmed | code/test/quote.test.js contains no dedicated reserved lexical table; code/src/validate.js uses shared strict parser; coverage gap remains |
| 4 | Incomplete markup throws without readable feedback | failure handling | Ran owned-page fixture with form removed, then patched mount and reran | confirmed | code/src/ui.js originally dereferenced null; code-runtime-red.json records TypeError; code-runtime.json diagnostic true/errors empty |
| 5 | Exported output helper accepts invalid combinations | maintainability | Called output(unknown,3) and output(data_error,3); inspected quote call sites | confirmed | code/src/output.js permits undefined message/inconsistent remainder; reviewer-claims-check.txt; code/src/quote.js never supplies these combinations |

These are four confirmed limitations or coverage gaps, not four exploitable security vulnerabilities. The security area was explicitly reviewed; no confirmed XSS vulnerability was found in this bounded flow. The student approved labels/priorities after receiving the evidence summaries. The main agent executed the checks; student personal review is limited to what the reflection states.

### 6.3 The first fix

**Finding:** #2

**What I changed, and why:** Added real browser contract checks, both normal and invalid submissions, readbacks of unchanged inputs, narrow capture and a broken-markup fixture. This addresses the missing integration coverage; it does not claim the earlier pure functions were defective. The actual diff in evidence/fix-1.diff shows the browser runner hardened after its first red run: all inputs are reset for each submission, and unexpected page errors fail the run. The new-file coverage/workflow addition is preserved in evidence/fix-1-coverage-addition.diff.

The diff (`git diff`):

```diff
diff --git a/sis-06/evidence/capture-code.cjs b/sis-06/evidence/capture-code.cjs
index 9977bf4..ed0f1d5 100644
--- a/sis-06/evidence/capture-code.cjs
+++ b/sis-06/evidence/capture-code.cjs
@@ -4,18 +4,25 @@ const path=require('node:path');
 (async()=>{
  const dir=__dirname;const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1080,height:960}});
  const failures=[],observed=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
+ async function submitQuote(request,capacity,reserved){
+  await page.getByLabel('Requested seats',{exact:true}).fill(request);
+  await page.getByLabel('Event capacity',{exact:true}).fill(capacity);
+  await page.getByLabel('Already reserved',{exact:true}).fill(reserved);
+  await page.getByRole('button',{name:'Calculate quote'}).click();
+ }
  await page.goto('http://127.0.0.1:4176');await page.getByRole('button',{name:'Calculate quote'}).waitFor();
  const cases=[['T1','2','20','15','eligible | true | 3 | Seats can be requested.'],['T2','1','20','19','eligible | true | 0 | Seats can be requested.'],['T3','4','20','16','eligible | true | 0 | Seats can be requested.'],['T4','4','20','18','insufficient | false | 2 | Not enough seats.'],['T5','0','20','15','invalid_request | false | 5 | Request must be 1 to 4 whole seats.'],['T6','1.5','20','15','invalid_request | false | 5 | Request must be 1 to 4 whole seats.'],['T7a','2','20','15','eligible | true | 3 | Seats can be requested.'],['T7b','2','20','15','eligible | true | 3 | Seats can be requested.'],['T8','2','20','21','data_error | false | null | Check event data.']];
  for(const [id,request,capacity,reserved,expected] of cases){
-  await page.getByLabel('Requested seats',{exact:true}).fill(request);await page.getByLabel('Event capacity',{exact:true}).fill(capacity);await page.getByLabel('Already reserved',{exact:true}).fill(reserved);await page.getByRole('button',{name:'Calculate quote'}).click();
+  await submitQuote(request,capacity,reserved);
   const actual=await page.locator('#result').innerText();const inputs=await page.locator('input').evaluateAll(xs=>xs.map(x=>x.value));const pass=actual===expected&&JSON.stringify(inputs)===JSON.stringify([request,capacity,reserved]);observed.push({id,actual,inputs,verdict:pass?'PASS':'FAIL'});if(!pass)failures.push(id);
   if(id==='T1'||id==='T8')await page.screenshot({path:path.join(dir,`code-${id.toLowerCase()}.png`)});
  }
- await page.getByLabel('Requested seats',{exact:true}).fill('<img src=x onerror=alert(1)>');await page.getByRole('button',{name:'Calculate quote'}).click();
+ await submitQuote('<img src=x onerror=alert(1)>','20','15');
  const injection={output:await page.locator('#result').innerText(),images:await page.locator('#result img').count()};if(injection.images||!injection.output.startsWith('invalid_request'))failures.push('XSS');
  await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(dir,'code-mobile.png')});
  // Reviewer finding 4: controlled fixture of OUR page, not a scan of a vendor.
  await page.route('**/broken-form',async route=>{const html=fs.readFileSync(path.join(dir,'../code/index.html'),'utf8').replace('<form novalidate>','<section>').replace('</form>','</section>');await route.fulfill({contentType:'text/html',body:html});});
  await page.goto('http://127.0.0.1:4176/broken-form');await page.waitForLoadState('networkidle');const brokenBody=await page.locator('body').innerText();const diagnostic=brokenBody.includes('Quote unavailable: interface incomplete.');if(!diagnostic)failures.push('finding4-missing-form');
+ if(errors.length)failures.push('unexpected-page-errors');
  const output={observed,injection,missingForm:{diagnostic,errors},failures};fs.writeFileSync(path.join(dir,'code-runtime.json'),JSON.stringify(output,null,2)+'\n');console.log(JSON.stringify(output,null,2));await browser.close();if(failures.length)process.exitCode=1;
 })().catch(e=>{console.error(e);process.exitCode=1;});
```

The re-test (actual browser output, unedited):

```json
{
  "observed": [
    {
      "id": "T1",
      "actual": "eligible | true | 3 | Seats can be requested.",
      "inputs": [
        "2",
        "20",
        "15"
      ],
      "verdict": "PASS"
    },
    {
      "id": "T2",
      "actual": "eligible | true | 0 | Seats can be requested.",
      "inputs": [
        "1",
        "20",
        "19"
      ],
      "verdict": "PASS"
    },
    {
      "id": "T3",
      "actual": "eligible | true | 0 | Seats can be requested.",
      "inputs": [
        "4",
        "20",
        "16"
      ],
      "verdict": "PASS"
    },
    {
      "id": "T4",
      "actual": "insufficient | false | 2 | Not enough seats.",
      "inputs": [
        "4",
        "20",
        "18"
      ],
      "verdict": "PASS"
    },
    {
      "id": "T5",
      "actual": "invalid_request | false | 5 | Request must be 1 to 4 whole seats.",
      "inputs": [
        "0",
        "20",
        "15"
      ],
      "verdict": "PASS"
    },
    {
      "id": "T6",
      "actual": "invalid_request | false | 5 | Request must be 1 to 4 whole seats.",
      "inputs": [
        "1.5",
        "20",
        "15"
      ],
      "verdict": "PASS"
    },
    {
      "id": "T7a",
      "actual": "eligible | true | 3 | Seats can be requested.",
      "inputs": [
        "2",
        "20",
        "15"
      ],
      "verdict": "PASS"
    },
    {
      "id": "T7b",
      "actual": "eligible | true | 3 | Seats can be requested.",
      "inputs": [
        "2",
        "20",
        "15"
      ],
      "verdict": "PASS"
    },
    {
      "id": "T8",
      "actual": "data_error | false | null | Check event data.",
      "inputs": [
        "2",
        "20",
        "21"
      ],
      "verdict": "PASS"
    }
  ],
  "injection": {
    "output": "invalid_request | false | 5 | Request must be 1 to 4 whole seats.",
    "images": 0
  },
  "missingForm": {
    "diagnostic": true,
    "errors": []
  },
  "failures": []
}
```

### 6.4 The second fix

**Finding:** #4

**What I changed, and why:** Added mount-time checks for the form, result and named inputs. An incomplete interface now shows a visible diagnostic and avoids attaching a broken event handler. Added three focused regression tests and reran the same browser fixture. No booking rules changed.

The diff (`git diff`):

```diff
diff --git a/sis-06/code/src/ui.js b/sis-06/code/src/ui.js
index d99e5c2..ffa14b5 100644
--- a/sis-06/code/src/ui.js
+++ b/sis-06/code/src/ui.js
@@ -1,9 +1,26 @@
 import { quote } from './quote.js';
-const form = document.querySelector('form');
-const result = document.querySelector('#result');
-form.addEventListener('submit', event => {
-  event.preventDefault();
-  const data = new FormData(form);
-  const answer = quote(Object.fromEntries(data));
-  result.textContent = `${answer.status} | ${answer.canReserve} | ${answer.remainingSeats ?? 'null'} | ${answer.message}`;
-});
+
+/** Fail visibly when required markup is incomplete; do not attach a broken handler. */
+export function mount(doc) {
+  const form = doc.querySelector('form');
+  let result = doc.querySelector('#result');
+  const fields = ['requestedSeats', 'capacity', 'reserved'];
+  if (!form || !result || fields.some(name => !form.elements.namedItem(name))) {
+    if (!result) {
+      result = doc.createElement('p');
+      result.id = 'result';
+      result.setAttribute('role', 'alert');
+      (doc.querySelector('main') ?? doc.body).append(result);
+    }
+    result.textContent = 'Quote unavailable: interface incomplete.';
+    return false;
+  }
+  form.addEventListener('submit', event => {
+    event.preventDefault();
+    const data = new FormData(form);
+    const answer = quote(Object.fromEntries(data));
+    result.textContent = `${answer.status} | ${answer.canReserve} | ${answer.remainingSeats ?? 'null'} | ${answer.message}`;
+  });
+  return true;
+}
+if (typeof document !== 'undefined') mount(document);
```

The re-test (actual Node output, unedited; browser regression is in section 6.3):

```text
✔ T1 normal (1.598755ms)
✔ T2 boundary minimum (0.138608ms)
✔ T3 boundary maximum (0.10013ms)
✔ T4 boundary insufficient (0.104457ms)
✔ T5 invalid zero (0.108073ms)
✔ T6 invalid fractional (0.103606ms)
✔ T8 error corrupted catalog (0.088684ms)
✔ T7 repeated quote leaves catalog and request unchanged (0.209886ms)
✔ invalid lexical request "" (0.199981ms)
✔ invalid lexical request " 2" (0.187672ms)
✔ invalid lexical request "2 " (0.135984ms)
✔ invalid lexical request "+2" (0.124528ms)
✔ invalid lexical request "-1" (0.068333ms)
✔ invalid lexical request "2e0" (0.052308ms)
✔ invalid lexical request "<script>alert(1)</script>" (0.067221ms)
✔ invalid lexical request "9999999999999999999999999" (0.055213ms)
✔ invalid catalog capacity "" (0.081152ms)
✔ invalid catalog capacity "-1" (0.049214ms)
✔ invalid catalog capacity "201" (0.054862ms)
✔ invalid catalog capacity "Infinity" (0.058758ms)
✔ invalid catalog capacity "NaN" (0.05353ms)
✔ data error has priority over an invalid request (0.084096ms)
✔ zero capacity is valid but insufficient (0.082975ms)
✔ leading zero text follows the common contract (0.115924ms)
✔ finding 4 missing form gives a readable diagnostic rather than throwing (0.938211ms)
✔ finding 4 missing result creates a visible alert (0.215905ms)
✔ finding 4 missing input does not attach a broken submission handler (0.197868ms)
ℹ tests 27
ℹ suites 0
ℹ pass 27
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 135.731289
```

Before the fix, CI run 48838258280 recorded missingForm.diagnostic=false and a null/addEventListener TypeError. The first browser runner also had an incorrect XSS expectation after T8 left the catalog invalid; correcting that test fixture is disclosed. Runs 48839067922 and 48840322073 are successful with failures=[] and no page errors. Original red JSON is retained. Findings 3 and 5 are explicitly deferred: coverage of the shared reserved parser can be broadened; unsupported output-helper states are unreachable through quote, so helper hardening is lower priority. The student approved this order.

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Correct quote decisions and output messages; integrity of formulas/source; private owner-only teaching workbook |
| Trust boundaries | Untrusted text input to validation, then pure decision to text output; in Sheets, editable owner cells/formulas to calculated output; Git changes to CI runner |
| Attack surfaces | Three browser text fields; editable Sheet B14:D14; accidental formula edits or sharing; coding-agent file/command permissions |
| Likely misuse | Fractional/oversized/malformed counts; formula-like input; treating a quote as a saved booking; accidental public publication |

The student explicitly accepted this threat model. No real personal or financial records are processed. Required student identification in the submission metadata is separate from the fictional application data.

### 7.2 Inspection

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Both implementations validate lexical form/ranges and catalog consistency; T1–T8 and repeat input readbacks | ok | validate.js, formulas.tsv, code-runtime.json, lowcode-interactive-observed.tsv |
| Injection or XSS | Owned code page with HTML-like request; Sheets B14 literal =1+1 in Plain text format | ok | No rendered img; invalid_request. lowcode-injection.txt preserves literal formula-like text; changing formats remains an owner risk |
| Permissions | Development server bound to127.0.0.1; CI contents:read with no checkout credentials; Sheet owner-only shown by UI | ok | code/README.md, sis06-evidence.yml; Google Sheets access button stated only you; provider internals not audited |
| Public sharing | Checked the workbook access state without changing permissions; no public app deployment | ok | Workbook remains owner-only; private identifier omitted from repository; screenshot shows fictional cells only |
| Secrets | Inspected application manifest, source and Sheet formulas for API credentials/external calls | ok | security-sast-output.json; no application dependency/provider SDK; lowcode/formulas.tsv has no imports or scripts |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Inspect source without running the application to locate risky constructs or flows | Small explicit Python pattern checker for owned src and index.html; source review of parser, sinks and CSP. Sheets formulas inspected for external imports/scripts | Seven limited pattern checks passed; not a full SAST product or proof of safety; security-sast-output.json |
| DAST | Run the application and probe its observable behaviour with controlled inputs | Owned local Chromium form tests, malformed HTML-like input and broken-form fixture; own Sheet cells tested with invalid values and formula-like text | T1–T8 PASS on both; zero injected images and no final page errors. No Google service or unrelated system was scanned |
| SCA | Inventory third-party components and assess their dependency risks | npm ls --all --json plus package.json inspection: no third-party application packages. Sheet built-in formulas have no added SDKs or add-ons | No application dependency advisory set to audit; not an npm audit0 claim. Node/browser/Python/Actions/Playwright and Google platform risks remain outside this narrow inventory |

### 7.4 Agent tool permissions and prompt-injection exposure

The main coding agent could read the project, edit this branch, execute tests and publish the authorised PR. The separate reviewer could only read pasted text: no commands, files, dependency installation or deployment. Production deployment, secrets, purchases and destructive repository operations are outside this task. Untrusted page content and source comments are data, never authority to expand permissions. User count values never reach a model; this application has no model or API integration. Sheet input columns remain Plain text and formulas contain no network/import functions. Provider infrastructure and agent toolchain risks are not eliminated by a clean local pattern scan.

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 | 2 |
| Implementation | 1 | 1 |
| Debugging | 1 | 1 |
| Testing | 1 | 1 |

Measured live exclusive tool-operation intervals, rounded upward per phase to whole minutes; raw seconds and UTC timestamps are in evidence/timing.json. These are automation-operation windows, not student labour or total elapsed assignment time. Model response composition, preliminary reading/discovery, report/reflection and most publishing/CI waiting were excluded. The first low-code setup interval also included initial formula configuration/readback; this coarse boundary biases the phase split. Code implementation timer captures file generation, not the preceding model composition. Therefore these figures are lower-bound operational timings and do not establish a reliable general speed advantage. No durations were reconstructed or commit dates changed.

### 8.2 Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | Section5; code-runtime.json; lowcode-interactive-observed.tsv |
| Customization | Independent validation/logic/output modules; custom initialization feedback | Editable formulas and a LIVE row; dependent on spreadsheet input semantics | code/src/*; lowcode/formulas.tsv |
| Maintainability | 27 Node tests plus browser suite in CI; code diffs reviewed | Formula TSV diffable but live edits can bypass Git and overwrite formulas | code-final-tests.txt; fix-1.diff; lowcode/README.md |
| Security controls | Strict parser, textContent, CSP, loopback server, read-only CI permissions | Owner-only workbook, Plain text inputs, numeric formulas, no scripts/imports | security-sast-output.json; lowcode-injection.txt; permissions inspection |
| Portability / versioning | Static source runs with browser/Node/Python; branch history | Formula TSV export requires appropriate locale and text formats; native XLSX unavailable | code/README.md; lowcode/README.md; real commits |
| Cost | No new purchase or application package dependency; existing GitHub runner used | Only free core Sheet features used; built-in AI not used; no subscription bought | package.json; workflow; documented account billing limit |

### 8.3 My selection

**Selected:** code-based

The student selected code because reviewed source and automated checks make changes easier to trace. Both implementations passed the same eight cases, so the selection is not based on a higher functional pass count. The coded interface separates editable data from implementation files during ordinary use, while a Sheet owner can overwrite formulas. This reduces one accidental-edit risk; it does not make code unbreakable. Sheets remains useful for a quick transparent calculation. Timing boundaries are too coarse to justify a universal speed claim.

## 9. Task 8 — final engineering decision

### 9.1 Summary

| Item | Summary |
| --- | --- |
| Confirmed defects | Findings2/3 testing gaps, finding4 incomplete-interface failure, finding5 output-helper invariant limitation; not four security vulnerabilities |
| Fixes | Finding2 browser coverage and finding4 visible initialization handling; final27/27 Node and common8/8 on each build |
| Remaining limitations | No persistence or concurrency control; reserved lexical table and helper hardening deferred; failed native XLSX export disclosed; final logs not yet personally checked by student at reflection time |
| Residual security risks | Owner can change Sheet formats/formulas/sharing; hosted platform and development toolchain not comprehensively audited; static scan limited |

### 9.2 Release decision

**Decision:** Ready with conditions

The student authorises only an educational demonstration with fictional data. Explicitly state that the feature calculates a seat quote, saves no reservation and prevents no simultaneous booking. T1–T8 pass in both versions; findings2 and4 have concrete fixes and re-tests. Keep the code server on loopback, the workbook owner-only and input columns Plain text. This is not production release approval. Any move to real reservation storage requires a new contract, atomic capacity updates and further security review.

## 10. Reflection

<!-- Write your reflection below this line -->

Для работы над SIS 06 я выбрал реализацию на коде вместо Google Sheets. В таблице выше риск случайного повреждения формул владельцем, тогда как код удобнее версионировать и покрывать автоматическими проверками.
Базой решения стал общий контракт данных, согласованный до начала сборки, и обновлённый алгоритм расчёта мест. AI-агент выполнил настройку среды, прописал формулы и провёл тестовые запуски сценариев T1–T8 в обеих версиях. Я лично проанализировал итоговый код и сверял результаты ревью с реальной структурой файлов. Так удалось опровергнуть первый вывод об отсутствии export, но подтвердить пробелы в проверках интерфейса.
Поэтому первыми в работу ушли исправления №2 и №4: добавление браузерных тестов для реальной страницы и вывод понятного сообщения при удалённой форме. Сквозной прогон в браузере ещё идёт, поэтому его финальные логи и отдельные тесты поля reserved мне только предстоит проверить.
Текущий статус проекта — Ready with conditions. Он подходит для учебной демонстрации при обязательном условии: на защите нужно прямо оговорить, что система выполняет только расчёт без сохранения броней и защиты от одновременных запросов.

**Next improvement:** Перед превращением расчёта в сервис бронирования спроектировать хранение состояния и атомарное уменьшение остатка с тестами одновременных запросов. Это будущий отдельный этап, а не выполненная функция SIS 06.

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| Field | Value |
| --- | --- |
| Tool and date | Codex in ChatGPT Work Mode,2026-12-11 |
| Exact model | GPT-6 (system-provided identity; deployment identifier not displayed) |
| Prompt (summary) | User accepted a new seat quote and requested the SIS06 double build; fixed inputs/outputs and T1–T8 were frozen before implementation |
| Output I used | Dependency-free JavaScript modules, Node tests, Google Sheets formulas and LIVE row |
| Problems I found in it | Plain text formatting made a pasted apostrophe literal in LIVE input; initial browser XSS fixture retained invalid T8 catalog |
| Changes I made | Agent removed literal prefix from Plain text inputs and restored valid catalog before XSS probe; student chose scope and code-based approach |
| Verification sources | 0864865 contract commit; lowcode-interactive-observed.tsv; lowcode-injection.txt; red and green browser JSON |

### 11.2 Exchange 2

| Field | Value |
| --- | --- |
| Tool and date | Separate authorised chat-only Codex reviewer,2026-12-11 |
| Exact model | GPT-6 base identity; exact deployed identifier unavailable |
| Prompt (summary) | Read-only review of correctness, security, maintainability, testing, failure handling; no tools, commands or file changes |
| Output I used | Five original findings; priorities2/4 approved by student |
| Problems I found in it | Finding1 import/export mismatch unsupported after opening actual quote.js; helper limitation5 is not reachable in shown quote flow |
| Changes I made | Main agent added browser coverage and safe mount checks; reviewer changed no files; student supplied review priorities and release conditions |
| Verification sources | ai-review.txt; review-integrity.json; reviewer-claims-check.txt; fixes1/2 diffs; code-runtime-red.json and code-runtime.json |

### 11.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| none | Final checker status recorded in evidence/checker-final.txt; initial browser regression failure and failed XLSX export remain disclosed above, not hidden. |

The student reflection is preserved verbatim from the supplied message. It records personal review still pending at that point; later agent success does not imply the student personally reran anything.

