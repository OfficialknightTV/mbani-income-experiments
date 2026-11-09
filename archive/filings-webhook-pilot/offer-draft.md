# FinancialFilings paid pilot enquiry

Draft for review. FinancialFilings invites open applications and describes a paid trial after a call. Its published backend role includes webhook and data-quality work. The US$50 regression check below is our proposed standalone scope.

- [Open application and published contact route](https://financialfilings.com/careers/open-application/)
- [Backend role](https://financialfilings.com/careers/backend-engineer/)
- [Webhook event and signing reference](https://financialfilings.com/developers/webhooks/)

**To** [email omitted]  
**Subject** $50 filing webhook regression check

Hi FinancialFilings team,

I saw that you're hiring for webhook and data-quality work. I built a small Python replay demo around your filing events. It passed six synthetic cases, including a retried delivery, two distinct events for one filing, and a payload altered after signing.

If a small paid pilot would help, I can turn this into a US$50 regression check for one received-to-processed flow using fixtures we agree on. I'd deliver runnable Python tests and a short report on which deliveries should be accepted, rejected or treated as duplicates. We can confirm inputs, scope and timing before starting.

Best,  
Merveille Okouya Mbani

## Evidence

Run python webhook_replay_demo.py. All six synthetic cases passed locally. This sample evaluates two event types with an in-memory set and a synthetic signing key. It does not connect to FinancialFilings, persist deliveries or serve as a production receiver. Gmail returned no existing messages to or from this domain on the duplicate check.
