Read-only review completed by inspecting the checkpoint diff, README, `app/AGENTS.md`, all files under `app/src`, and the new explanation tests. I did not edit files or run tests. “Confirmed” below means supported by source inspection; the proposed reproductions still need execution.

**V1 — Medium — Confirmed: structurally impossible available requests pass input validation**

Affected file: `week-11/app/src/explain.ts`, `validateInput`.

Evidence: validation checks time syntax and agreement between `isAvailable` and `reasonCode`, but does not check whether an allegedly available interval has `start < end`. For example:

```ts
await explainAvailability({
  roomLabel: 'Fictional room',
  start: '12:30',
  end: '12:00',
  isAvailable: true,
  reasonCode: 'available',
});
```

Tracing the code produces `The requested room is available from 12:30 to 12:00.` The same problem occurs with equal endpoints. This is inconsistent with AC1 and weakens F3 at the public explanation boundary.

Verification: add a test with this input and a spy adapter; assert rejection before the adapter runs. Keep E4 working: reversed clock values accompanied by `invalid_time` must remain explainable.

Minimal recommendation: reject an `available` input whose interval is structurally invalid. This checks internal consistency; it should not replace the deterministic booking checker or infer overlap, blocked status, or current time.

**V2 — Medium — Confirmed: returned output is read again after validation**

Affected file: `week-11/app/src/explain.ts`, `validateOutput` and `explainAvailability`.

Evidence: `validateOutput` reads `value.explanation` into a local string and validates it. After validation succeeds, `explainAvailability` reads `output.explanation` again. An adapter can return an object with a changing getter:

```ts
let reads = 0;
const adapter = async () => ({
  get explanation() {
    return ++reads === 1
      ? 'The requested room is available from 11:00 to 12:00.'
      : 'This room is unavailable because someone booked it at 15:00.';
  },
});
```

With the ordinary available fixture, the first string passes validation, while the second string is returned without validation. This violates F2 and the stated untrusted-output boundary. React escaping prevents HTML execution here; the confirmed issue is contradictory or invented explanation content.

Verification: pass this adapter to `explainAvailability` with the E1 input and inspect the returned explanation.

Minimal recommendation: read the property once, validate that snapshot, and return that same string. Have the validator return validated text or a sanitized output object instead of a type predicate.

**V3 — Low — Confirmed observation: UI race protection is implemented but has no automated regression coverage**

Affected files: `week-11/app/src/App.tsx` and `week-11/app/src/explain.test.ts`.

Evidence: `requestId` guards asynchronous completion, and edits/reset invalidate the current explanation. The supplied tests exercise the explanation module but never mount `App` or verify those interactions.

Verification: use a delayed adapter, request an explanation, change the selected time or reset, then resolve the old request. Confirm that neither the old explanation nor an obsolete loading state appears. Also verify failure-toggle changes during a pending request.

Minimal recommendation: add a focused UI regression test when a component-test setup is available, or record these exact manual checks. This is a coverage observation, not evidence that the current race protection is broken.

Additional inspection: `canBook` and the shared booking policy remain unchanged, and the existing booking tests are retained. The mock uses no network or browser secret. The generated label is separate from the status, and explanation completion does not update the deterministic decision. The timeout clears its timer and aborts its signal.

Uncertain: actual test/build results, desktop/mobile rendering, browser-specific time-input behavior, and adapters’ cooperation with cancellation were not verified. A synchronously blocking adapter cannot be interrupted by `setTimeout`; the current mock does not demonstrate that problem.
