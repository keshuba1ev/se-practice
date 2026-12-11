# Campus Event Seat Quote

A new, fictional, dependency-free seat quote. It creates no reservations and sends no network requests. Inputs are strict text decimal counts, as specified in report section 2.3.

From `sis-06/code/`:

```sh
node --test
npm run check
python -m http.server 4176 --bind 127.0.0.1
```

Open http://127.0.0.1:4176 . No install is needed; Node 24 and Python 3 are used. Stop the server with Ctrl+C. Never expose this development server publicly.

`src/validate.js` validates text and ranges; `src/quote.js` is the pure decision; `src/output.js` defines output messages; `src/ui.js` connects the DOM. CSP blocks connections and third-party scripts. There is no persistence, authentication, database, API secret or third-party application dependency. A successful quote is not a guarantee against concurrent requests.
