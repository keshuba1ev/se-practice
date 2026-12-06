# AGENTS.md — Smart Campus SIS 05

## Purpose

Maintain a local-only fictional one-room availability checker. The deterministic policy decides; no reservation is written. Use no real timetable or personal data. Preserve the SIS acceptance criteria in ../report.md §2.5.

## Architecture

src/main.tsx mounts src/App.tsx. src/validation.ts parses form inputs. src/campusAvailability.ts owns frozen B1/B2 fixtures and output mapping. src/booking.ts and src/lib/availability.ts adapt the shared pure src/lib/availabilityPolicy.ts. src/explain.ts is retained optional mock-only functionality. Tests live in src/*.test.ts. package.json declares scripts and package-lock.json fixes installed versions.

## Setup

Use Node 22, npm and the existing lockfile. Work from sis-05/project. Install only the reviewed locked graph with npm ci --ignore-scripts. No new packages are needed for policy changes. CI browser tools, if used, must be pinned and isolated outside project/ and reviewed as workflow changes.

## Safe commands

From this directory, these configured commands may run:

- npm ci --ignore-scripts
- npm test
- npm run typecheck
- npm run lint
- npm run build
- npm audit --json (may exit 1; record and assess, do not auto-fix)
- npm audit --omit=dev --json
- npm run dev -- --host 127.0.0.1
- npm run preview -- --host 127.0.0.1 --port 4173 --strictPort

Use loopback servers only. Preserve raw stdout/stderr and exit codes in ../evidence/. The provided Python coursework checks run from sis-05/, not this project directory.

## Coding conventions

TypeScript strict mode. Keep booking rules in the existing pure policy, with no DOM, network, clock reads or mutations. Prefer small validation guards over new abstractions. Form clock parsing and numeric API validation are different boundaries; do not silently broaden the contract. Render user values as React text. Keep frozen fictional fixtures and existing public return shapes compatible for valid inputs. Keep package files unchanged unless a human reviews a concrete dependency patch.

## Test expectations

Retain all 60 baseline tests. Each confirmed defect needs a risk-ID regression (R1/R2) that fails before the patch, then passes with the full suite. Run npm test, npm run typecheck, npm run lint and npm run build. Verify ordinary and endpoint-touching behaviour and no booking mutation. Inspect desktop/mobile if UI changes; for policy-only changes a CI browser smoke at both widths is still desirable. Record every check not run and every failing audit. Read-only review must not edit files; compare tracked file hashes/status before and after. Never claim a test passed without an actual run.

## Forbidden actions

- Never commit secrets, API keys, passwords, credentials, .env files, confidential or real personal data.
- Never deploy to production or external hosting, or expose development/test servers publicly.
- Never run destructive commands: rm -rf, git reset --hard, force-push, database deletion or history rewriting. Preserve user changes.
- Never make unreviewed dependency changes: no npm audit fix, npm update, new packages or package.json/package-lock.json changes without human review of the concrete diff and its test results.

Human approval is required before any merge or production-release decision. Keep this coursework PR OPEN until grading; do not merge it. If a check fails or scope is unclear, stop dependent changes, preserve evidence and report it; do not disable tests, lint or safeguards.
