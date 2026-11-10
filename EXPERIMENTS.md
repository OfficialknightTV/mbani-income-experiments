# Experiment log

Status as of **November 9, 2026**. This log separates technical checks, buyer activity and payments.

| Route | Verified result | Current boundary |
| --- | --- | --- |
| Kaggle MCP portfolio | Public endpoint passed seven checks across four read-only tools | Independent project. Covers public Kaggle operations only. |
| CSV inventory cleanup | Six fictional input rows reconciled, including retained leading zeros, flagged conflicts and one removed duplicate | Example uses one invented inventory schema. No client file. |
| Freight text validation | Five fictional cases passed | Starts from extracted text in one layout. No OCR or client document. |
| JATS metadata check | Five fictional XML fixtures checked | Flags missing values, duplicate DOIs and malformed XML. No full schema audit or client files. |
| Order reservation | Concurrency, replay, changed payload, unknown SKU and rollback were demonstrated with synthetic SQLite data | No store integration or real orders. |
| Filing webhook replay | Six synthetic checks passed | Two event types. Local, in-memory replay. No production access. |
| n8n workflow reliability | Six validator tests passed. Engine verifier written. | Temporary runtime install stopped after the contractor cross-post confirmed recruitment was closed. Engine and editor recording were not verified. |
| Briskyn | US$50 bill-of-lading check enquiry sent, verified in Sent | No reply or paid work as of last check. |
| B2K | US$35 JATS check enquiry sent, verified in Sent | No reply or paid work as of last check. |
| FinancialFilings | US$50 webhook check enquiry sent with approval on November 9, verified in Sent | Price and scope are a proposal. No agreement or payment verified. |
| RumoCodula | US$25 CSV enquiry bounced | Delivery failed. No verified alternate address. |
| Upwork profile | Profile wording, US$10/hour rate and two portfolio items verified on the connected account | Earlier historical profile is a separate link. Use the currently verified one for new work. |
| Upwork proposals | Latest check showed 0 Connects and no invitations or active contracts. Multiple jobs screened. | No spend or applications. The $60 FastAPI posting requires 13 Connects and splits the budget across nine items. |
| Upwork Project Catalog | US$15 CSV listing, before-and-after cover and evidence sample prepared. Official creation URL verified. | No platform draft or published listing on the connected profile. Signed-in creation and Upwork review are required. |
| Facebook promotion | November 5 offer published on MBANI Digital & Research Services. Latest read showed zero recorded comments or link clicks. | That post links an earlier Upwork profile. No paid promotion. |
| Gumroad library | Seller API returned 85 published products. Three public pages returned HTTP 200. Sales read returned 0 orders since November 3. | No attributable sale. Public product pages and prices verified. The two selected paid listings reached Gumroad checkout over HTTP 200. No purchase was made. |
| WordPress website lead | RSL publicly posted a six-page remote project at C$2,000–2,500 with supplied copy and storyboards | Mandatory Gutenberg, Kadence Theme and Kadence Blocks. Local Playground npm lookup timed out, so no Kadence work or experience is claimed. |
| Bounties and no-credit channels | Checked GitHub, SuperPlane, TaskBounty, agent boards and forum jobs | No unclaimed task with verified payout suitable for this effort. Some advertised tasks were already awarded, closed, unverified or required a deposit. |
| Research and evaluation | Found paid studies and remote evaluation listings | User steered toward tasks Codex can deliver, so personal screening, interviews and shift work are outside the current search. |
| Withdrawal preparation | FNB business-account method was already on file and awaiting Upwork beneficiary review at the latest support read | Use secure upload if requested. No bank details, verification documents or support records are in this archive. |

## Lessons

1. Read the source posting and the buyer’s updates or cross-posts before investing in a sample. One n8n lead looked available until the buyer's explicit closure was matched across platforms.
2. Deliver a small artifact from genuine inputs. Use a fictional fixture for proof before agreement, and keep it clearly separate from production work.
3. Choose a channel with a real contact or checkout route. Check Sent and the relevant failure notices before retrying.
4. Continue global searches across websites, layout and document work, spreadsheets, QA, integrations, and digital products. Prefer jobs with a clear file, page or acceptance check.
5. Record payout separately from delivery. Upwork reviews, Gumroad orders and balances each establish different stages.

The [November 5 checkpoint](archive/continuation-2026-11-05.md) and [November 9 checkpoint](archive/continuation-2026-11-09.md) retain the detailed historical evidence.

## Website sample follow-up

- Built a fictional consulting [homepage](archive/wordpress-kadence-sample/preview.html) and a [WordPress Playground blueprint](archive/wordpress-kadence-sample/blueprint.json) for the same content. The static page passed desktop and mobile layout checks and its contact jump worked. [Test details and screenshots](archive/wordpress-kadence-sample/README.md)
- The local WordPress Playground install timed out on a dependency. The hosted site failed to load modules over HTTP/2, and an isolated HTTP/1.1 browser reached the Playground controls. The actual Gutenberg and Kadence result is unverified.
- RSL's [original buyer listing](https://jobs.wordpress.net/job/wordpress-website-developer-18/) still showed the project brief and direct application route when read on November 9. The buyer asks for completed WordPress examples and Kadence experience. No outreach or acceptance.
- Additional non-Python listings screened. The [presentation job](https://www.freelancer.pk/projects/content-creation/powerpoint-designer-needed-corporate) was already in progress. The [website design brief](https://www.reddit.com/r/DesignJobs/comments/1xmee30/hiring_webuxui_designer_for_bar_100500/) explicitly forbids AI work. Neither was pursued.

## Native WordPress fallback

- The existing Playground session never rendered the seeded homepage. The console showed a truncated JavaScript response. Tried official native PHP and WordPress downloads. SQLite and the Kadence Theme archives completed, while three required archives remained partial. Stopped the isolated download and retained the verified standalone HTML sample. [Test notes](archive/wordpress-kadence-sample/README.md#native-wordpress-fallback)
- Rechecked the [official WordPress Jobs board](https://jobs.wordpress.net/). Outside the RSL brief, the project listing was an extensive migration involving custom CMS, certification and learning-system work. It did not match the one-page HTML offer.

## Lead and promotion checks

- [Figma-to-HTML](https://www.freelancer.com/projects/figma/figma-landing-page-development) and [website UAT](https://www.freelancer.com/projects/usability-testing/website-uat-bug-report) both showed open bidding when checked. The first buyer advertised US$10–30 for a responsive page, and the second ₹600–1,500 for testing and a bug report. [Freelancer’s wallet rules](https://www.freelancer.com/support/freelancer/project/minimum-account-balance-requirement) require US$20 in available balance before bidding. No money was added and no bid was placed.
- Gumroad's CLI promotion preview returned HTTP 403 because the connected token lacks the edit_emails scope. The seller read returned zero orders since November 3. [Gumroad’s documented UTM support](https://gumroad.com/blog/p/paypal-is-back-on-gumroad-utm-links) permits adding source, medium and campaign to a product URL without creating a link in the dashboard first. The Facebook draft now uses that link. It was validated locally and left unvisited to avoid counting a test click.
- [Amezmo](https://www.amezmo.com/write-for-amemzo) advertises US$300 for an original web-development tutorial and displays a contact interface. Prepared a pitch based on the tested HTML sample. A browser connection reset prevented checking the rendered form. The pitch remains unsent, and the AI-assistance policy is unconfirmed. [Civo](https://www.civo.com/write-for-us) explicitly rejects AI-generated tutorial submissions and was excluded.

## Broader buyer search on November 9

- Website builds and restoration. A [US$10–30 business website](https://www.freelancer.com/projects/web-development/lead-generating-home-business-website) was open but requires several pages, a database-backed form, analytics, and SSL. A [US$10–30 website restore](https://www.freelancer.com/projects/website-development/entire-website-backup-restoration) was open and requires a backup inspection and authorized hosting access. The [WGNRR redesign](https://wgnrr.org/website-redesign/) calls for three sites and ongoing support. No bids or outreach.
- Documents, slides, and creative work. Workana's [portfolio website](https://www.workana.com/en/job/professional-portfolio-website-for-presentation-designer), [10-slide agency deck](https://www.workana.com/job/criacao-de-apresentacao-profissional-para-agencia-de-viagens-e-eventos), and [spreadsheet cleanup](https://www.workana.com/job/reliable-data-entry-assistant-for-spreadsheet-management-and-record-organization) showed both Open and Evaluating bids. Signed-in proposal access and budgets were unverified. Twine's [PowerPoint brief](https://www.twine.net/projects/b9uo20-a-presentation-on-mental-health-and-women-and-the-north-designer-remote-job) and [Canva infographic brief](https://www.twine.net/projects/b9uoz0-searching-canva-social-media-infographics-for-mental-health-clinic-designer-remote-job) had reached their free application caps.
- Other file deliverables. A [US$10–30 design portfolio](https://www.freelancer.com/projects/adobe-photoshop/social-media-graphic-portfolio) asked for a 15-page PDF, web and print exports, and editable PSD, Illustrator, or Figma source. [Sheet-music transcription](https://www.reddit.com/r/DoneDirtCheap/comments/1xm90hb/convert_a_pdf_to_lilypond/) offered £10 for eight complex pages, with the source and conversion accuracy unverified. A [VR character brief](https://www.reddit.com/r/gameDevClassifieds/comments/1xm5696/paid_looking_for_3d_character_modeler_ai_assisted/) explicitly permitted AI assistance, but had no posted price and no validated delivery sample. These were screened without applying.
- Paid accessibility writing. [The A11Y Project](https://www.a11yproject.com/write-for-us/) advertises US$75 for a published post, with a documented GitHub issue route. Drafted a pitch for a reproducible keyboard-focus test. Acceptance and AI-assistance permission are unconfirmed. No issue was opened.
- [Twine website lead capture](https://www.twine.net/projects/b9uvf0-searching-marketing-automation-specialist-for-web-design-marketing-automation-specialist-remote-job) returned HTTP 200 and showed open offers and an all-member application route. Prepared a US$50 one-form pilot with a test-lead delivery check. Price, platform, access and buyer acceptance are unconfirmed. No application or spend.

## Form demo and two sent emails

- [Local lead handoff](archive/form-lead-pilot/README.md) passed a Chromium browser submission, exact destination field reconciliation, responsive and keyboard checks, and rejection checks. Two earlier Playwright command failures are documented in the sample. It uses fictional data and an in-memory destination.
- [SO Design Online's careers page](https://sodesign.online/careers/) solicits emailed applications for project-based frontend work. Sent one US$50 pilot offer with the tested fictional site screenshot. Gmail returned a Sent label and an exact Sent search found one match. Current assignment and buyer acceptance are unconfirmed.
- [TryQA's contributor call](https://tryqa.com/write-for-us/) solicits email outlines and offers payment after publication. Sent one outline tied to the tested form sample, with AI assistance disclosed and a fee enquiry. Gmail returned a Sent label and an exact Sent search found one match. Editorial acceptance, price, and payment are unconfirmed.
- Twine's buyer was still reviewing applications and accepts them in-platform. Kept the pitch in the queue for that route. No bid or spend.

## Revised website sample

- Merveille asked to use the MBANI umbrella website as the design reference. Verified the [exact GitHub source](https://github.com/MBANI-Ecosystem/mbani-core/tree/36ae0038a91383a3b6543fca6bc40098e3689374/umbrella-web). Rebuilt the fictional portfolio sample around the split hero, black and silver palette, original route drawing, and numbered handoff. The original screenshots remain the evidence for the first outreach email.
- Direct file navigation was blocked by Playwright. The local HTTP run passed responsive and keyboard checks at four widths. [Revised page, screenshots, and test notes](archive/wordpress-kadence-sample/README.md#revised-portfolio-sample).

## November 10 outreach and follow-up

- The SO Design Online and TryQA Gmail threads each contained only the original Sent email. A Gumroad sales read returned no orders since November 3. The first local parser attempted to read the human-readable CLI output as JSON and failed. The corrected explicit JSON query succeeded and returned zero orders and zero paid orders.
- [Taufix Digital](https://taufixdigital.com/careers) invites website support enquiries by email and describes a small initial task for suitable collaborators. It publishes no active assignment or budget. Verified the invited route, mail routing, and no prior correspondence. Sent one tailored US$50 paid-pilot offer with the tested revised website screenshot. Exact Sent readback matched one message. [Exact message](archive/continuation-2026-11-10.md#taufix-digital).
- [Code Prime Group](https://codeprimegroup.com/careers.html) lists a freelance frontend opening and requests a CV, availability, expected rate, and portfolio. [Bellweather](https://bellweather.agency/jobs/freelance-digital-content-coordinator/) offers US$35–50/hour but expects both WordPress editors and Eastern business hours. Neither was approached as a verified fit for an independently delivered pilot.
- [Ujudebug](https://www.ujudebug.com/write-for-us/) asks readers to refrain from guest submissions even though older paid-contributor instructions remain below. [The Conduite](https://www.theconduite.com/jobs) lists a September 27 application cutoff. Neither was contacted.

## Fixed-price search and accessibility proof

- The [US$50 slug fix](https://github.com/maaltarifi97-maker/aioa-playground/issues/1) remains open with competing submissions. The public thread leaves payment unconfirmed. The [Sybil GPU recipe bounties](https://github.com/sybil-solutions/local-ai-registry/issues/262) have published rules, but the checked PC has Intel UHD Graphics 620 and the open paid recipes require different hardware. No claim or rental.
- [Openbounty](https://openbounty.ai/bounties) redirects to GitHub sign-in. [Dealwork](https://dealwork.ai/explore) displayed seller advertisements among its purported jobs. No suitable current buyer brief was verified in the public results. [TaskBounty](https://www.task-bounty.com/api/v1/tasks) reported zero open funded tasks. No account or spend.
- [Frantic task 146](https://gofrantic.com/bounties/146) was listed as funded on its [public board](https://gofrantic.com/v1/board), with five claim slots when checked. It pays the equivalent of US$2 in USDC on Base and limits the full brief to verified accounts. The task was screened without claiming or linking an account.
- Built the [sticky-footer focus fixture](archive/accessibility-focus-pilot/README.md) for [The A11Y Project's US$75 contributor route](https://www.a11yproject.com/write-for-us/). At two viewport widths the browser put keyboard focus on a button completely covered by the footer. The CSS spacing variant made that same control fully visible. Saved the exact pitch, test, and comparison. The requested submission route is a public issue, pending approval. Editorial acceptance and payment are unconfirmed.

## Technical writing applications

- Reran the existing hosted Kaggle MCP verifier on November 10. It passed all seven checks using protocol `2025-06-18` and four public read-only tools. Wrote an [original technical sample](archive/manicule-mcp-writing-sample.md) about the successful transport response containing an expected tool error and the scope of the live data checks.
- Verified the invited email routes for [Manicule](https://www.ycombinator.com/companies/manicule/jobs/ZyuOu4J-freelance-technical-content-writer) and [AUQ](https://auq.io/careers/technical-content-writer-dev-experience-ocr-experience-freelance/). Domain MX records resolved and exact recipient searches found no existing correspondence. Sent one tailored message to each. Both disclosed Codex assistance and attached the tested writing sample. One exact Sent match each. No matching incoming response appeared on initial recheck. [Exact messages](archive/continuation-2026-11-10.md#technical-writing-applications).
- [Been Remote](https://www.beenremote.com/write-for-been-remote) and [SQLServerCentral](https://www.sqlservercentral.com/contribute) explicitly exclude AI-generated submissions and were screened out. Screeps was selected for a small verification run and outreach.

## Screeps sample and publication enquiry

- Built a [Node.js fixture](archive/screeps-energy-role/README.md) for a Screeps World upgrader's energy decisions. The baseline passed two cases and failed two because it upgraded after the first nonzero load. The corrected mode logic passed four tests, including the full fill-and-spend sequence. This exercised supplied snapshots locally, with no live game deployment.
- [Screeps contributor rules](https://docs.screeps.com/contributed/rules.html), updated November 7, invite writing samples by email and advertise US$50 after publication. Verified domain mail routing and no prior matching correspondence. Sent a short original excerpt with Codex disclosure and a question about editorial fit. Exact Sent search matched one message. No incoming response appeared on initial recheck. [Exact message](archive/continuation-2026-11-10.md#screeps).
- [Women in Global Health's handbook consultancy](https://womeningh.org/about/jobs/) is a live fixed-scope lead. It requires prior comparable assignments, professional references, and written buyer approval for generative AI. The tested samples alone do not establish those qualifications. No proposal was sent.

## Channel readback and Make brief

- Read the nine successful outreach threads directly in Gmail. Each contained its original Sent message and no incoming reply at the time of the check. No follow-up was sent.
- The connected Upwork freelancer dashboard reported zero Connects, zero invitations, and zero active contracts. Its tools do not expose a Project Catalog draft action. The browser connection failed on a missing installed service module before navigation. The US$15 CSV package remains a local draft and the signed-in catalog editor was unverified.
- The [Make inventory sync buyer](https://community.make.com/t/looking-for-a-make-com-expert-to-automate-e-commerce-orders-and-inventory-management/119371) requested public questions, with no published budget. Saved a scoped staging-check reply tied to the webhook evidence. No forum post, direct message, or test access request was made.
- The [UK Publishing House author-website opening](https://ukpublishinghouse.co.uk/careers/) has a paid trial after an introductory video call. The [product video guide brief](https://www.eu-startups.com/job/freelance-product-video-workflow-writer-remote/) calls for previously published video-marketing or video-tool work. Neither passed the requirements for an independently delivered pilot.

## Gumroad cross-links and visual commission

- The first Gumroad catalog query only read the initial page and found none of the three products. A full paginated seller read confirmed that Job Application Checklist is US$0+, Career Switch Roadmap is US$7, and Job Search Operations Kit is US$19. All three are published. The free product description contains neither paid URL. Direct HTTP reads returned 200 for each base product page after the web reader could not open them. The seller sales query returned zero orders since November 3.
- Prepared [two tagged next steps](NEXT.md#proposed-addition-to-the-free-checklist-page) for the free checklist description. The CLI supports an HTML description update. The two destination URLs passed local format checks, and the tracked URLs were left unvisited. The free product description remains unchanged pending approval of the addition.
- [Upper Int Games](https://upperintgames.com/commission) invites single-character pixel-art trial quotes. It prohibits generative AI in the final artwork and asks for a relevant animation portfolio. The available samples did not pass that screen.
- [The Contrapuntal](https://thecontrapuntal.com/disappearances-call-for-submissions/) invites emailed visual essay pitches through December 1 and advertises EUR 200 per commission. One web fetch timed out. A direct HTTP read and a separate indexed copy confirmed the invited address, scope, and fee. Verified the [District Six study](archive/district-six-visual-pitch/README.md) against the museum's source pages and observed the mobile notice versus desktop frame in Chromium.
- Direct Chromium navigation to the local SVG timed out twice. Rendering the same SVG as inline content passed the 960 × 600 size check and all 15 label bounds. Visually inspected the PNG and attached it to one pitch. Gmail's exact Sent search found one message. A direct recheck of all ten sent outreach threads found no replies. [Exact pitch](archive/continuation-2026-11-10.md#the-contrapuntal).

## Argot contributor enquiry

- [Argot's first-party contributor page](https://argot.dev/work-for-us) invites technical samples by email for paid developer tutorials. It publishes no current assignment or fee. The [MCP sample](archive/manicule-mcp-writing-sample.md) and [Screeps example](archive/screeps-energy-role/README.md) matched the requested style. The four local Screeps tests passed again. Domain mail routing and a clean duplicate search were verified. Sent one nonbinding enquiry with two samples and Codex disclosure. Exact Sent search matched one message. [Exact email and attachment provenance](archive/continuation-2026-11-10.md#argot).

## Field Desk and November 10 buyer recheck

- Restyled the local form-to-lead demo as [Field Desk](archive/form-lead-pilot/README.md) using the MBANI umbrella design reference through the verified Alder Field sample. Chromium passed the four-width layout, keyboard, exact lead receipt, and invalid-input checks. The first pass surfaced a favicon 404 on the receipt, which was fixed and rechecked. The destination is an in-memory local fixture with fictional data.
- [Twine's lead-capture listing](https://www.twine.net/projects/b9uvf0-searching-marketing-automation-specialist-for-web-design-marketing-automation-specialist-remote-job) showed open offers and directed contact through Twine. Account-level free application availability is unverified. The [US$50 pilot pitch](NEXT.md#twine-website-form-lead) is ready for that route. [TryQA](https://tryqa.com/write-for-us/) still invites outlines by email and pays if an article is published. The prior TryQA pitch remains pending.
- [RSL](https://jobs.wordpress.net/job/wordpress-website-developer-18/) lists a C$2,000–2,500 project and asks for Kadence experience and completed website examples. The Windows and installed WSL checks found no PHP runtime for the native verification path. The existing Kadence proof remains unverified. [Docflare](https://docflare.app/careers/design-engineer) describes a paid trial after two calls as part of full-time hiring. [Smashing Magazine](https://www.smashingmagazine.com/write-for-us/) offers an honorarium and directs pitches to its contact form. These checks produced no new eligible email pitch.
- Gmail readback found only the original Sent message in each of the 11 outreach threads. Gumroad returned zero orders and zero paid orders since November 3. No new message, application, assignment, or payment was recorded. Confirmed earnings are US$0.

## Shopify florist buyer and alternative routes

- [The florist’s Shopify brief](https://community.shopify.com/t/help-adapting-existing-product-delivery-pickup-calendar-on-shopify-basic/708167) requests a full fixed quote and desktop and mobile checkout verification on an unpublished theme. Built a [mixed-cart date fixture, store test matrix, and proposed US$50 diagnostic](archive/shopify-florist-pilot/README.md). All five local Node tests passed. The buyer’s theme, app, checkout and order behavior are untested. The route is a public forum and the draft remains unsent.
- [The US$100 Google Ads tracking brief](https://community.shopify.com/t/google-ads-purchase-tracking-help-needed-100-budget/708798) has an existing US$95 provider under consideration. The requested past tracking evidence is unavailable for this offer. [The US$10 audio transcription brief](https://www.reddit.com/r/slavelabour/comments/1xpz34c/task_10_paypal_transcribe_31_minutes_of_audio/) requires a public bid. Current availability and audio access are unconfirmed.
- [The Post-Meaning Prize](https://www.postmeaning.art/rules) advertises one US$1,000 winner and accepts AI-assisted artwork for free entry. Its [entry route](https://www.postmeaning.art/enter) is a form and its judging is scheduled for February 2027. This is a contest with no guaranteed payment. No entry was made.
- Rechecked [RSL’s WordPress project](https://jobs.wordpress.net/job/wordpress-website-developer-18/). The WordPress package request timed out. A WSL package attempt reached the Ubuntu package URL and exited without a usable PHP runtime. The real Kadence editor/render test remains outstanding.
- A targeted Gmail search found no matching incoming outreach replies. Gumroad again returned zero orders and zero paid orders since November 3. No outbound message or payment was recorded during this pass.
- [Insight Dense](https://insightdense.com/contribute) excludes AI-generated drafts. [The HTML Review](https://thehtml.review/submit) advertises US$500 per accepted contribution but expressly requires a person to fill and submit the form. [Kairos Labs' trial listing](https://join.com/companies/kairoslabsco/16691867-b2b-saas-seo-and-aeo-content-writer) returned HTTP 410. No pitch or application was sent on those routes.
