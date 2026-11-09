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
