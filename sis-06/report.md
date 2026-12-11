# SIS #06 — Report

**Name:** Keshubayev Abylay
**Group:** 16:00–19:00 (no group code)
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | Campus Event Seat Quote — checks a hypothetical seat request |
| --- | --- |
| Application (name, and what it does in one line) | Quote 1–4 seats without creating reservations |
| The feature (one line) | new |
| Starting version (`new`, or the commit hash of the unchanged starting version) | JavaScript ES modules; browser DOM; Node built-in test runner; no dependencies |
| Code-based stack (language, framework) | Google Sheets, free core spreadsheet features |
| Low-code platform and plan | Codex in ChatGPT Work Mode |
| Assistant (tool) | GPT-6 (system-provided model identity) |
| Exact model (with its version, or `not displayed`) | Linux workspace, cloud Chrome; Node v24.24.0, Python 3.12.16 |
| Environment (OS, browser, editor, runtime versions) | |

---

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

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | Validate event data first; then request; then insufficient; otherwise eligible. Quote only: never write back capacity or reserved. Remainder is free minus request for eligible, free otherwise, null for data_error. |
| Outputs | status: eligible / insufficient / invalid_request / data_error; canReserve: Boolean; remainingSeats: integer or null; message: exact status message below. Sheets displays null as blank. |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 2,20,15 | eligible / true / 3 | Not run yet | NOT RUN | Not run yet | NOT RUN |
| T2 | boundary | 1,20,19 | eligible / true / 0 | Not run yet | NOT RUN | Not run yet | NOT RUN |
| T3 | boundary | 4,20,16 | eligible / true / 0 | Not run yet | NOT RUN | Not run yet | NOT RUN |
| T4 | boundary | 4,20,18 | insufficient / false / 2 | Not run yet | NOT RUN | Not run yet | NOT RUN |
| T5 | invalid | 0,20,15 | invalid_request / false / 5 | Not run yet | NOT RUN | Not run yet | NOT RUN |
| T6 | invalid | 1.5,20,15 | invalid_request / false / 5 | Not run yet | NOT RUN | Not run yet | NOT RUN |
| T7 | repeated | T1 twice, unchanged inputs | eligible / true / 3 both times; capacity20/reserved15 unchanged | Not run yet | NOT RUN | Not run yet | NOT RUN |
| T8 | error | 2,20,21 | data_error / false / null | Not run yet | NOT RUN | Not run yet | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

Baseline checkpoint: new project; 9e73a09. Contract and test expectations committed before either build; observed results initially NOT RUN.
