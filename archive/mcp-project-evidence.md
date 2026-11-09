# MBANI independent MCP project — evidence for a prospective buyer

Prepared 4 November 2026. This describes Merveille's own project. It is not a customer testimonial, paid-client delivery, QuickBooks case study or income result.

## Demonstrable work

The Kaggle connector provides four public read-only tools:

- Search public datasets.
- Retrieve dataset metadata.
- List dataset files.
- Preview a bounded text or CSV sample.

Public MCP endpoint: https://kaggle-chatgpt-mcp.muhammadokouya.workers.dev/mcp

The project retains a local Python implementation and a separately hosted Cloudflare implementation. Current verification below covers the hosted public endpoint.

## Fresh check

The existing read-only verification script completed successfully at **20:42:51 SAST on 4 November 2026**. It checked:

1. MCP initialization.
2. Discovery of exactly four tools and their read-only annotations.
3. Rejection of an invalid dataset reference.
4. A live search containing the expected Iris dataset.
5. Live dataset metadata with the expected title.
6. A live file listing containing `Iris.csv`.
7. A live preview returning three rows and a `Species` column.

The machine-readable report is `live-mcp-proof.json`. It records protocol `2025-06-18`, four discovered tools and `PASS`.

## Limits of this evidence

This check does not verify the OAuth account endpoint, a signed-in ChatGPT session, QuickBooks compatibility, customer acceptance, sustained uptime or production load. It does not show previous paid work or prove that a prospective buyer will hire Merveille.

The test fetched public dataset information. It did not use private client data, modify a Kaggle account, submit competition entries or change the deployed service.

## Reproducing the result

The existing project's `cloud/scripts/verify.ts` sends MCP initialization, discovery and read-only tool calls to the public endpoint. In the project's existing dependency environment, the verification command is:

```powershell
node --import tsx scripts/verify.ts https://kaggle-chatgpt-mcp.muhammadokouya.workers.dev/mcp
```

An interested buyer can request a demonstration of these public operations. Source-code sharing and any access to private systems require a separately agreed scope.
