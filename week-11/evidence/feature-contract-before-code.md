### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string, trimmed 1–60 characters | Reject blank, malformed, control characters or too long; label is data, never instructions. |
| `start` | input | HH:MM | Exact same-day format; support end-of-day 24:00. Reversed intervals may be explained as invalid_time, not silently repaired. |
| `end` | input | HH:MM | Same syntactic validation; no guessed times. |
| `isAvailable` | input | boolean from canBook | Reject nonboolean and reason/status contradiction. Only deterministic checker supplies status. |
| `reasonCode` | input | available, invalid_time, past_time, too_long, room_blocked, overlap | Reject unknown value; derive from shared pure deterministic policy through booking.ts. |
| `explanation` | output | object with explanation string | Nonempty, plain text, ≤280 characters, ≤2 sentences, agrees with status and supplies no extra facts/times. Conservative approved wording; other prose falls back. |

### 3.3 Acceptance criteria and failure behaviour

F1 Existing availability and overlap rules remain unchanged.
F2 The explanation agrees with the deterministic result; no invented booking details.
F3 Empty, malformed or overly long input is rejected.
F4 API timeout, error or unavailable key produces a safe fallback.
F5 A user can distinguish generated explanation from confirmed booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | Validation message; no adapter call or changed booking decision. |
| The model times out | Reason-based deterministic fallback; status remains unchanged. |
| The model fails (error, no key) | Same safe fallback; checkbox simulates rejection without network/key. |
| The model's answer contradicts the decision, or invents a detail | Output discarded; fallback from the deterministic reason, separate generated label. |

### 3.4 The flow

```text
request -> parse/validate -> canBook + availabilityReason (shared evaluateBooking decides)
        -> frozen {roomLabel,start,end,isAvailable,reasonCode}
        -> explainAvailability -> mockAdapter with 1000ms timeout
        -> output validation / reason-based fallback -> separate generated explanation
```

Only evaluateBooking/canBook/availabilityReason decide availability. Adapter output cannot modify status or bookings. No network, login, database, external deployment or provider dependency.
