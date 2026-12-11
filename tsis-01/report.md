# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Keshubayev Abylay
**Group:** 16:00–19:00 (no group code)
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| Field | Value |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Codex through existing ChatGPT access; no additional purchase, paid tokens or hosting plan; no free-tier entitlement claim about existing subscription |
| Assistant (tool) | Codex in ChatGPT Work Mode |
| Exact model (with its version, or `not displayed`) | GPT-6 (deployment identifier not displayed) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Static semantic HTML, original CSS, JavaScript modules; no framework or third-party runtime dependencies |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh kk, Russian ru, English en |
| Hosting (InfinityFree, the subdomain) | InfinityFree free subdomain requested; account/HTTPS setup pending |

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| Field | Value |
| --- | --- |
| Target audience | Course assessors, peers and people interested in a student learning portfolio |
| User goals | Understand the owner's current learning focus, inspect truthful project evidence, select a language and reach a safe contact |
| Scope | One original single-page personal learning notebook: about, projects, learning direction, contact/privacy; three languages and a local project search |
| Constraints | No purchases or private data; InfinityFree HTTPS; desktop/mobile; checkpoint order; only owner-approved public claims |
| Risks | Hosting sign-in/SSL delay before deadline; unreviewed translation; exaggerated AI text; missing another-person usability test |
| Exclusions | No login, database, messaging backend, payments, grades, student ID, phone, home address, documents or third-party photos |

This requirements draft is committed before code. Public identity/education wording awaits explicit owner confirmation. Agent-assisted drafting is disclosed; no private background details are used as permission to publish.

### 2.2 Requirements

At least8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Display only owner-approved identity and learning focus. |
| FR-02 | Provide About, Projects, Learning and Contact anchor navigation. |
| FR-03 | Offer complete kk,ru,en content, labels, validation and metadata. |
| FR-04 | Language switching preserves the current section and updates html lang/title/description. |
| FR-05 | Show two truthful learning projects with GitHub evidence and AI-assistance disclosure. |
| FR-06 | Filter project cards locally with a labelled search form and clear/reset. |
| FR-07 | Reject a query over60 characters and show localized feedback; empty query restores all projects. |
| FR-08 | Provide GitHub contact and a privacy statement without collecting visitor data. |

Non-functional requirements covering all seven qualities:

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | No horizontal overflow at390px and1280px; content remains usable at200% zoom. |
| NFR-02 | usability | Navigation links reach named sections; current language is visible and search gives a result count. |
| NFR-03 | accessibility | Semantic landmarks, skip link, explicit labels, keyboard focus and no serious/critical axe findings in tested view. |
| NFR-04 | privacy | No student ID,phone,address,grades,documents,analytics,cookies or contact-data collection in site/. |
| NFR-05 | security | Render text with textContent; no unsafe HTML sinks, inline third-party scripts, credentials or network submissions. |
| NFR-06 | performance | Released static source below150KB excluding documentation; no remote fonts,images or framework runtime. |
| NFR-07 | maintainability | Content dictionary separate from layout; stable translation keys and no application dependencies. |

### 2.3 User stories and acceptance criteria

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor I want a truthful introduction so that I understand the owner's current level. |
| US-02 | As a reader I want my preferred language so that I can understand every essential element. |
| US-03 | As a mobile visitor I want readable navigation and cards so that I can browse without horizontal scrolling. |
| US-04 | As a reviewer I want project evidence so that I can distinguish learning work from commercial claims. |
| US-05 | As a visitor I want local project filtering and useful errors so that I can find relevant work safely. |
| US-06 | As a privacy-conscious visitor I want a safe contact route so that I can connect without entering personal data. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | Owner-approved content | Open introduction | Identity and learning status match the approved inventory, with no invented achievements |
| AC-02 | US-02 | At #projects in any supported language | Switch among kk,ru,en | Keep #projects; translate essential text/title/description and set correct html lang |
| AC-03 | US-03 | 390px or1280px viewport | Navigate and use project cards | No horizontal overflow and all controls remain reachable |
| AC-04 | US-04 | Projects section | Inspect both cards and links | Find accurate learning descriptions, AI disclosure and GitHub evidence links |
| AC-05 | US-05 | Project filter | Submit a match,empty query,or61-character query | Show matching cards,all cards,orlocalized validation error respectively; send no request |
| AC-06 | US-06 | Contact section | Follow contact and inspect privacy notice | Find GitHub contact, no private data and no form collecting personal information |

### 2.4 Backlog

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Approved content and requirements | US-01,US-04,FR-01,FR-05 | must | 1 | in progress |
| Sitemap,wireframes,UML and original visual direction | US-01,US-03,NFR-01 | must | 1 | planned before code |
| Prototype with separated content and layout | FR-01–FR-08 | must | 1 | not started at CP1 |
| Translations,validation and regression checks | US-02,US-05,NFR-03 | must | 2 | planned |
| Agent review and another-person usability check | NFR-02,NFR-03,NFR-05 | must | 2 | planned; human tester needed |
| InfinityFree HTTPS deployment and release checks | All ACs,NFR-05 | must | 2 | account/SSL pending |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 927cb4e | Public content and host account requested | Requirements,stories,backlog and privacy draft before any code |
| CP2 Design | 2026-12-11 | recorded after push | none | Original sitemap, wireframes, editable sequence/component diagrams and architecture before code |
| CP3 Prototype | not reached | not reached | none | Pending first unchanged AI output |
| CP4 Quality | not reached | not reached | none | Pending executed tests and review |
| CP5 Launch | not reached | not reached | none | Pending actual HTTPS launch; no launch claim |

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Introduction/learning focus | planned | planned | planned | Owner supplied/confirmed facts only | Owner publication permission pending |
| Projects Smart Campus and Seat Quote | planned | planned | planned | Own course repository and actual implemented projects | Describe truthfully as learning work with AI help |
| Learning direction/future plans | planned | planned | planned | Owner confirmation pending | No claims of completed qualifications |
| Contact/privacy text | planned | planned | planned | Original content | GitHub link only; no email/phone |
| Photography,icons,certificates | n/a | n/a | n/a | None used | No third-party image or document permission required |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Name/GitHub profile | omitted | Await owner confirmation before public use |
| Education/major/high school | omitted | Only publish exact confirmed wording,otherwise omit |
| Student identifier | omitted | Prohibited on website and subdomain |
| Phone,address,grades,documents | omitted | Unnecessary and prohibited; no actual values recorded here |
| Other people's names/photos | omitted | No consent and no need |
| Project descriptions | public | Own learning work,accurate evidence and AI disclosure; final owner confirmation requested |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Prior chat/repo details could leak into public biography | Whitelist approved public claims; exclude identifiers,phone,address,grades,documents |
| Copyright | Copy another student's design or unlicensed photos | Original layout,system fonts,no third-party visuals or template |
| False claims | AI may invent employment,awards or proficiency | Use student learning language and project evidence; owner approves facts |
| Bias in generated text | Translations may exaggerate ability or use inconsistent terminology | Keep a factual glossary and request human review in each language |
| Account security | Hosting credentials could appear in source or screenshots | Secure/manual sign-in only; no credentials in repository or chat; no purchases |

### 3.4 Contact method

Proposed contact is the owner's public GitHub profile only, pending confirmation. The site will not collect visitor names,email or messages and will not publish a personal phone number. No contact backend or database is needed.

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

Single page index.html: #about → #projects → #learning → #contact. The same sections exist for kk,ru,en. Language is a query parameter; the anchor remains the current section.

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.svg |
| Mobile | design/wireframe-mobile.svg |

Wireframes were drawn before implementation; these are original low-fidelity layouts, not screenshots of a completed page.

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Visitor language/filter flow | sequence | design/visitor-sequence.puml |
| Static modules and boundaries | component | design/site-components.puml |

### 4.3 Architecture

| Field | Value |
| --- | --- |
| Page or component structure | index.html semantic shell; style.css; app.js; content.js dictionaries |
| Navigation | Anchor links on one page, with skip link and visible focus |
| Language switching | Allowed kk/ru/en query value; preserve location.hash, update dictionary targets, html lang and metadata |
| Storage | No cookies, analytics, localStorage, database or submitted contact data; current locale is visible in URL |

### 4.4 Design decisions

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Original learning-notebook layout with system fonts and no photos | Portfolio template, remote font and portrait | Less visual decoration, but original structure, no copyright/photo issues and fewer requests |
| 2 | One semantic page with shared dictionary keys | Three copied HTML pages or a framework | Less duplicated layout and anchor preservation; JavaScript is needed for non-English enhancement, so English fallback must remain useful |
| 3 | Local project-search form and GitHub contact | Backend contact form | Demonstrates validation without collecting personal data; cannot send messages from the site |

These are agent-assisted design proposals consistent with the user's budget/privacy constraints; owner confirmation of content and choices is recorded separately.

### 4.5 Reused components

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | Original CSS/HTML, no template/framework/icons/images; browser-provided system fonts | No third-party assets redistributed |

PlantUML files are editable design source. Toolchain packages used later for testing are not shipped in site/.

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
