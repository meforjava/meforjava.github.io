---
title: "How Brazilian Companies Can Use AI in Customer Service Without Raising Costs"
date: "2026-12-02"
excerpt: "AI can help support teams resolve more requests within an existing budget, but only if companies measure completed outcomes, limit unreliable automation, and account for the cost of escalation and oversight."
category: "engineering"
author: "Tech Chain Editorial"
draft: true
---

*The practical question is which support work AI can shorten without making customers repeat themselves, making costly errors, or weakening access to a person.*

A customer asks where an order stands. The answer may already be in a system, but an agent still has to find the record, check whether it is current, and explain it. Another customer disputes a charge. That case may require judgment, access to several records, and a clear path to correction. Calling both requests “support tickets” hides the difference that matters when a company considers AI: one may be safe to streamline, while the other can become more expensive if an automated answer is wrong.

For a Brazilian company trying to hold its service budget steady, the strongest case for AI is **less work per correctly resolved request**, not the largest possible share of conversations handled by a bot. That can mean helping an agent retrieve a policy or summarize a case before attempting customer-facing automation. The distinction matters because an unanswered or mishandled request does not disappear from the budget. It returns as a repeat contact, a longer escalation, a correction, or a complaint.

## Evidence for assistance, not a promise of savings

One useful piece of evidence for starting with agents comes from a study by Erik Brynjolfsson, Danielle Li, and Lindsey Raymond of an AI assistant introduced to 5,172 customer-support agents at a business-software company. The tool suggested responses during live chats; agents could use or ignore them. In the study's setting, access to the assistant increased issues resolved per hour by 15% on average. Gains were concentrated among less experienced and lower-performing agents, while the most skilled agents saw little productivity benefit and some decline in conversation quality. [1]

This is evidence that assistance *can* improve throughput, not that every support operation will cut spending by 15%. The study examined one firm's workflow, staffing, and software. It did not establish the price of a Brazilian deployment, the performance of a customer-facing bot, or the cost of meeting Brazilian service and privacy requirements. A team with different issue types or already effective knowledge tools could see a smaller gain. A vendor's demonstration with selected questions is weaker evidence still.

The economic test is therefore local. A company should compare the **fully loaded cost per correctly resolved demand** before and after a pilot: paid agent and supervisor time, platform and model charges, integration and maintenance, quality review, and the work created by mistakes or repeat contacts. It should also track the monthly total. If a tool makes each resolution cheaper but prompts customers to open many more conversations, spending may still rise. Faster agents alone do not lower payroll while paid hours stay fixed. To hold the current budget, new AI and oversight bills need an actual offset, such as less overtime, lower outsourced volume, or a retired tool. Freed capacity can also absorb growing demand without planned hiring, but that avoids a future increase rather than cutting today's spending. These are different outcomes, and a pilot should report them separately.

## Put the model where it has reliable context

An agent assistant is a bounded first deployment. It can search an approved knowledge base, present the relevant passage with its source and revision date, draft a reply, or summarize the history for a handoff. The agent remains responsible for checking whether the record actually answers the customer's question. This is especially useful where the current delay is finding and reconciling information, rather than deciding what the company is allowed to do.

Customer-facing automation deserves a narrower initial scope: explaining a published policy, collecting the details needed to route a request, or reporting a status returned by an authorized system. A model should not invent a refund date, infer a customer's account state from a similar case, or promise an exception that no system has approved. For an order-status answer, the application should obtain the order from an authenticated service and pass only the fields required for that response. The model can phrase the result; the service remains the source of truth. For a disputed charge, uncertainty or missing records should trigger a handoff with the conversation and evidence attached.

This design has a mundane but important dependency: the underlying documentation must be accurate. Retrieval can locate an obsolete policy as easily as a current one. The company needs an owner for each policy, an effective date, a way to withdraw superseded text, and a test that the assistant abstains when approved material is missing. NIST's generative-AI risk profile identifies confidently false output, privacy leakage, and prompt injection among the relevant failure modes. Supplying documents to a model can reduce unsupported answers, but it does not by itself make an answer correct or authorize access to another customer's data. [2]

Brazilian Portuguese also needs its own test set. A pilot should include the actual wording customers use across its channels, including abbreviated messages, ambiguous requests, and regional expressions. Reviewers should score whether the response solved the question, cited the right policy or record, and sent uncertain cases to the right team. A fluent answer is not evidence of a correct one. Accessibility and a usable non-AI route matter as much as fluency to customers who cannot or do not want to use a chat interface.

## The human route is part of the design

Brazil's [Decree No. 13,135 of 2026](https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13135.htm) makes the boundary unusually concrete. For the suppliers within its scope—certain federally regulated products and services and certain digital financial services supervised by the Central Bank—it permits automated procedures, including AI, for triage and resolution. It also requires an option for real-time human service under the decree's conditions. Its provisions cover continuity of a demand and prohibit making a consumer repeat a previously registered request except for a substantiated technical reason. [3]

That decree does not apply identically to every Brazilian business. Its detailed channel and staffing requirements should not be presented as a universal rule for all retailers or software providers. But its design implication is broader: forcing someone to restart a case after a bot fails transfers work to the customer and often back to the company. Even where the decree does not govern a particular operation, a handoff that preserves the request, relevant records, and what the bot already attempted is a sound engineering and service decision. Companies in covered sectors need to check the decree and sector rules against the exact channels they operate.

Privacy is another budget constraint, not a separate feature to add later. Brazil's LGPD requires purpose limitation, data minimization, transparency, and appropriate security measures for personal data. A company should determine which data a model provider receives, whether conversations are retained or used for training, who can retrieve a customer's records, and how long logs are kept. Authentication and authorization must sit outside the model's conversational judgment. The LGPD also gives people rights concerning their data and, in specified circumstances, review of decisions based solely on automated processing. The applicable legal basis and duties depend on the processing and should be assessed for the actual workflow. [4]

## Run the pilot against the whole service journey

A credible pilot starts with a few high-volume request types and a baseline drawn from the same channels and periods that the pilot will serve. Keep a comparable group on the existing workflow where feasible. Compare *resolved demands per paid hour* and *total cost per resolved demand*, then examine first-contact resolution, repeat contacts, escalation rate, correction rate, waiting time, and customer-reported outcomes. Sample conversations for factual errors and privacy failures, including cases the system marked “resolved.” Separate results by request type: a gain in simple status questions can conceal deterioration in billing disputes.

The team should set limits before launch: which requests the model may answer, what evidence it must have, when it must abstain, and how quickly a person can take over. A small business may find that better search and prepared replies inside its existing help desk outperform a new public bot after integration and supervision are counted. A larger operation with reliable account APIs and well-maintained policies may justify more automation. Neither outcome can be read from model pricing alone.

Using AI without increasing customer-service costs is possible only when the added software and review work is outweighed by *verified* reductions in the work required to resolve demand at an acceptable quality level. The route most likely to reveal that balance begins with agents and reliable information, then expands customer-facing automation only for cases whose outcomes can be checked. The unit of success is a resolved customer problem, not a conversation that ended in the bot.

*Editorial disclosure: OpenAI Codex assisted with source research, analysis, and drafting. Human editorial and technical review are pending.*

## References

1. Erik Brynjolfsson, Danielle Li, and Lindsey Raymond. ["Generative AI at Work"](https://academic.oup.com/qje/article/140/2/889/7990658). *The Quarterly Journal of Economics*, vol. 140, no. 2, 2025, pp. 889–942.
2. National Institute of Standards and Technology. [*Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile*](https://doi.org/10.6028/NIST.AI.600-1). NIST AI 600-1, July 2024.
3. Brazil. [Decree No. 13,135, October 9, 2026](https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13135.htm). Official text published October 13, 2026; arts. 1, 3–7, 12–13.
4. Brazil. [Law No. 13,709, August 14, 2018 (LGPD), consolidated text](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm). Arts. 6–7, 18, 20, and 46.
