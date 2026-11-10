# Field Desk website form handoff sample

An original, AI-assisted local demo for a one-form pilot. A basic HTML form sends a fictional email, service, and message. The local destination assigns a receipt ID and exposes the stored fields at `/leads` so the submitter can compare them with the original input.

Run `node demo.mjs` from this directory with Node.js 24. Open the printed loopback URL in Chromium. Only use fictional inputs. The demo stores data in memory and clears it on exit. It does not send email or connect to a CRM.

To reproduce the browser checks with Playwright CLI, open the printed URL and run the script in the same session.

```powershell
$demoUrl = Read-Host 'Enter the loopback URL printed by demo.mjs'
playwright-cli -s=form-lead-demo open $demoUrl
playwright-cli -s=form-lead-demo run-code --filename browser-check.js
playwright-cli -s=form-lead-demo close
```

## November 9 check

- Passed at 390 and 1280 pixels without horizontal overflow. The first input was reachable with Tab.
- A real browser submission returned HTTP 201. The exact email, service, and message were found at the destination under the receipt ID. One new row was stored.
- An invalid email returned HTTP 422. A JSON payload returned HTTP 415. Neither created an extra row. A separate 21,000-character payload received HTTP 413.
- The first CLI attempt failed to parse a multiline argument. The second reached the form submission, then failed because its API request used a relative URL without a base. Passing the test as a file and resolving URLs against the local page fixed both. The final run passed.

The buyer's site, field mapping, permissions, CRM, and production delivery must be checked separately after scope and access are agreed.

## November 10 design and browser check

Field Desk uses the black and silver palette, fine rules, large two-line headline, and split layout of the [MBANI-inspired Alder Field sample](../wordpress-kadence-sample/field-guide.html). The numbered steps describe the route a test lead takes. The demo runs locally and needs no external assets.

- [Desktop preview](../output/playwright/field-desk-desktop.png) and [mobile preview](../output/playwright/field-desk-mobile.png).
- Chromium showed two columns at 768 and 1280 pixels and a single column at 320 and 390 pixels. All four widths fit without horizontal overflow. Tab reached the email field first.
- Submitting the form returned HTTP 201 and a receipt ID. The destination contained exactly one new row with that ID and the submitted email, service, and message.
- The invalid email, JSON body, and oversized form returned HTTP 422, 415, and 413 respectively and added no rows.
- The first run had a favicon request return HTTP 404 after the JSON receipt opened. The loopback server now answers that request with HTTP 204. The rerun passed and reported no console errors.
