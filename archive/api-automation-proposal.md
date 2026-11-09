# Application draft — Automate Website with API

Not submitted. Draft fee: US$500 gross, subject to reviewing the exact workflow and agreeing acceptance criteria. This older lead has weak activity evidence and is a backup only.

[Buyer listing](https://www.upwork.com/freelance-jobs/apply/Automate-Website-with-API_~022107450255782019417/)

## Application text

Hi — I build Python automation and API integrations under MBANI. A relevant example is my independent Kaggle MCP connector: its local implementation is Python, and its hosted version provides live dataset search, metadata, file listing and bounded previews. A fresh public endpoint check passed all seven verification categories on 4 November. I can share the check report and explain the implementation; this is my own project, not a paid client case study.

For your workflow, I'd first map its inputs, API calls, authentication, intended result and failure cases. My proposed US$500 scope is one agreed workflow, with configuration, validation, bounded requests, useful error messages, tests and a handover guide. The exact scope and delivery date would be confirmed after reviewing the API documentation and examples.

One important design detail is avoiding duplicate actions: a timed-out POST may already have succeeded. I would use provider-supported idempotency or reconcile the remote result before retrying a mutation. Reads and safe retries would have bounded timeouts and backoff.

I use AI-assisted development and verify outputs against agreed examples. Which API and workflow should be automated, what is the expected run volume, and can we test against a sandbox or small approved sample?

## Before applying

The indexed listing described worldwide eligibility and a US$500 budget, but also showed the client last active around four weeks earlier. The direct page returned HTTP 403. Confirm that the job remains open and that applying is worth any Connects required before submitting. Do not buy Connects for this lead without a separate spending decision.

Attach the same evidence pair as the MCP proposal. Do not claim prior customer results, production guarantees or experience with an API that has not been inspected.
