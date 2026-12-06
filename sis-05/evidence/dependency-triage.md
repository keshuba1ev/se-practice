# New SIS 05 dependency inspection, 2026-12-06

Fresh baseline npm audit: 24 findings (2low/7moderate/12high/3critical), exit1. Fresh omit-dev audit:0, exit0. No package files changed; exploitability of all24 has NOT been established or dismissed.

- Vitest3.2.4 is affected by GHSA-5xrq-8626-4rwp; this advisory concerns UI/API server exposure or Windows UI/Browser Mode. Here npm test uses vitest run on Linux, not the UI/API server. This narrows that advisory's observed reachability, not every Vitest finding.
- Vite5.4.8 is affected by GHSA-vg6x-rcgg-rjx6. The advisory explicitly includes dev servers listening only locally: a malicious webpage can reach/read the development server under the vulnerable origin/CORS behavior. A loopback bind alone therefore does not prove safety.
- esbuild GHSA-67mh-4wv8-2f99 similarly concerns its serve feature. This project uses Vite; no direct esbuild serve command was configured, but Vite advisories are present independently.

Sources inspected (advisory content, no exploit executed):
https://github.com/advisories/GHSA-5xrq-8626-4rwp
https://github.com/advisories/GHSA-vg6x-rcgg-rjx6
https://github.com/advisories/GHSA-67mh-4wv8-2f99

Decision: retain R3 at2×3=6 until an exposure/upgrade review is complete. No production release; no npm audit fix/update or dependency edits. Only isolated coursework verification with fictional inputs, no secrets and no untrusted website browsing in the same browser while a vulnerable dev server runs. These controls reduce exposure without claiming that all advisories are remediated.
