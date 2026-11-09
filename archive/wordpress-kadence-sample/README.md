# Alder Field Advisory sample

A fictional consulting homepage for demonstrating a one-page website deliverable. It uses original copy and contains no client assets.

## Revised portfolio sample

- [Open the revised standalone page](field-guide.html)
- [Desktop screenshot](../output/playwright/alder-field-guide-desktop.png)
- [Mobile screenshot](../output/playwright/alder-field-guide-mobile.png)

Design reference [MBANI umbrella source at the inspected revision](https://github.com/MBANI-Ecosystem/mbani-core/tree/36ae0038a91383a3b6543fca6bc40098e3689374/umbrella-web). The portfolio study takes its black and silver palette, split hero, fine rules, and numbered handoff from the umbrella site. The Alder Field mark and route diagram are original inline SVGs.

Chromium passed at 320, 390, 768, and 1280 pixels. The page stayed within the viewport, the skip link focused the main content, the section links worked, and the project brief opened with the keyboard. The first Playwright launch blocked direct file access, and the check passed after serving the sample over loopback. Screenshots were inspected at 1280 and 390 pixels.

## Original sample and WordPress blueprint

- [Original HTML preview](preview.html)
- [Original desktop screenshot](../output/playwright/alder-field-desktop.png)
- [Original mobile screenshot](../output/playwright/alder-field-mobile.png), used in the first SO Design Online email
- [WordPress Playground blueprint](blueprint.json) is intended to install Kadence Theme and Kadence Blocks and seed the original layout using core Gutenberg blocks.

Playwright opened the page on a local HTTP server. At 1280 × 900, the three service cards fit in one row with no horizontal overflow. At 390 × 844, the cards stacked in one column, the page stayed within its viewport, and the button navigated to the contact section. Both views showed one primary heading. The first run reported a missing favicon. Adding an inline favicon removed that request on the second load.

## WordPress verification

The first package metadata lookup timed out. A later metadata read returned version 3.1.63, but its local installation terminated with a registry timeout fetching an Octokit dependency. Hosted Playground initially failed to load JavaScript over HTTP/2. A separate browser launched with HTTP/2 disabled eventually loaded the Playground controls. The seeded page, active theme and plugin, and block editor have not yet been verified in WordPress.

## Proposed deliverable for a matching buyer

**US$50 for one responsive static page** using buyer-supplied copy and branding, up to four sections, with mobile and desktop checks, one revision within scope, and source handoff. A simple approved contact link can be included. Hosting, forms, CMS integration and the delivery date require a separate agreement. An enquiry about this scope was sent to SO Design Online. Buyer acceptance is unconfirmed.

### Native WordPress fallback

On November 9 the re-opened hosted Playground showed its controls, but the JavaScript bundle failed with an incomplete HTTP response and the inner frame stayed on Loading. The separate native fallback used official PHP and WordPress package sources. The SQLite integration and Kadence Theme archives downloaded and extracted. PHP, WordPress core, and Kadence Blocks had partial ZIP files when the scoped download was stopped. No PHP runtime or WordPress installation was started. The partially downloaded archives and temporary test files remain outside this repository.

- [Official PHP for Windows downloads](https://www.php.net/downloads.php?os=windows)
- [WordPress SQLite integration](https://wordpress.org/plugins/sqlite-database-integration/)
