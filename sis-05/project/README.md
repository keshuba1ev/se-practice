# Smart Campus — SIS 05 review target

Small local-only fictional Room A-101 availability checker, imported unchanged from Week 12 before this documentation was added. No real timetable, booking writes, login, database or remote AI connection.

## Setup and run

Use Node 22 and npm with the committed package-lock.json. From this project directory:

```sh
npm ci --ignore-scripts
npm test
npm run typecheck
npm run lint
npm run build
npm run dev -- --host 127.0.0.1
```

Open the localhost URL Vite prints. For the built application, use `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`. Do not expose either server publicly. CI browser tooling is separate from application dependencies.

## Architecture

- src/main.tsx mounts React; src/App.tsx owns the form/result UI; src/campus.css styles it.
- src/validation.ts normalizes strict HH:MM clocks and integer duration.
- src/campusAvailability.ts holds frozen B1/B2 data and maps results.
- src/booking.ts preserves boolean and reason APIs.
- src/lib/availabilityPolicy.ts owns deterministic rules, used by src/lib/availability.ts too.
- src/explain.ts is retained optional mock explanation code; current UI does not call it.
- Three inherited Vitest files exercise 60 tests. Targeted SIS regression tests will be added alongside them.

## Fixed demo

Room A-101, B1 10:00–11:00, B2 14:00–15:00, explicit now 09:00. Start 11:30 / duration 60 / blocked no is available; 10:30 / 60 overlaps; 13:00 / 60 touches B2 and is available. Checking never adds a booking.

## Safety and verification

Read AGENTS.md first. Dependency versions are locked, not necessarily safe: `npm audit` reports inherited development-tool advisories; an audit failure must be disclosed, never automatically fixed. The fresh production-only audit has no reported advisories, which is not proof of absence of all vulnerabilities. No production release is authorized. Changes require tests, typecheck, lint, build and human diff review before merge.

## Data-review state

For corrupt stored intervals the detailed policy and legacy checkAvailability API return status `needs_review` with reason `invalid-bookings`. This is a data integrity error, not a claim that the room is normally occupied. No record is silently skipped, swapped or clipped. Boolean canBook still returns false to fail closed; its simple return shape cannot represent uncertainty. Consumers needing the distinction must use the detailed result. The current UI's immutable fixtures are valid and do not create this state.
