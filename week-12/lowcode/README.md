# Google Sheets low-code build

Live private sheet: retained in the owner browser; its private identifier is omitted from the public repository.

Only free core Sheets formulas, normal cells and a dropdown were used. No paid feature, Gemini, add-on, Apps Script, payment or new subscription was used. The existing account showed a Google subscription badge; its billing entitlements were not inspected, so this is a claim about the free features used, not about the account having no other subscriptions.

## Rebuild and operate
1. Create a blank Google Sheet with semicolon formula separators (this sheet has Russian locale).
2. Paste configuration.tsv into A1. Apostrophes keep clocks as text.
3. Make B6 a single-select dropdown with no and yes. Formula validation also rejects other values.
4. Input form: B4 start, B5 duration, B6 blocked, B7 now. Outputs: B9 isAvailable, B10 reasonCode, B11 message. Recalculation is the workflow, not a booking submission.
5. Fixed bookings: F5:H6. Helpers: D4 start minutes, D5 end, D6 now minutes, D7 validity. Hide C:E for clarity; this is NOT a security boundary. Owners can edit any cell.
6. Set A width 230, B width 470; wrap B11. Highlight B4:B7 pale yellow, A9:B11 pale green. Merge A1:H1, 18pt bold title, other cells 12pt.

This is an in-sheet input form, not a separate Google Forms web page. It returns results immediately in the same sheet. No database, reservation creation, API integration or assistant output is simulated. T1–T8 were actually operated through the browser; see ../evidence/lowcode-runtime.json.

## Export and portability
configuration.tsv and formulas.md are exact, readable configuration exports from the values/formulas used to build the live sheet. The browser also produced an XLSX export on its connected device, but that device export is not accessible in the coding workspace; no XLSX attachment in this repository is claimed. These text exports omit some native formatting/validation metadata, documented above. Importing into Excel or LibreOffice has NOT been tested; REGEXMATCH/IFS and locale support may differ.

## Security
General access was inspected: restricted, one owner, no additional shares. Only fictional data. No external connectors or secret cells configured. abc, -5 and the HTML img string were tried in B5 and returned invalid_time with no dialog. Platform patching is vendor managed and was not audited. Do not call this production ready: permissions and owner-editable formulas are operational risks.
