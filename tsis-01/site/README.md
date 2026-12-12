# Learning notebook
Original static personal site. Start from the repository root with `python3 -m http.server 8000` and open `/tsis-01/site/` (adjust path to the checkout). No build step, dependencies, remote fonts or images. JavaScript modules require HTTP rather than file://.

Content: `content.js` contains matching flat kk/ru/en dictionaries. Layout and useful English fallback are in `index.html`; presentation is in `style.css`; language and local project search are in `app.js`. Locale is stored only in the URL, preserving the fragment.

Acceptance: approved identity only; all four anchors work; all three locales update text and metadata; search handles matching, empty and over-60-code-point input locally; no overflow at 390/1280px; keyboard focus remains visible; GitHub is the only contact. Automated and deployed checks must be reported only after execution. Translations need owner/human review. Projects explicitly disclose AI assistance.
