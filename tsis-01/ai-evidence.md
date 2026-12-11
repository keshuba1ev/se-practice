# TSIS #01 — AI Evidence

Six actual complete exchanges. Exchanges 1–2 occurred before deadline; 3–6 occurred on 12 December Almaty AFTER deadline. Historical interrupted testing is not counted. This is additional work, not backdated evidence. Evaluations below are agent-assisted and require owner understanding.

## Exchange 1

| Field | Value |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Codex; GPT-6 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Source files, report FR/NFR/AC, budget, privacy limits and actual prior test results |

### Prompt

```text
TSIS01 authorized six real stage exchanges, urgent deadline ~20min. You will handle six sequential prompts, preserve exact prompt/complete response files in /workspace/scratch/ab26a17e9871/tsis01-work/tsis-01/evidence/ai-stage-N-prompt.txt and answer.txt. First stage PLANNING ONLY, no site code yet. Read report.md sections2-4 and design files (requirements and design committed before code). Task personal original static HTML/CSS/JS kk/ru/en; no dependencies/paidtools/private data, no photo. Owner-public facts: Abylay Keshubayev, student interested AIEngineering; one year ICT technical support at IoT Exponenta; third place AI HACKATHON TURKISTAN2025; currently builds commissioned CRMs, Telegram bots, websites/landing pages. Do not invent clients/metrics/degree/school. GitHub keshuba1ev safecontact. Projects own SmartCampus and SeatQuote with AIassistance disclosed. Plan content mapping, consent/risks, test priorities in ~150words. This prompt is Exchange1 planning. Save this exact task text as prompt1 and complete final response as answer1. Do not commit or modify report yet. Tell me ready immediately. Later prompts will request implementation, testing, debugging, refactoring, review separately.

```

### Response

```text
Ready. Reviewed requirements, architecture, wireframes and UML; no implementation or report changes made.

Use one original learning-notebook page with About, Projects, Learning and Contact anchors. Map approved identity, student interest, one year of ICT support at IoT Exponenta and third place at AI HACKATHON TURKISTAN 2025 into About. Describe current commissioned CRM, Telegram bot and website work without client names, outcomes or invented metrics. Projects contain SmartCampus and SeatQuote as the owner's learning work with explicit AI-assistance disclosure and verified repository links. Keep aspirations separate from completed qualifications.

Use shared kk/ru/en dictionaries for content, labels, validation, title and description. Preserve the current anchor during switching. Publish GitHub keshuba1ev as the sole contact; collect nothing. Exclude photos, identifiers, school/degree claims, secrets and third-party assets. Owner publication permission covers only the supplied facts; translations still need human review.

Prioritize truthful copy, complete translations, navigation, empty/matching/61-character searches, 390px/1280px overflow, keyboard focus, safe text rendering and static payload size. Record hosting and human-test gaps honestly.

```

### My evaluation

Agent-assisted verification: source inspected, proposed changes checked against the contract, exact runtime evidence distinguished from suggestions. No-JavaScript submission and nested landmark fixes were implemented and tested; zoom remains unverified. Owner did not run these commands.

## Exchange 2

| Field | Value |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Codex; GPT-6 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Source files, report FR/NFR/AC, budget, privacy limits and actual prior test results |

### Prompt

```text
Exchange2 IMPLEMENTATION. Save exact prompt + complete response. Immediately build first usable unchanged prototype in tsis-01/site NOW (you have ~3min). Original distinctive learning-notebook warmcream/navy/orange layout, semantic index.html, style.css, app.js, content.js complete kk/ru/en (40+ flat keys parity) including metadata/nav/buttons/local search/error. Show owner-approved facts above, no school/major invented. English fallback shell useful withoutJS; locale querylang keeps anchor, updateshtml lang/title/meta; localprojectfilter max60Unicodechars; nevernetworksubmit/unsafeHTML, emptysearch resets, localizedcount anderror; useURLlang no cookies/localStorage. Two own learning projects withAIassistance and links https://github.com/keshuba1ev/se-practice/tree/week-12/week-12/app and /tree/sis-06/sis-06/code. GitHubcontact only. SiteREADME+AGENTS scopecommandsconventionsAC; no packagesimagesexternfonts. Do not modify provided tests/report/design, no git commits. Write highquality complete translations inclbio1yearICTsupportIoTExponenta,3rdAIHACKATHONTURKISTAN2025,currentlyCRM/Telegram/web/landing work, studentAIlearning. Tell me filesready IMMEDIATELY; I must commit CP3 unchanged before any bugfix/refactor. No deliberate defects. Full response can reference complete file contents using allowed omission notation with commit hash supplied later. Keep actual generated files unchanged until instructed.

```

### Response

```text
Files ready: site/index.html, style.css, app.js, content.js, README.md and AGENTS.md. This is the first usable prototype; no post-generation fixes, refactoring, commits, or modifications to supplied report/design/tests were made.

The complete generated implementation is preserved in these six files [code omitted here; first unchanged prototype commit hash to be supplied by the coordinating agent]. It includes a warm cream/navy/orange original learning-notebook layout, useful English fallback, 50 matching translation keys per language, owner-approved biography, two AI-assisted learning projects, GitHub-only contact, URL locale with retained anchor, metadata switching, and local Unicode-aware validation/search/reset. It uses no packages, photos, remote fonts, cookies, localStorage, or unsafe HTML rendering.

No executed test or deployment result is claimed at this stage. Preserve this output unchanged for CP3 before the separate testing/debugging/refactoring exchanges.

```

### My evaluation

Agent-assisted verification: source inspected, proposed changes checked against the contract, exact runtime evidence distinguished from suggestions. No-JavaScript submission and nested landmark fixes were implemented and tested; zoom remains unverified. Owner did not run these commands.

## Exchange 3

| Field | Value |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Codex; GPT-6 |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Source files, report FR/NFR/AC, budget, privacy limits and actual prior test results |

### Prompt

```text
User asks finish TSIS now after deadline, current timestamps only. Resume if quota permits. Read-only REVIEW exchange: inspect /workspace/scratch/ab26a17e9871/tsis01-work/tsis-01/site plus report FR/NFR/AC, README and AGENTS. Review requirements, security, accessibility, maintainability. Return 3+ concrete findings with severity,file,line,evidence,verification and minimal fix. No edits or commands modifying files. Distinguish confirmed versus hypotheses. This is actual post-deadline review, not retroactive evidence. Exact prompt is this message; full response will be preserved.

```

### Response

```text
Read-only review completed against the current files and FR/NFR/AC. These findings are post-deadline observations. No files were changed and no new browser execution is claimed.

| Severity / status | File, line | Finding and evidence | Verification | Minimal fix |
| --- | --- | --- | --- | --- |
| **Medium — confirmed** | `site/index.html:2`; `site/app.js:49–52` | Search relies entirely on JavaScript to prevent native form submission. The form has `name="q"` and no protective disabled state. Without JavaScript—or if module loading fails—submitting it issues a GET navigation containing the query. This conflicts with the local-only promise and NFR-05. | Disable JavaScript, enter a harmless marker, submit, and inspect the address/network request. This follows directly from the form markup; it was not browser-executed during this review. | Initially disable the search input/buttons, then enable them after handlers are attached. Keep the existing noscript explanation. |
| **Low — confirmed** | `site/index.html:2` | The privacy `<aside>` is nested inside the contact section. The existing report records the corresponding axe moderate finding, `landmark-complementary-is-top-level` (§7.3). It does **not** violate the specific “no serious/critical findings” threshold, but leaves an avoidable landmark issue. | Re-run axe and inspect that rule. Existing report evidence already confirms it. | Use a normal `<div>` for this supporting privacy block, preserving its heading and styling. |
| **Medium — confirmed evidence gap** | `report.md:57,252,271–272` | NFR-01 explicitly requires usability at **200% zoom**, while the listed evidence for its PASS covers only 390px and 1280px overflow. Viewport-width checks alone do not establish zoom usability. | Review the browser runner for a zoom/reflow assertion; perform a 200% browser-zoom check of navigation, search and contact. No zoom test was executed in this review. | Add and record an actual 200% zoom check; qualify the current NFR-01 result until it is observed. |
| **Low — confirmed** | `site/index.html:2`; `site/style.css:1` | Almost the entire HTML and stylesheet occupy one line. This makes review locations, merge conflicts and future changes harder to inspect, weakening maintainability despite the good separation of dictionaries and behavior. | Inspect line counts and compare a small edit’s diff. | Format HTML and CSS without changing behavior; rerun existing checks afterward. |

Positive findings: translated content uses `textContent`; locale selection is allowlisted; the URL update retains the fragment; Unicode code points are counted for validation; GitHub is the only contact route; source files show no application dependency, tracking storage or unsafe HTML sink.

A **hypothesis requiring browser verification**, rather than a confirmed defect: switching languages while a search is active can change matches because filtering uses the newly translated card text (`app.js:18,44`). Decide whether this is intended; if stable results are desired, search a language-independent project index.

```

### My evaluation

Agent-assisted verification: source inspected, proposed changes checked against the contract, exact runtime evidence distinguished from suggestions. No-JavaScript submission and nested landmark fixes were implemented and tested; zoom remains unverified. Owner did not run these commands.

## Exchange 4

| Field | Value |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Codex; GPT-6 |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Source files, report FR/NFR/AC, budget, privacy limits and actual prior test results |

### Prompt

```text
Actual DEBUGGING exchange now (postdeadline): Review's search form with no-JS can submit q via GET. In current source, identify exact cause and recommend a minimal progressive-enhancement fix preserving readable English fallback and local-only search. Explain failure behavior if module never loads and how to verify. Read-only; do not edit. Return full concise response. This message is the exact prompt; preserve no invented executions.

```

### Response

```text
The cause is `site/index.html:2`: the search form contains an enabled input named `q` and a submit button. Only the handler in `site/app.js:49–52` calls `preventDefault()`. If the module never loads, native HTML form behavior sends `q` in a GET request to the current page. The noscript message explains the limitation but does not prevent submission.

Use progressive enhancement:

1. Wrap the search input and buttons in a `<fieldset disabled>` in the initial HTML. Add a localized notice that search requires JavaScript.
2. Attach the existing submit/reset handlers.
3. Initialize the locale successfully.
4. Only then enable the fieldset and hide the notice.
5. Remove the input’s `name="q"` as additional protection against accidental serialization; the script reads its value directly.

Keep the English introduction, project cards, navigation and GitHub links outside the disabled fieldset. They remain useful if JavaScript fails. With no module, search stays visibly unavailable and cannot submit typed query text.

Verify with JavaScript disabled and again with `app.js` blocked: search controls must remain disabled, English content and links must work, and no query request should occur. With JavaScript enabled, test a match, empty query, reset and a 61-code-point query in all three languages; filtering must remain local and the URL must retain its section fragment.

This is a source-based diagnosis and proposed fix. No edits or browser tests were performed in this exchange.

```

### My evaluation

Agent-assisted verification: source inspected, proposed changes checked against the contract, exact runtime evidence distinguished from suggestions. No-JavaScript submission and nested landmark fixes were implemented and tested; zoom remains unverified. Owner did not run these commands.

## Exchange 5

| Field | Value |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Codex; GPT-6 |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Source files, report FR/NFR/AC, budget, privacy limits and actual prior test results |

### Prompt

```text
Actual TESTING exchange, postdeadline. Source now initially disables input/search/reset buttons, enables controls only after handlers and setLocale; privacy aside replaced div. 14 Node source tests passed. CI run48852113676 actually passed 15 browser checks including public mobile, before these fixes. Propose exact meaningful browser regressions for JS-disabled and module-blocked privacy plus normal filtering. Distinguish source assertions from runtime evidence; don't execute or modify files. Also explain why screenshot/viewport evidence does not prove200%zoom.

```

### Response

```text
The 14 Node checks establish source assertions. CI run `48852113676` provides runtime evidence for the earlier version; its 15 checks do not verify the subsequent fixes.

Run these regressions against the updated source:

| Scenario | Exact steps | Expected result |
| --- | --- | --- |
| JavaScript disabled | Create a browser context with `javaScriptEnabled: false`; open the page; inspect all three search controls; attempt to focus/use them. | Input, Search and Reset stay disabled. English biography, both project cards, navigation and GitHub links remain usable. |
| Module blocked | Keep JavaScript enabled; abort requests matching `**/app.js*`; reload. | Same safe fallback. Controls remain disabled even though `<noscript>` is absent. Any explanation intended for module failure must therefore exist outside `<noscript>`. |
| No query submission | In each failure scenario, record document requests after initial loading. Attempt Enter in the search area and click Search. | No search-triggered document request, URL change or `q` parameter. Disabled controls provide the primary protection; removing `name="q"` provides additional protection. |
| Normal filtering | Load successfully; wait until controls become enabled; search `SmartCampus`, then submit an empty query. | One card, then two cards; matching localized counts; no document navigation or search network request. |
| Validation and reset | Submit 61 Unicode code points, including a separate case of 61 emoji; inspect error and `aria-invalid`; reset. | Localized error and `aria-invalid="true"`; reset empties input, clears error, sets `aria-invalid="false"` and restores both cards. |
| Three languages | Repeat normal filtering, validation and reset in `kk`, `ru`, `en`; switch language at `#projects`. | Translated labels/count/error, correct metadata and `html.lang`, preserved fragment, enabled controls. |
| Privacy landmark fix | Run axe against the updated contact section. | The former `landmark-complementary-is-top-level` finding disappears; report all remaining findings by actual severity. |

A screenshot shows one captured state. A 390px viewport demonstrates a particular layout width. Neither establishes browser behavior at **200% zoom**, where text size, effective viewport, wrapping and control reachability can change. Verify actual browser zoom at 200%, then inspect navigation, search, validation and contact for clipping, overlap, lost content and inaccessible controls. Record the browser, starting viewport and observed result.

No files were modified and no tests were executed in this exchange.

```

### My evaluation

Agent-assisted verification: source inspected, proposed changes checked against the contract, exact runtime evidence distinguished from suggestions. No-JavaScript submission and nested landmark fixes were implemented and tested; zoom remains unverified. Owner did not run these commands.

## Exchange 6

| Field | Value |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Codex; GPT-6 |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Source files, report FR/NFR/AC, budget, privacy limits and actual prior test results |

### Prompt

```text
Actual REFACTORING exchange postdeadline, read-only. Evaluate minimal maintainability refactor for original one-line HTML/CSS, while preserving original prototype commit and all translations/behavior. Recommend justified structure and checks, avoid unnecessary framework/dependencies. Current fixes disable search until initialization and replace nested aside with div. Explain which parts should stay separate and what not to change. Return full response; no file edits/executions.

```

### Response

```text
Format `index.html` and `style.css` into readable, consistently indented source. This is sufficient for the current site; a framework or additional dependency would add little value.

Keep the existing responsibilities separate:

- **`index.html`**: semantic sections, accessible controls and useful English fallback. Put each section and component on readable lines.
- **`style.css`**: group existing rules into foundation, navigation, sections, search/cards, responsive layout and print rules. Preserve selector order because it affects the cascade.
- **`content.js`**: retain the three matching flat dictionaries and stable keys. Formatting must not alter translations.
- **`app.js`**: retain local search and locale behavior. Keep handlers attached and locale initialization completed before enabling search controls.

Preserve the original prototype commit `fe71877335c1df780300a2edf9af4ba74b91889d`. Make formatting a separate commit so reviewers can distinguish it from the functional fixes. Do not rewrite that historical checkpoint.

During formatting, preserve IDs, anchors, classes, `data-*` attributes, ARIA relationships, URL handling, cache-version suffixes and stylesheet declaration order. Keep search disabled initially and retain the privacy `<div>` replacement. Avoid inserting whitespace inside inline text where it changes visible spacing. Do not rename translation keys, rewrite copy, add components or change filtering semantics in this refactor.

Verification should establish:

1. A reviewed diff containing only intended formatting changes.
2. Passing existing source checks, dictionary parity and unchanged decoded translation values.
3. Browser checks for language/metadata/fragment preservation, filtering/reset/validation and keyboard access.
4. JS-disabled and module-blocked fallback checks.
5. Before/after screenshots at the same desktop/mobile dimensions, plus an actual 200% zoom check.

No files were edited and no checks were executed in this exchange.

```

### My evaluation

Agent-assisted verification: source inspected, proposed changes checked against the contract, exact runtime evidence distinguished from suggestions. No-JavaScript submission and nested landmark fixes were implemented and tested; zoom remains unverified. Owner did not run these commands.
