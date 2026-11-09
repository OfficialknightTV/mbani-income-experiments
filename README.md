# MBANI paid-work experiments

This private working record preserves the paid-work goal, the offers sent, the sample checks, and the routes that failed or stalled. The target is US$500 in verified earnings. The original one-hour window has elapsed. Verified earnings from these experiments as of November 9, 2026 are **US$0**.

- [Experiment log](EXPERIMENTS.md) has outcomes, evidence limits, and next actions.
- [Current offers](NEXT.md) has the live Gumroad links and the WordPress lead.
- [Archived checkpoints](archive/continuation-2026-11-09.md) preserve the chronology. Older statuses are historical, and later entries supersede them.

## Reproduce the samples

Run these from the repository root with Python 3 or Node.js 24.

~~~sh
python archive/csv-cleanup-pilot/csv_cleanup_demo.py
python archive/freight-validation-pilot/freight_validation.py
python archive/publishing-metadata-pilot/jats_metadata_demo.py
python archive/order-reservation-pilot/reservation_demo.py
python archive/filings-webhook-pilot/webhook_replay_demo.py
node --test archive/n8n-reliability-sample/validate.test.mjs
~~~

The CSV, freight, XML, order and webhook samples use fictional data. The [Kaggle MCP report](archive/live-mcp-proof.json) covers a public, read-only endpoint. The n8n engine runner was prepared but never verified in n8n.

## Record keeping

Keep the result and its verification boundary together. An advertised price, prospect, draft, sent offer, or funded milestone is not verified earnings. Record actual payments only after they can be matched to a completed order or delivery. Before messaging buyers, accepting terms or spending money, obtain specific approval for the action. Keep credentials, banking details, private inbox identifiers, account backups, and client material outside this repository.
