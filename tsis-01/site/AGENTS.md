# Site scope
Applies to this directory. Keep static HTML/CSS/JavaScript and no application dependencies. Do not add private information, invented credentials, analytics, cookies, remote assets or network form submission. Use textContent for translated and user-controlled text. Keep all content.js language keys in parity and preserve the useful English HTML fallback when editing content.

Run `python3 -m http.server 8000` from the checkout root for inspection. Check HTML, JS syntax, language switching with #projects, 0/60/61 Unicode character searches, reset, keyboard navigation, 390/1280px layout and public links. Existing repository tests are outside this directory; do not alter them to hide failures. Acceptance criteria are recorded in ../report.md §2.3. Record actual results and remaining limitations; never invent human testing or launch evidence.

## Conventions
Use semantic HTML, two-space JavaScript indentation, const by default, descriptive names, textContent for text, and identical flat localization keys. Keep application changes scoped and evidence truthful.
