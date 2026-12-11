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
| Hosting (InfinityFree, the subdomain) | InfinityFree free: https://abylay-builds.infinityfreeapp.com/; HTTPS verified |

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

This requirements draft is committed before code. Owner supplied name, ICT support experience, hackathon result and commissioned work; education specifics omitted. Agent-assisted drafting is disclosed; no private background details are used as permission to publish.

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
| CP2 Design | 2026-12-11 | c1e5faf | none | Original sitemap, wireframes, editable sequence/component diagrams and architecture before code |
| CP3 Prototype | 2026-12-11 | fe71877 | Public biography supplied | First output committed unchanged |
| CP4 Quality | 2026-12-11 | ac50329; 6f19ac3 | KK label feedback | Tests, corrected translation/privacy, visible ҚАЗ |
| CP5 Launch | 2026-12-11 | 39a14fa | Reflection and human test requested | Live HTTPS and genuine evidence; incomplete items disclosed |

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Introduction/learning focus | implemented | implemented | implemented | Owner supplied/confirmed facts only | Owner supplied public facts in chat |
| Projects Smart Campus and Seat Quote | implemented | implemented | implemented | Own course repository and actual implemented projects | Describe truthfully as learning work with AI help |
| Learning direction/future plans | implemented | implemented | implemented | Owner supplied public facts; broader claims omitted | No claims of completed qualifications |
| Contact/privacy text | implemented | implemented | implemented | Original content | GitHub link only; no email/phone |
| Owner portrait | same photo | same photo | same photo | Owner-uploaded photo; authorized2026-12-12 | User explicitly requested publication; original image, CSS presentation |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Name/GitHub profile | public | Owner supplied biography and authorized personal site |
| School | public | Owner confirmed NIS Physics and Mathematics, Semey; no graduation year or degree inferred |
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

Contact is the owner's public GitHub profile only. The site will not collect visitor names,email or messages and will not publish a personal phone number. No contact backend or database is needed.

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
index.html
  #about
  #projects
  #learning
  #contact
```

Single page index.html: #about → #projects → #learning → #contact. The same sections exist for kk,ru,en. Language is a query parameter; the anchor remains the current section.

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.svg |
| Mobile | design/wireframe-mobile.svg |

Wireframes were drawn before implementation; these are original low-fidelity layouts, not screenshots of a completed page.

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour — visitor language/filter flow | sequence | design/visitor-sequence.puml |
| Structure — static modules and boundaries | component | design/site-components.puml |

### 4.3 Architecture

| Field | Value |
| --- | --- |
| Page or component structure | index.html semantic shell; style.css; app.js; content.js dictionaries |
| Navigation | Anchor links on one page, with skip link and visible focus |
| Language switching | Allowed kk/ru/en query value; preserve location.hash, update dictionary targets, html lang and metadata |
| Storage | Application adds no cookies, analytics, localStorage, database or submitted contact data; host may use technical cookies; current locale is visible in URL |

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

First usable output committed unchanged: fe71877335c1df780300a2edf9af4ba74b91889d. Exact prompt: evidence/ai-stage-2-prompt.txt; complete response: evidence/ai-stage-2-answer.txt. The six site files are preserved in that commit. No template or copied personal site was used.

```text
Exchange2 IMPLEMENTATION. Save exact prompt + complete response. Immediately build first usable unchanged prototype in tsis-01/site NOW (you have ~3min). Original distinctive learning-notebook warmcream/navy/orange layout, semantic index.html, style.css, app.js, content.js complete kk/ru/en (40+ flat keys parity) including metadata/nav/buttons/local search/error. Show owner-approved facts above, no school/major invented. English fallback shell useful withoutJS; locale querylang keeps anchor, updateshtml lang/title/meta; localprojectfilter max60Unicodechars; nevernetworksubmit/unsafeHTML, emptysearch resets, localizedcount anderror; useURLlang no cookies/localStorage. Two own learning projects withAIassistance and links https://github.com/keshuba1ev/se-practice/tree/week-12/week-12/app and /tree/sis-06/sis-06/code. GitHubcontact only. SiteREADME+AGENTS scopecommandsconventionsAC; no packagesimagesexternfonts. Do not modify provided tests/report/design, no git commits. Write highquality complete translations inclbio1yearICTsupportIoTExponenta,3rdAIHACKATHONTURKISTAN2025,currentlyCRM/Telegram/web/landing work, studentAIlearning. Tell me filesready IMMEDIATELY; I must commit CP3 unchanged before any bugfix/refactor. No deliberate defects. Full response can reference complete file contents using allowed omission notation with commit hash supplied later. Keep actual generated files unchanged until instructed.

```

### 5.2 Clean-up of the generated code

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Global validation flag replaced by local const in app.js; unnecessary BUILD LOG labels removed. |
| Placeholder text | Reviewed all dictionary keys; no lorem ipsum or empty biography shipped. |
| Fabricated claims | Kazakh SeatQuote price claim corrected to capacity calculation; only owner-supplied work/award facts retained. |
| Exposed secrets | Source inspected for credentials and prohibited personal values; none found in site/. |
| Unnecessary packages | No runtime packages, remote fonts or third-party scripts shipped. |

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| navAbout | navigation | Мен туралы | Обо мне | About |
| navProjects | navigation | Жобалар | Проекты | Projects |
| searchButton | button | Іздеу | Найти | Search |
| resetButton | button | Барлығын көрсету | Показать все | Show all |
| searchError | validation | 60 таңбадан артық енгізбеңіз. | Введите не более 60 символов. | Use 60 characters or fewer. |
| title | metadata | Абылай Кешубаев — Оқу күнделігі | Абылай Кешубаев — Учебный дневник | Abylay Keshubayev — Learning notebook |
| description | metadata | Практикалық жобалар арқылы AI инженериясын үйреніп жүрген студент. | Студент, изучающий AI-инженерию через практические проекты. | A student learning AI engineering through practical projects. |
| experienceText | content | IoT Exponenta компаниясында ICT техникалық қолдау саласында бір жыл жұмыс істедім. | Один год работы в технической поддержке ICT в IoT Exponenta. | One year in ICT technical support at IoT Exponenta. |
| projectTwoText | content | Оқу калькуляторы: 1–4 орынға сұраудың қалған сыйымдылыққа сыятынын тексереді. Орын брондалмайды. | Учебный калькулятор: проверяет, помещается ли запрос на 1–4 места в оставшуюся вместимость. Бронирование не создаётся. | A learning calculator that checks whether a request for 1–4 seats fits the remaining capacity. It creates no reservation. |

### 6.2 Review and encoding

| Field | Evidence |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | AI generated and compared dictionaries; owner only reported KK label and requested KZ. Visible label changed to ҚАЗ; complete human translation review NOT completed. |
| How the switch keeps the visitor on the same page | URL query lang changes while hash stays; T-03–05 verify #projects. |
| lang attribute per language | kk, ru, en; kk is the language code, not KZ country code. |
| UTF-8 and Kazakh letters checked on the deployed site | Browser displayed Kazakh letters; evidence/lang-kk.jpg. |

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 | T-01; source review | PASS |
| AC-02 | FR-03,FR-04 | T-03,T-04,T-05 | PASS |
| AC-03 | NFR-01 | T-11,T-12 | PASS |
| AC-04 | FR-05 | T-09 | PASS |
| AC-05 | FR-06,FR-07 | T-06,T-07,T-08 | PASS |
| AC-06 | FR-08 | T-09; source inspection | PASS |

### 7.2 Executed tests

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | capture-site.cjs T-01 | Assertion holds | English identity title | PASS | CI Chromium; T-13 Firefox; local server |
| T-02 | navigation | capture-site.cjs T-02 | Assertion holds | All four navigation links clicked | PASS | CI Chromium; T-13 Firefox; local server |
| T-03 | language switching | capture-site.cjs T-03 | Assertion holds | kk metadata/anchor state | PASS | CI Chromium; T-13 Firefox; local server |
| T-04 | language switching | capture-site.cjs T-04 | Assertion holds | ru metadata/anchor state | PASS | CI Chromium; T-13 Firefox; local server |
| T-05 | language switching | capture-site.cjs T-05 | Assertion holds | en metadata/anchor state | PASS | CI Chromium; T-13 Firefox; local server |
| T-06 | forms | capture-site.cjs T-06 | Assertion holds | One matching card | PASS | CI Chromium; T-13 Firefox; local server |
| T-07 | error handling | capture-site.cjs T-07 | Assertion holds | 61-character query rejected | PASS | CI Chromium; T-13 Firefox; local server |
| T-08 | forms | capture-site.cjs T-08 | Assertion holds | Reset restores both | PASS | CI Chromium; T-13 Firefox; local server |
| T-09 | links | capture-site.cjs T-09 | Assertion holds | Four expected GitHub anchors | PASS | CI Chromium; T-13 Firefox; local server |
| T-10 | accessibility | capture-site.cjs T-10 | Assertion holds | landmark-complementary-is-top-level | PASS | CI Chromium; T-13 Firefox; local server |
| T-11 | responsive layout | capture-site.cjs T-11 | Assertion holds | 1280px no overflow | PASS | CI Chromium; T-13 Firefox; local server |
| T-12 | responsive layout | capture-site.cjs T-12 | Assertion holds | 390px no overflow | PASS | CI Chromium; T-13 Firefox; local server |
| T-13 | browser compatibility | capture-site.cjs T-13 | Assertion holds | Firefox loads module and heading | PASS | CI Chromium; T-13 Firefox; local server |
| T-14 | error handling | capture-site.cjs T-14 | Assertion holds | [] | PASS | CI Chromium; T-13 Firefox; local server |
| T-15 | deployed-site | Open public HTTPS; switch kk/ru/en; search 61 characters | Translated page and localized error | All three rendered; error shown | PASS | Cloud Chrome; launch-desktop.jpg, lang-*.jpg, live-validation.jpg |

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| node --test tests/site.test.mjs | Source contracts, dictionary parity, privacy and module behavior | 14/14 PASS after review fixes; evidence/site-node-tests-postdeadline.txt; original 12/12 output retained |
| Playwright Chromium + Firefox | Fourteen browser assertions | 15/15 PASS plus safe-fallback assertions; evidence/browser-results.json; final CI run 48854352605 |
| axe-core 4.10.3 | Accessibility in tested local desktop view | Final CI 48854352605: no axe violations after landmark fix; evidence/axe.json |

```text
✔ three dictionaries contain exactly 50 identical flat keys (1.98683ms)
✔ metadata navigation buttons and validation are translated (0.30572ms)
✔ UTF-8 Kazakh letters survive source decoding (0.440512ms)
✔ no prohibited identifier patterns or private contact fields (0.369396ms)
✔ semantic landmarks skip link and explicit search label (0.409826ms)
✔ no secret markers unsafe sinks network calls or tracking storage (0.390829ms)
✔ all internal anchors have targets (0.310587ms)
✔ script stylesheet and imported dictionary exist (0.369736ms)
✔ released static source remains below 150KB (0.317027ms)
✔ two exact project evidence links and GitHub contact (0.346411ms)
✔ English fallback shell and explicit no-JS explanation (0.268103ms)
✔ locale allowlist hash-safe URL and Unicode validation are present (0.267343ms)
ℹ tests 12
ℹ suites 0
ℹ pass 12
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 152.05484

```

Raw outputs are preserved in evidence/, not rewritten here. Automated accessibility does not prove full accessibility. External-link check asserts destinations, not remote server availability. Public captures from initial launch are historical evidence; latest source changes visible Kazakh label and cache versions.

### 7.4 Manual user test

Owner reported a friend tested the live site in Chrome on the owner’s laptop. This is owner-supplied manual evidence, not an assistant-observed session. Owner also requested a clearer visible Kazakh label, changed to ҚАЗ.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Friend (owner-reported), laptop Chrome | Click buttons, search, change languages, open GitHub profile | All tried controls clickable; search worked, languages changed and GitHub opened | No defect reported by friend; earlier owner label feedback changed KK to ҚАЗ |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Verified live | Public browser HTTPS without certificate warning |
| Input validation | Local max60 Unicode characters | T-07; no network submission |
| Secret handling | No credentials in site | Source review; manual hosting login |
| Authentication (none, or the threat model) | none | Public static portfolio; host account is separate |
| Graceful failure | English HTML fallback | Content remains readable without module; no offline promise |
| Backup of source files | Git checkpoint commits | CP1–CP4 preserved; final report committed separately |

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | How I gave it |
| --- | --- |
| Requirements | Report FR/NFR/AC and original handout |
| Repository map | site/,design/,evidence/,tests/ |
| Constraints | No purchases, no identifiers, original design, three languages, no credentials |
| Relevant files | index.html,style.css,app.js,content.js; README and AGENTS |

### 8.2 The agentic review

The original session hit a usage limit. On 2026-12-12 Almaty the authorized separate agent resumed read-only; this review is explicitly AFTER the deadline. Exact prompt and complete answer: evidence/ai-stage-3-prompt.txt and -answer.txt.

```text
User asks finish TSIS now after deadline, current timestamps only. Resume if quota permits. Read-only REVIEW exchange: inspect /workspace/scratch/ab26a17e9871/tsis01-work/tsis-01/site plus report FR/NFR/AC, README and AGENTS. Review requirements, security, accessibility, maintainability. Return 3+ concrete findings with severity,file,line,evidence,verification and minimal fix. No edits or commands modifying files. Distinguish confirmed versus hypotheses. This is actual post-deadline review, not retroactive evidence. Exact prompt is this message; full response will be preserved.

```

| Finding | Verification and action |
| --- | --- |
| Search can submit q via GET without JavaScript — medium, confirmed | Native enabled form required preventDefault. Initially disabled controls and removed name serialization; runtime JS-disabled/module-blocked assertions passed in CI 48854352605. |
| Nested complementary landmark — low, confirmed | Original axe finding verified. Replaced aside with div; final axe rerun records actual remaining findings. |
| Missing 200% zoom evidence — confirmed gap | 390px reflow is not browser zoom. Actual 200% zoom NOT RUN; NFR-01 partially verified only. |
| One-line HTML/CSS — low, confirmed | Formatting separate commit da8026a; original prototype preserved; regression checks passed. |
| Language switching can change search matches — hypothesis/product decision | Current matching follows translated visible content. No stability guarantee was specified; left unchanged. |

### 8.3 Suggestions and decisions

Agent-assisted implementation decisions; not a claim the owner independently reviewed every diff.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Shared dictionary for all languages | accepted | Avoid copied markup | site/content.js; parity tests |
| 2 | Local search and safe GitHub contact | accepted | No personal-data backend needed | app.js; T-06–09 |
| 3 | Dependency-free original notebook layout | accepted | Budget and maintainability | site/style.css; CP3 |
| 4 | SeatQuote Kazakh price description | corrected | Implemented feature calculates capacity, not price | CP4 content.js diff |
| 5 | Continue through paid upgrade after agent limit | rejected | No purchases authorized or needed | Usage-limit event; no upgrade bought |
| 6 | Absolute no-cookie hosting claim | corrected | App adds none, host may use technical cookies | CP4 privacy dictionary |

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| Field | Value |
| --- | --- |
| Public URL (https://…) | https://abylay-builds.infinityfreeapp.com/ |
| Final commit | 26b4999631c85d9e728ed8ea6c9d07396c964128 (profile update); original tagged source da8026a |
| Release tag | tsis-01-release; published at https://github.com/keshuba1ev/se-practice/releases/tag/tsis-01-release on 2026-12-12 Almaty, points to da8026a. |
| Launch date | 2026-12-11 |
| Hosting limitations | Free InfinityFree; provider technical cookies, availability limits and browser checks; no purchased plan. Automatic subdomain HTTPS. |
| Known limitations | Postdeadline fixes/review/tag disclosed; translations not fully owner-reviewed; reflection below is owner text edited for factual accuracy; 200% zoom not executed. |

### 9.2 Checks on the deployed site

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Real cloud-browser kk/ru/en screenshots |
| Every navigation path | PASS | Four section anchors present; same-page navigation |
| Every asset (images, fonts, styles) | PASS | Local stylesheet/modules loaded; no images or remote fonts |
| Every form | PASS | Search; long-input error and reset |
| Mobile layout | PASS | CI run 48852113676 captured real public 390px screenshot: evidence/launch-mobile.png |

### 9.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| L15 | Owner reflection remains below400words; factual AI edits disclosed. |

The checker is structural: a PASS does not prove full human translation review, an unassisted reflection, or actual200% zoom. Final source fixes and four exchanges/tag were completed after the deadline; original predeadline commits remain intact.

## 10. Reflection

<!-- Write your reflection below this line -->

Цели и распределение ролей
Начиная работу над этим TSIS, я ставил перед собой цель получить готовый, опубликованный по защищённому протоколу HTTPS веб-прототип с достоверным содержанием и корректным переводом. Всю техническую реализацию — генерацию структуры, настройку окружения, прогон тестов и финальный деплой проекта — выполнял AI-агент. Однако из-за большого объёма задач его отдельная сессия достигла лимита и прервалась. Моя роль заключалась в том, чтобы обеспечить проект проверенным исходным материалом (в частности, я лично предоставил текст биографии) и провести финальный ручной аудит уже развёрнутого сайта перед сдачей работы.

Что я проверил лично и какие ошибки обнаружил
После того как сайт открылся по HTTPS, я вручную просмотрел доступные разделы, проверил отображение блоков, работу навигации и качество текстового наполнения. При вычитке биографического раздела и сопоставлении языковых версий я обратил внимание на подпись «KK». Это правильный код казахского языка, но для посетителя подпись «ҚАЗ» оказалась понятнее. Этот случай показал, что даже технически допустимые обозначения требуют проверки удобства интерфейса.

Помимо проверки основной страницы и биографии, я пока не могу подтвердить полную вычитку всех языковых версий — на данный момент мой личный аудит охватил именно главный экран и биографический блок. Ошибочным оказалось ожидание, что после успешной публикации и базовых тестов агента контент не потребует ручной редакторской ревизии.

Выводы и следующие улучшения
Главный урок этого TSIS заключается в том, что автоматизация настройки, тестирования и деплоя не гарантирует точность содержания. AI-агент ускоряет работу с инфраструктурой и кодом, но его результат всё равно требует проверки человеком. В будущем я планирую разделить процесс на два этапа: сначала фиксировать тексты и переводы в отдельном чек-листе, а после публикации проводить сверку каждой языковой версии по заранее составленному списку, не полагаясь исключительно на завершённый деплой.


Editorial disclosure (outside student reflection): owner supplied the account; AI corrected attribution, kk terminology and scope. It is not claimed to be wholly without AI assistance.


Post-launch profile update (2026-12-12): owner explicitly supplied portrait and confirmed school. Added local portrait.webp (original WebP, no generative editing), localized alt and education in kk/ru/en. Original launch tag remains immutable; this update is a later version. Full-height original image is published; CSS controls layout only. No graduation year or university degree inferred.

Profile verification: 15/15 Node tests passed (evidence/profile-node-tests.txt); CI48856844599 succeeded on26b4999. Public portrait loaded at960px intrinsic width; school text and alt verified in ru/kk/en. Responsive browser suite remains green. Owner authorized school name and photo in chat2026-12-12.

Owner-confirmed education update2026-12-12: third-year bachelor’s student, KBTU, School of Information Technology and Engineering, Information Systems program. Added in all three languages; no graduation year or completed university degree claimed.
