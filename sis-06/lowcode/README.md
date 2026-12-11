# Free Google Sheets implementation

The owner-only workbook uses ordinary Google Sheets formulas, no paid feature, built-in AI or Apps Script. Existing account billing was not audited; no subscription was purchased. The workbook is not publicly shared. Its private identifier is deliberately omitted from the repository.

`formulas.tsv` is the exact configuration pasted into A1:H10 in the live builder. Create a blank Google Sheet in a locale using semicolon formula separators, select A1 and paste the complete TSV. Apostrophes preserve count inputs as text. E evaluates the ordered contract; F is Boolean; G is the remainder (blank means null); H is the exact message. Edit B:D for each quote. Nine execution rows represent eight cases, because T7 is repeated twice.

The actual calculated values were copied from the selected live cells into `../evidence/lowcode-observed.tsv`. The actual screenshot is `../evidence/lowcode-results.jpg`. No result is simulated. ExportGsuite reported an XLSX path, but that path was unavailable to the browser filesystem (ENOENT); a native workbook export is therefore not claimed. The reproducible formula export is provided instead.

Limitations: owners can edit formulas; no application-level access separation or concurrency control exists; hosted platform internals cannot be inspected. Formulas use validated numeric cells and constant messages, without external imports or scripts. Untrusted pasted text must remain text, because a leading equals sign is an executable spreadsheet formula. This workbook is for fictional local teaching use, not a public reservation service.
