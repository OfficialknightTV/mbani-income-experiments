# The MCP handshake passed. Did the tool do its job?

*Technical writing sample by Merveille Mbani. Independent Kaggle MCP project, with Codex assistance disclosed.*

One check in my Kaggle MCP smoke test passes when the tool returns an error. I passed a malformed dataset reference to `get_dataset`. The server still returned HTTP 200 for the tool call, while the tool result reported `isError`. The connection worked, and the tool correctly rejected the input. A check that treats every 200 response as success would miss that distinction.

I wanted a smoke test that could tell me whether an assistant can go from a dataset name to a small, usable preview. That needs three layers of evidence.

## 1. Confirm what the client can discover

The verifier sends `initialize`, records the negotiated protocol version, and calls `tools/list`. It compares the returned names with the four expected tools and checks their `readOnlyHint` annotations. My November 10 run negotiated version `2025-06-18` and found four tools. An annotation is metadata for the client. The check establishes what the server advertises.

The verifier accepts either JSON or a server-sent event response. For an event stream it reads the event payloads and selects the one with the matching JSON-RPC request ID. The next checks inspect the tool result inside that response.

## 2. Follow a known dataset through the tools

I used the public `uciml/iris` dataset because its title, CSV filename, and `Species` column give me specific values to check. The search for `iris` has to include that dataset within the first 20 results. The next two calls check that metadata reports the title `Iris Species` and that the file listing includes `Iris.csv`. Finally, the verifier requests three rows and checks both the row count and the presence of the `Species` column.

There is a tradeoff in using live search here. If Kaggle changes the result order and the dataset moves out of the first 20, the search assertion can fail while lookup by known reference still works. The named assertions give me a starting point for telling those cases apart. A stable fixture would be a better choice for testing CSV parsing in isolation.

## 3. Keep the negative check next to the happy path

For the malformed reference, the assertion expects `isError` to be true. For the four valid calls, it expects the inverse and inspects the returned data. That gives an assistant two outcomes it can distinguish when deciding whether to use a result or correct an input.

The run passed seven checks against the deployed public endpoint on November 10, 2026. Its scope was one public dataset and the public, read-only tool surface. The useful release question for this check was simple. Can a client discover the tools, get to a known file, retrieve exactly the requested preview, and recognize a rejected input?

[Public Iris dataset on Kaggle](https://www.kaggle.com/datasets/uciml/iris)
