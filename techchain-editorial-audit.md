# TechChain editorial audit

Audit date: 17 December 2026. Scope: the 40 filenames in `post-names.txt` only. This is a content audit; article files and metadata were not changed.

## Executive Summary

| Measure | Articles |
| --- | ---: |
| Listed / successfully evaluated | 40 / 40 |
| Missing or unreadable | 0 |
| Approved, no change required | 21 |
| Minor editing recommended | 16 |
| Substantial editing recommended | 2 |
| Factual review required | 4 |
| Critical editorial review | 1 |

The last four rows overlap: the quantum and Rust articles need minor editing and factual review of publication chronology; the deprecation draft needs substantial editing, factual review of its claimed original date, and critical editorial review. The encrypted handoff article needs factual review of an absent source. No verified material technical error was found, so the P0 queue is empty.

Most articles meet the publication's standard. Strong pieces establish a concrete question, explain mechanisms and costs, distinguish examples from real incidents, and bound what their sources prove. The archive does not warrant a general rewrite. Two articles need broader attention: the microservices article devotes most of its space to material already covered by the distributed-diagnosis articles, and the deprecation draft contradicts its own publication metadata. A smaller group needs citation or chronology review, removal of stray drafting text, or sharper headlines.

**Standards and limits.** `techchain-blog-revisado.md`, requested as the authoritative standard, was not present in the repository (including a recursive filename search and tracked-file search). This audit therefore applies the supplied editorial criteria and repository `AGENTS.md`; it cannot claim to have applied the unavailable document. I read the complete listed files and their frontmatter, and checked `app/services/posts.js` and `app/services/publicationVisibility.cjs` to understand slug and publication behavior. Source suitability was assessed from the article text and reference lists; this was not a systematic external fact-check or link-availability audit. The official Brazilian decree and two Rust source publication dates were checked directly. Claims elsewhere marked for verification are not declared false.

The 2027–2028 articles and the 22 December 2026 profile have future frontmatter dates relative to this audit. The site's visibility function excludes future dates and `draft: true`; a future date by itself is not an editorial defect. No draft-status changes are recommended here.

## Editorial Quality Overview

- **English and focus:** Prose is generally natural and restrained. The weakest repeated pattern is the abstract profile headline (“Engineering Excellence in Practice,” “The Architect Behind the Solution”) above a much more specific body. This obscures the actual engineering contribution without making the articles unreadable.
- **Technical depth and reader value:** The strongest technical pieces explain how an operation fails: cache invalidation races, retry amplification, SQLite write contention, PostgreSQL queue leases, and Dropbox's independent storage verification. Profiles often connect a design choice to a concrete trade-off rather than presenting a résumé.
- **Evidence:** Many articles rely on primary papers, standards, official documentation, incident accounts, or original project artifacts and carefully limit the inference. The encrypted handoff article repeatedly invokes `[5]`, but has no reference 5; this weakens traceability for its central design account. The Rust article uses sources published after its stated publication date without an update marker.
- **Structure:** Most openings make a clear promise and conclusions answer it. The microservices piece spends its middle sections on tracing, sampling, and telemetry costs already explored in two earlier listed articles; its architectural question receives comparatively little space. One cloud history piece contains a broken drafting fragment. The quantum article and one draft make original-date claims that conflict with frontmatter.
- **Cross-article relationship:** The two distributed-diagnosis articles are distinct: one treats causal diagnosis broadly, the other the queue handoff. The 2025 microservices article overlaps heavily with the broad diagnosis article. The two blockchain articles also share cases, but one compares enterprise utility across domains while the other investigates TradeLens and Walmart's supply-chain records; their questions remain distinct.

## Article Assessment Matrix

Statuses below show the primary editorial status; `+ factual` means factual review also applies. P3 headline suggestions are optional but remain in the queue because they identify a specific loss of focus, not a demand for uniform style.

| Article | Subject Type | Editorial Status | Priority | Main Finding |
| --- | --- | --- | --- | --- |
| `2021-01-19-quantum-computings-promise-depends-on-the-problem.md` | Research analysis | Minor editing + factual | P2 | Excellent technical analysis; original-date note conflicts with frontmatter. |
| `2021-03-16-guillermo-rauch-and-the-browser-problem-behind-socket-io.md` | Engineering profile | Approved | No Action | Transport fallback and delivery limits are well separated. |
| `2021-05-23-when-caching-turns-into-a-consistency-outage.md` | Reliability analysis | Approved | No Action | Strong cache-race example and consistency contracts. |
| `2021-09-15-fabio-akita-codeminer42.md` | Professional profile | Minor editing | P3 | Generic title hides a specific account of developer opportunity. |
| `2022-05-26-how-cloud-computing-reshaped-global-it-infrastructure-2006-2019.md` | Technology history | Minor editing | P2 | Orphaned drafting fragment appears before references. |
| `2022-07-13-when-retries-make-an-outage-worse.md` | Reliability analysis | Approved | No Action | Bounds examples and explains side effects and deadlines. |
| `2022-09-21-yahoo-wannacry-notpetya-cybersecurity-lessons.md` | Security history | Approved | No Action | Separates three incidents and carefully qualifies attribution. |
| `2022-11-14-zero_trust.md` | Security case study | Approved | No Action | Clear authentication/authorization boundary and scope. |
| `2023-01-15-zeno-rocha-developer-tools.md` | Professional profile | Minor editing | P3 | Generic title underplays the theme of interface and operational duty. |
| `2023-03-19-the-ai-framework-boom-exposes-the-foundations-of-mlops.md` | MLOps analysis | Minor editing | P2 | Malformed disclosure text follows references. |
| `2023-07-20-public-cloud-vs-internal-infrastructure-cost-comparison.md` | Cost analysis | Approved | No Action | Matched service levels make the comparison useful. |
| `2023-09-25-nodejs-c10k-ryan-dahl-2009.md` | Engineering history | Approved | No Action | C10k is accurately framed as concurrency, not throughput. |
| `2023-11-06-why-distributed-systems-remain-hard-to-diagnose.md` | Reliability analysis | Approved | No Action | Strong account of what spans can and cannot establish. |
| `2024-03-16-open-source-struggles.md` | Supply-chain analysis | Approved | No Action | xz case anchors release-artifact and maintenance duties. |
| `2024-05-13-the-engineers-who-make-data-protection-real.md` | Privacy engineering | Minor editing | P2 | Late Tiago Souza mention lacks a developed connection. |
| `2024-07-25-the-missing-evidence-in-distributed-system-incidents.md` | Queue diagnosis | Approved | No Action | Distinct measurement problem at async handoffs. |
| `2024-09-09-how-dropbox-built-magic-pocket-to-move-file-storage-off-aws.md` | Infrastructure case study | Approved | No Action | Migration verification and financial limits are explicit. |
| `2024-11-20-where-enterprise-blockchain-found-utility.md` | Industry analysis | Approved | No Action | Cross-domain pilots test utility without overstating adoption. |
| `2025-01-21-cloud_repatriation_when_moving_a_workload_back_makes_sense.md` | Cloud economics | Approved | No Action | 37signals figures are qualified and tied to operating capacity. |
| `2025-03-17-sebastian-ramirez-and-the-rise-of-fastapi.md` | Engineering profile | Minor editing | P3 | Formulaic title undersells the API-contract argument. |
| `2025-05-06-how-rusts-ownership-model-emerged-before-1-0.md` | Language history | Minor editing + factual | P2 | May/June 2025 sources postdate 6 May frontmatter. |
| `2025-07-20-privacy-first-tech-after-data-scandals.md` | Privacy analysis | Approved | No Action | Separates FTC, GDPR, and ePrivacy evidence. |
| `2025-09-26-when-encrypted-data-must-survive-the-handoff.md` | Security case study | Factual review | P1 | Central citations to `[5]` cannot be followed. |
| `2025-11-05-microservices_when_the_complexity_isnt_worth_it.md` | Architecture analysis | Substantial editing | P1 | Body is largely a second distributed-diagnosis article. |
| `2026-01-15-tradelens-walmart-blockchain-supply-chain-paper-trails.md` | Supply-chain case study | Approved | No Action | Different focus from the enterprise-blockchain survey. |
| `2026-03-25-how-roberto-ierusalimschy-designed-lua-to-embed-anywhere.md` | Language profile | Approved | No Action | Embedding design and host obligations are concrete. |
| `2026-07-05-sqlite-in-production-when-a-single-node-database-beats-a-distributed-setup.md` | Database analysis | Minor editing | P3 | Terminal period in title is unnecessary; body is strong. |
| `2026-09-26-using-postgresql-for-queues-and-vector-search-where-consolidation-breaks-down.md` | Database analysis | Approved | No Action | Queue and search interference are measured as one capacity question. |
| `2026-11-25-how-brazilian-companies-can-use-ai-in-customer-service-without-raising-costs.md` | Service economics | Approved | No Action | Savings claim is conditional and legal scope is qualified. |
| `2026-12-22-tiago-souza-and-the-creation-of-canis.md` | Engineering profile (draft) | Approved | No Action | Test limits and shared-trust boundary are candid. |
| `2027-01-26-how-jose-valim-created-elixir.md` | Language profile | Approved | No Action | Rewrite and BEAM trade-offs form a coherent history. |
| `2027-03-05-evan-you-vue-vite.md` | Engineering profile | Minor editing | P3 | Broad title conceals the feedback-loop design question. |
| `2027-05-07-daniel-stenberg-and-curl.md` | Engineering profile | Minor editing | P3 | Generic title and `cURL` styling weaken specificity. |
| `2027-07-13-the-hidden-costs-of-observability.md` | Cost analysis | Approved | No Action | Meter boundaries and illustrative arithmetic are clear. |
| `2027-09-10-leandro-ferreira-filament.md` | Community profile | Minor editing | P3 | Abstract title obscures specific support and plugin work. |
| `2027-11-08-deprecation-services-challenges-and-strategies.md` | Migration analysis (draft) | Critical review + substantial + factual | P1 | Editor's note claims 2021 origin while frontmatter says 2027. |
| `2028-01-25-jefferson-goncalves-filakit.md` | Engineering profile | Minor editing | P3 | Generic title hides the reusable-package boundary. |
| `2028-03-20-how-andrey-nering-created-task.md` | Engineering profile | Minor editing | P3 | Abstract lead phrase adds little to the concrete Task story. |
| `2028-07-19-ai-code-assistants-change-code-review.md` | Code-review analysis (draft) | Minor editing | P2 | Disclosure label is malformed; draft review warning remains relevant. |
| `2028-09-16-the-story-behind-poku.md` | Engineering profile | Minor editing | P3 | Generic title masks the cross-runtime testing question. |

## Individual Article Reviews

Scores use the requested 1–5 scale in this order: **focus / naturalness / technical depth / evidence / structure / reader value**. They judge the current text, not age or format. An approved assessment does not certify every external fact or live link.

### Article: 2021-01-19-quantum-computings-promise-depends-on-the-problem.md

**Title:** Quantum Computing's Promise Depends on the Problem. **Subject Type:** Research analysis. **Editorial Status:** Minor editing recommended + factual review required. **Priority:** P2. **Scores:** 5 / 4 / 4 / 3 / 5 / 5.

**Editorial Strengths:** The 2019 circuit-sampling opening distinguishes a laboratory result from application advantage. The chemistry, optimization, error-correction, and security sections ask different evidentiary questions and cite relevant papers or NIST material. **Problems Identified:** The editor's note says the “original 2020 publication” date is “retained,” but frontmatter and the current filename say 19 January 2021. Git history shows a 2020-prefixed predecessor and later renames, so the 2020 origin is plausible while the retention claim is inconsistent with this file. **Recommended Changes:** Check the original publication record and correct the note or metadata only through an authorized decision; preserve the technical body. **Factual Verification:** Determine the actual publication date and former URL/redirect status; the cited scientific results were not independently reproduced. **Final Recommendation:** Resolve the note's chronology, then leave the analysis intact.

### Article: 2021-03-16-guillermo-rauch-and-the-browser-problem-behind-socket-io.md

**Title:** Guillermo Rauch and the Browser Problem Behind Socket.IO. **Subject Type:** Engineering profile. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 4 / 5 / 5 / 5.

**Editorial Strengths:** The November 2010 release supplies a precise opening, and the 2014 polling-first redesign gives the profile a technical arc. The “What a connection can promise” section correctly separates reconnection from replay of missed events and cites Socket.IO's delivery documentation. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2021-05-23-when-caching-turns-into-a-consistency-outage.md

**Title:** When Caching Turns Into a Consistency Outage. **Subject Type:** Reliability analysis. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** The hypothetical 42-to-43 interleaving makes the invalidation race testable, while the Meta outage is attributed to a named paper without invented dates or impact figures. Read-your-writes, bounded staleness, failure behavior, and database load are treated as separate contracts. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2021-09-15-fabio-akita-codeminer42.md

**Title:** The Human Side of Technological Innovation: The Journey of Fabio Akita. **Subject Type:** Professional profile. **Editorial Status:** Minor editing recommended. **Priority:** P3. **Scores:** 5 / 4 / 3 / 5 / 5 / 4.

**Editorial Strengths:** The conference-language opening makes access to a software career tangible. The Rails hosting, conference, consultancy, and trainee sections show distinct ways Akita helped developers practice and work. **Problems Identified:** “The Human Side of Technological Innovation” is broad enough to describe many profiles and does not signal the article's particular Rails-to-Codeminer42 story; the stronger excerpt already does. **Recommended Changes:** Consider a specific headline around that path, preserving the filename and publication identity. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** A headline-only refinement is optional; leave the body intact.

### Article: 2022-05-26-how-cloud-computing-reshaped-global-it-infrastructure-2006-2019.md

**Title:** How Cloud Computing Reshaped Global IT Infrastructure, 2006–2019. **Subject Type:** Technology history. **Editorial Status:** Minor editing recommended. **Priority:** P2. **Scores:** 5 / 3 / 4 / 5 / 3 / 4.

**Editorial Strengths:** The 2017 S3 incident gives a concrete lens for a 2006–2019 history; the article distinguishes on-demand APIs, managed services, regions, and uneven adoption using provider, NIST, Eurostat, and IEA sources. **Problems Identified:** Immediately before references, the body reads “*, and drafting. This draft requires human editorial and technical review before publication.*” It is a broken sentence and an apparent production remnant, interrupting the conclusion and casting doubt on editorial readiness. **Recommended Changes:** Investigate the fragment's provenance, then remove or properly restore any intended disclosure without changing the historical argument. **Factual Verification:** No specific historical claim was disproved. **Final Recommendation:** Targeted cleanup only.

### Article: 2022-07-13-when-retries-make-an-outage-worse.md

**Title:** When Retries Make an Outage Worse. **Subject Type:** Reliability analysis. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** The text labels its checkout incident and numerical example as hypothetical, derives the six-call upper bound, and explains why timeout does not prove that payment failed. Deadlines, idempotency, budgets, and failure tests form a practical progression. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2022-09-21-yahoo-wannacry-notpetya-cybersecurity-lessons.md

**Title:** What Yahoo, WannaCry, and NotPetya Changed About Cybersecurity. **Subject Type:** Security history. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 4 / 5 / 5 / 5.

**Editorial Strengths:** Each case answers a different operational question. The Yahoo section distinguishes 2013 and 2014 breaches; the NotPetya section distinguishes malware mechanics from government attribution; the conclusion limits what three cases can establish. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2022-11-14-zero_trust.md

**Title:** Zero Trust Begins Where Authentication Ends. **Subject Type:** Security case study. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 4 / 4 / 4 / 5 / 5.

**Editorial Strengths:** NIST's policy roles are explained through a concrete CANIS decrypt operation. The article explicitly dates the CANIS case to its 2026 update and treats shared-trust access as a documented design boundary rather than a discovered bypass. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** The live project documentation was not independently rechecked for later changes. **Final Recommendation:** Keep unchanged.

### Article: 2023-01-15-zeno-rocha-developer-tools.md

**Title:** Engineering Excellence in Practice: The Technology Journey of Zeno Rocha. **Subject Type:** Professional profile. **Editorial Status:** Minor editing recommended. **Priority:** P3. **Scores:** 5 / 4 / 4 / 5 / 5 / 4.

**Editorial Strengths:** The Dracula-to-React Email-to-Resend arc distinguishes tools a developer can carry from a delivery service that must be operated. The Resend postmortem supplies an independent test of that distinction. **Problems Identified:** “Engineering Excellence in Practice” and “Technology Journey” are generic compared with the precise excerpt and body; they conceal the article's useful interface-versus-service question. **Recommended Changes:** Consider a specific headline naming the two kinds of developer tool, preserving the URL. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Headline-only refinement; keep the reporting.

### Article: 2023-03-19-the-ai-framework-boom-exposes-the-foundations-of-mlops.md

**Title:** The AI Framework Boom Exposes the Foundations of MLOps. **Subject Type:** MLOps analysis. **Editorial Status:** Minor editing recommended. **Priority:** P2. **Scores:** 5 / 4 / 4 / 5 / 4 / 5.

**Editorial Strengths:** It distinguishes training frameworks from the data, evaluation, serving, and rollback system, and labels the fraud case as illustrative. Research claims are scoped to their samples. **Problems Identified:** After the references, the disclosure appears as “*: AI assistance was used to research and draft this article.*” The stray `*:` is malformed Markdown and makes the disclosure look unfinished. **Recommended Changes:** Repair the disclosure formatting and confirm its intended wording without touching the technical analysis. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Targeted formatting edit.

### Article: 2023-07-20-public-cloud-vs-internal-infrastructure-cost-comparison.md

**Title:** Public Cloud vs. Internal Infrastructure: What Does the Workload Cost? **Subject Type:** Cost analysis. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 4 / 4 / 5 / 5.

**Editorial Strengths:** A cloud invoice and server quote are shown to cover different boundaries; utilization, shared costs, staffing, and recovery targets are included before any comparison. The hypothetical order service and scenario analysis add practical value without invented prices. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** Cloud pricing links are illustrative rather than quoted rates; no specific disputed claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2023-09-25-nodejs-c10k-ryan-dahl-2009.md

**Title:** Node.js and C10k: Ryan Dahl's 2009 Bet on Nonblocking I/O. **Subject Type:** Engineering history. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** It distinguishes concurrent connections from request rate and the original `libev`/`libeio` design from later `libuv`. The section “What C10k still required of the application” addresses backpressure, callbacks, and worker-pool limits. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2023-11-06-why-distributed-systems-remain-hard-to-diagnose.md

**Title:** Why Distributed Systems Remain Hard to Diagnose. **Subject Type:** Reliability analysis. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** The checkout example separates observed long client spans from hypotheses about pool wait, provider work, and retries. Sampling and export loss are explained as limits of the record, and the final section ties measurement to decisions. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2024-03-16-open-source-struggles.md

**Title:** Open Source Maintenance Is an Engineering Responsibility. **Subject Type:** Supply-chain analysis. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 4 / 4 / 5 / 5.

**Editorial Strengths:** The xz case makes the source/archive/binary distinction concrete. The piece explains why pinning, popularity, and a Scorecard result are signals rather than proof, then assigns ongoing update and replacement work. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2024-05-13-the-engineers-who-make-data-protection-real.md

**Title:** The Engineers Who Make a Data-Protection Law Real. **Subject Type:** Privacy engineering. **Editorial Status:** Minor editing recommended. **Priority:** P2. **Scores:** 4 / 4 / 4 / 4 / 4 / 4.

**Editorial Strengths:** The corrected-address export example turns privacy rights into an observable data-flow problem. The text distinguishes legal decisions from implementable tests and compares GDPR only where labeled. **Problems Identified:** The section “Turn one sound design into a repeatable check” suddenly says “For a security-minded engineer such as Tiago Souza” although the article has not introduced Souza or connected his work to the preceding LGPD example. The name creates an unearned profile turn and weakens the transition. **Recommended Changes:** Ground the example in sourced work if intended, or return the paragraph to engineers generally. **Factual Verification:** Verify any added biographical link before retaining it. **Final Recommendation:** One local transition edit; preserve the privacy analysis.

### Article: 2024-07-25-the-missing-evidence-in-distributed-system-incidents.md

**Title:** The Missing Evidence in Distributed-System Incidents. **Subject Type:** Queue diagnosis. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** The job handoff is explicitly hypothetical and its missing interval is identified at broker, consumer, and local scheduling boundaries. RabbitMQ, Kafka, and SQS metrics are described according to what they actually measure. This is a distinct, narrower question than the 2023 diagnosis overview. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2024-09-09-how-dropbox-built-magic-pocket-to-move-file-storage-off-aws.md

**Title:** How Dropbox Built Magic Pocket to Move File Storage Off AWS. **Subject Type:** Infrastructure case study. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** It connects immutable blocks, index design, repair, migration milestones, and independent verification. The financial section carefully describes reported cost changes without attributing all of them to Magic Pocket or implying a complete AWS exit. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** Company-reported figures remain attributed rather than independently audited. **Final Recommendation:** Keep unchanged.

### Article: 2024-11-20-where-enterprise-blockchain-found-utility.md

**Title:** Where Enterprise Blockchain Found Utility—and Where Pilots Stalled. **Subject Type:** Industry analysis. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 4 / 5 / 5 / 5.

**Editorial Strengths:** Walmart, TradeLens, education credentials, and financial pilots serve different coordination questions. The article separates a shared ledger from input truth, issuer authority, legal rights, and economic participation. **Problems Identified:** None material; overlap with the 2026 supply-chain case is topical rather than duplicative. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2025-01-21-cloud_repatriation_when_moving_a_workload_back_makes_sense.md

**Title:** Cloud repatriation: when moving a workload back makes sense. **Subject Type:** Cloud economics. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 4 / 4 / 5 / 5.

**Editorial Strengths:** The 37signals example identifies the existing racks and operations team that limit generalization. The article tests cost, dependency placement, portability, controls, and cutover rather than treating a server price as an answer. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** The company-reported figures are clearly attributed; no specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2025-03-17-sebastian-ramirez-and-the-rise-of-fastapi.md

**Title:** From Concept to Creation: Sebastián Ramírez and the Rise of FastAPI. **Subject Type:** Engineering profile. **Editorial Status:** Minor editing recommended. **Priority:** P3. **Scores:** 5 / 4 / 5 / 5 / 5 / 5.

**Editorial Strengths:** The Pydantic 1-to-2 `Optional[str]` example shows how implementation declarations can change a public API contract. The account also treats survey uptake cautiously. **Problems Identified:** “From Concept to Creation” adds no information and delays the more precise FastAPI contract story already in the excerpt. **Recommended Changes:** Consider a headline that names the declaration/validation/documentation choice, preserving the slug. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Headline-only refinement; keep the body.

### Article: 2025-05-06-how-rusts-ownership-model-emerged-before-1-0.md

**Title:** How Rust's Ownership Model Emerged Before 1.0. **Subject Type:** Language history. **Editorial Status:** Minor editing recommended + factual review required. **Priority:** P2. **Scores:** 5 / 5 / 5 / 3 / 5 / 5.

**Editorial Strengths:** It rejects the elevator anecdote as a complete explanation and traces the move from managed pointers to ownership with concrete compiler and language mechanisms. **Problems Identified:** The frontmatter date is 6 May 2025, but reference 1 is dated 15 May 2025 and reference 5 is dated 16 June 2025. Those dates were confirmed on the linked [Rust Foundation article](https://rustfoundation.org/media/10-years-of-stable-rust-an-infrastructure-story/) and [GitHub Gist](https://gist.github.com/graydon/d86b6cbe55e45218fc58cd8aee03c31d). The current text could not have cited those sources on its stated publication date; absent an update record, the sourcing chronology is opaque. **Recommended Changes:** Check the article's revision history and add an accurate update disclosure if supported; do not silently change the original date. **Factual Verification:** Verify when the later sources entered the article. **Final Recommendation:** Keep the substantive history; resolve chronology transparently.

### Article: 2025-07-20-privacy-first-tech-after-data-scandals.md

**Title:** Privacy First After the Data Scandals: What Actually Changed in Software. **Subject Type:** Privacy analysis. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 4 / 5 / 5 / 5.

**Editorial Strengths:** It separates the US FTC cases from GDPR chronology, and the CNIL cookie evidence from GDPR penalties. Product implications follow from described data flows; the measured French cookie change is not inflated into universal compliance. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2025-09-26-when-encrypted-data-must-survive-the-handoff.md

**Title:** Tiago Souza and the Encrypted File Handoff. **Subject Type:** Security case study. **Editorial Status:** Factual review required. **Priority:** P1. **Scores:** 5 / 4 / 4 / 2 / 4 / 4.

**Editorial Strengths:** The delayed recipient gives the encryption workflow a real engineering question, and the shared-trust boundary is stated rather than hidden. **Problems Identified:** The reference list goes from 4 to 6, while the lead and key-service mechanism paragraphs cite `[5]` repeatedly. The absent source is central to claims about `get`, wrapped file keys, and what CANIS holds, so readers cannot follow the evidence chain. This is the reason for the evidence score of 2; the claims themselves are not proven false. **Recommended Changes:** Recover and verify the intended source or map each `[5]` claim to an existing suitable source; then repair numbering and citations. **Factual Verification:** Recheck the key-flow claims against the recovered project artifact. **Final Recommendation:** Fix source traceability before treating the article as fully substantiated.

### Article: 2025-11-05-microservices_when_the_complexity_isnt_worth_it.md

**Title:** Microservices: When the Complexity Isn't Worth It. **Subject Type:** Architecture analysis. **Editorial Status:** Substantial editing recommended. **Priority:** P1. **Scores:** 2 / 4 / 4 / 4 / 3 / 3.

**Editorial Strengths:** The hypothetical checkout is labeled clearly, and the local-versus-provider wait example is technically useful. **Problems Identified:** The title promises a decision about when microservices are worth their operational cost, but most sections—“What a trace can establish,” “A hypothetical incident,” and “Standardizing collection does not close every gap”—explain tracing, sampling, and telemetry. The architecture decision appears mainly near the end. That reproduces the central investigative territory of the listed 2023 diagnosis article and partly the 2024 missing-evidence article. The focus score of 2 reflects this title/body imbalance, not poor technical accuracy. **Recommended Changes:** Preserve the useful observability example but shorten it; develop the decision around deployment independence, ownership, transactions, failure boundaries, and measured operating cost. Cross-link the diagnosis pieces for detail. **Factual Verification:** No specific unsupported technical claim identified. **Final Recommendation:** Revise substantially within the article's microservices subject; do not merge or delete publications.

### Article: 2026-01-15-tradelens-walmart-blockchain-supply-chain-paper-trails.md

**Title:** TradeLens and Walmart Tested Blockchain Against the Supply Chain Paper Trail. **Subject Type:** Supply-chain case study. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 4 / 5 / 5 / 5.

**Editorial Strengths:** The two cases are compared through identifiers, physical handoffs, permissions, and participation. The seven-days-to-2.2-seconds result is clearly described as a company-reported traceback exercise, not a measure of recall speed or food safety. **Problems Identified:** None material; the narrower supply-chain question distinguishes it from the 2024 enterprise overview. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2026-03-25-how-roberto-ierusalimschy-designed-lua-to-embed-anywhere.md

**Title:** How Roberto Ierusalimschy Designed Lua to Embed Anywhere. **Subject Type:** Language profile. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** The Petrobras tools lead to a concrete design question. Tables, the C API stack, protected calls, portability, and sandbox limitations all serve the original embedding problem; the article also credits all three creators. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2026-07-05-sqlite-in-production-when-a-single-node-database-beats-a-distributed-setup.md

**Title:** SQLite in production: when a single-node database beats a distributed setup. **Subject Type:** Database analysis. **Editorial Status:** Minor editing recommended. **Priority:** P3. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** It distinguishes a networked database from a distributed deployment, then tests SQLite through writer wait, WAL checkpointing, durability settings, restore, and host-loss obligations. **Problems Identified:** The terminal period in the frontmatter title reads like sentence punctuation rather than a headline and will appear in the rendered title. **Recommended Changes:** Remove only that punctuation if editorially desired; preserve source filename and metadata identity. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Optional title punctuation cleanup; body needs no revision.

### Article: 2026-09-26-using-postgresql-for-queues-and-vector-search-where-consolidation-breaks-down.md

**Title:** Using PostgreSQL for Queues and Vector Search: Where Consolidation Breaks Down. **Subject Type:** Database analysis. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** The hypothetical document service unites jobs and embeddings under one transaction/capacity question. `SKIP LOCKED`, lease expiry, WAL/vacuum pressure, filtered vector recall, and split-system correctness are explained with appropriate limits. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2026-11-25-how-brazilian-companies-can-use-ai-in-customer-service-without-raising-costs.md

**Title:** How Brazilian Companies Can Use AI in Customer Service Without Raising Costs. **Subject Type:** Service economics. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 4 / 5 / 5 / 5.

**Editorial Strengths:** It measures correctly resolved demand rather than bot closure, distinguishes lower unit cost from lower monthly spend, and narrows the legal discussion to the decree's covered suppliers. The [official decree](https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13135.htm) supports its stated coverage and allowance for AI with a human-service option. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** The decree's cited scope and automation language were checked; deployment-specific legal duties still depend on the business. **Final Recommendation:** Keep unchanged.

### Article: 2026-12-22-tiago-souza-and-the-creation-of-canis.md

**Title:** Tiago Souza and the Engineering of Verifiable Data Protection. **Subject Type:** Engineering profile, scheduled draft. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 4 / 5 / 5.

**Editorial Strengths:** The pre-incident envelope restore is a strong opening. The article distinguishes old and new Canis designs, the documented shared-trust access model, and what synthetic tests can establish. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** The linked 2026 study and code artifacts were not independently reproduced. **Final Recommendation:** Content meets the audit standard; draft and future date remain as found.

### Article: 2027-01-26-how-jose-valim-created-elixir.md

**Title:** How José Valim Built Elixir on Erlang’s Foundations. **Subject Type:** Language profile. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** The abandoned wrapper approach explains why direct Erlang interop mattered. BEAM processes, supervision, protocols, macros, and Discord's guild fan-out are connected to design and operational limits. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Keep unchanged.

### Article: 2027-03-05-evan-you-vue-vite.md

**Title:** Turning Complexity into Simplicity: The Engineering Vision of Evan You. **Subject Type:** Engineering profile. **Editorial Status:** Minor editing recommended. **Priority:** P3. **Scores:** 5 / 4 / 5 / 5 / 5 / 5.

**Editorial Strengths:** The 2026 bundled-development experiment makes the Vue/Vite theme concrete: defer work until feedback needs it. The article addresses both the benefit and compatibility cost. **Problems Identified:** “Turning Complexity into Simplicity” and “Engineering Vision” are abstract relative to the specific development-loop argument; a reader cannot infer the subject's technical question from the headline. **Recommended Changes:** Consider a headline naming Vue and Vite's changing feedback path; preserve the slug. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Headline-only refinement; body is strong.

### Article: 2027-05-07-daniel-stenberg-and-curl.md

**Title:** The Architect Behind the Solution: Daniel Stenberg and cURL. **Subject Type:** Engineering profile. **Editorial Status:** Minor editing recommended. **Priority:** P3. **Scores:** 5 / 4 / 4 / 5 / 5 / 4.

**Editorial Strengths:** Hyper's removal, libcurl ABI stability, and Debian backports show why compatibility has a maintenance cost. **Problems Identified:** “The Architect Behind the Solution” says nothing about that question, and title styling `cURL` differs from the project's `curl` usage throughout the article and its cited project site. **Recommended Changes:** Consider a specific compatibility-focused title with project styling while preserving filename and URL. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Optional headline edit only.

### Article: 2027-07-13-the-hidden-costs-of-observability.md

**Title:** The Hidden Costs of Observability: When Telemetry Costs More Than the Workload. **Subject Type:** Cost analysis. **Editorial Status:** Approved. **Priority:** No Action. **Scores:** 5 / 5 / 5 / 5 / 5 / 5.

**Editorial Strengths:** Deloitte's anonymous example and the vendor-sponsored survey are explicitly qualified. The raw-volume calculation is labeled illustrative; meter boundaries, cardinality, sampling, and collection failure lead to a decision framework. **Problems Identified:** None material. **Recommended Changes:** None. **Factual Verification:** Dynamic vendor prices are discussed as billing dimensions, not quoted current rates. **Final Recommendation:** Keep unchanged.

### Article: 2027-09-10-leandro-ferreira-filament.md

**Title:** The Engineering Vision of Leandro Ferreira: Building and Strengthening Open Source Ecosystems. **Subject Type:** Community profile. **Editorial Status:** Minor editing recommended. **Priority:** P3. **Scores:** 5 / 4 / 4 / 5 / 5 / 4.

**Editorial Strengths:** The one-line switch fix, stale chart, and Portuguese-language challenge give the profile observable actions rather than generic praise. The plugin bug is explained through the render/update boundary. **Problems Identified:** The headline's “Engineering Vision” and “Open Source Ecosystems” hide those specific contributions and overstate the article's scope. **Recommended Changes:** Consider a headline centered on Filament support and shared fixes, preserving the slug. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Headline-only refinement.

### Article: 2027-11-08-deprecation-services-challenges-and-strategies.md

**Title:** When an AWS Service Shuts Down, What Actually Has to Move? **Subject Type:** Migration analysis, draft. **Editorial Status:** Critical editorial review + substantial editing + factual review. **Priority:** P1. **Scores:** 3 / 4 / 4 / 3 / 2 / 3.

**Editorial Strengths:** Elastic Transcoder to MediaConvert is a concrete case; the pipeline/queue and SNS/EventBridge differences make the migration checklist useful. **Problems Identified:** Frontmatter says `date: "2027-11-08"` and `updated: "2026-11-26"`, while the editor's note claims the article “retains its original August 2021 publication date.” These three dates cannot all describe the current publication record. Git history shows a `2021-08-04-...` predecessor filename, but a filename alone does not prove a public publication date. This is an identity contradiction, the reason for the structure score of 2 and critical review status. In “The costs and the people behind the cutover,” a long CANIS key-database paragraph enters an AWS video migration without case evidence connecting them; its general principle can be made briefly without the unrelated project narrative. **Recommended Changes:** Verify the original publication record and resolve the note/metadata conflict through an authorized editorial decision; remove or sharply shorten the CANIS detour while preserving the AWS migration analysis. Do not silently change dates, slug, or draft status. **Factual Verification:** Establish whether the 2021 predecessor was published and what date this file is meant to represent. **Final Recommendation:** Hold the draft for a specific human identity review, then make only evidence-supported changes.

### Article: 2028-01-25-jefferson-goncalves-filakit.md

**Title:** Building Technology That Makes a Difference: Jefferson Gonçalves and the Filakit Ecosystem. **Subject Type:** Engineering profile. **Editorial Status:** Minor editing recommended. **Priority:** P3. **Scores:** 5 / 4 / 4 / 5 / 5 / 4.

**Editorial Strengths:** The crawler, starter-kit ownership, CEP fallback, and release-tag examples make the boundary between reusable package and application code concrete. **Problems Identified:** “Building Technology That Makes a Difference” is a broad value claim; it conceals the specific package-maintenance question that makes the profile useful. **Recommended Changes:** Consider a headline about Filakit and where reusable code's maintenance lands; preserve the slug. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Headline-only refinement.

### Article: 2028-03-20-how-andrey-nering-created-task.md

**Title:** Rethinking Build Automation: How Andrey Nering Created Task. **Subject Type:** Engineering profile. **Editorial Status:** Minor editing recommended. **Priority:** P3. **Scores:** 5 / 4 / 4 / 5 / 5 / 4.

**Editorial Strengths:** The changing Windows shell and utilities implementation gives the history a real design arc. Make prerequisites, Task's named jobs, and dependency ordering are compared through behavior rather than slogans. **Problems Identified:** “Rethinking Build Automation” adds a general claim ahead of a sharper story about making recipes portable without assuming Bash or Unix utilities. **Recommended Changes:** Consider a more specific headline; keep technical sections. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Optional title refinement.

### Article: 2028-07-19-ai-code-assistants-change-code-review.md

**Title:** AI Code Assistants Are Changing What Senior Developers Must Review. **Subject Type:** Code-review analysis, draft. **Editorial Status:** Minor editing recommended. **Priority:** P2. **Scores:** 5 / 4 / 4 / 4 / 4 / 5.

**Editorial Strengths:** It asks reviewers to establish intent and system consequences, treats study designs and preprints cautiously, and scales review effort to risk. **Problems Identified:** The final disclosure begins `**:** OpenAI Codex assisted...`, an empty bold label that looks like broken Markdown. The remaining sentence says a human editor has not approved the draft, consistent with `draft: true`; it should remain visible through the normal review workflow. **Recommended Changes:** Repair only the disclosure label and wording after confirming house style. **Factual Verification:** Preprint figures are attributed and qualified; source findings should be rechecked at eventual publication. **Final Recommendation:** Targeted formatting edit within the draft; no status change.

### Article: 2028-09-16-the-story-behind-poku.md

**Title:** Innovation Beyond Conventional Engineering: The Story Behind Poku. **Subject Type:** Engineering profile. **Editorial Status:** Minor editing recommended. **Priority:** P3. **Scores:** 5 / 4 / 4 / 5 / 5 / 4.

**Editorial Strengths:** The MySQL2 hung-test incident demonstrates why process behavior matters, and the comparison of Node, Bun, and Deno remains tied to test evidence and external state. **Problems Identified:** “Innovation Beyond Conventional Engineering” is an abstract claim unrelated to the specific cross-runtime testing story; the excerpt states that story more clearly. **Recommended Changes:** Consider a precise Poku headline while preserving filename and URL. **Factual Verification:** No specific unresolved claim identified. **Final Recommendation:** Headline-only refinement; keep the reporting.

## Recommended Editing Queue

This is a recommendation for a later, separately authorized phase. No article was edited in this audit.

### Critical factual corrections — P0

None established. The citation and publication-history issues below need verification before correction; they are not asserted technical falsehoods.

### Substantial editorial revisions — P1

1. `2027-11-08-deprecation-services-challenges-and-strategies.md` — resolve the contradictory 2021/2026/2027 publication account and remove the CANIS detour. This is a critical editorial review of a draft; do not guess at its date.
2. `2025-11-05-microservices_when_the_complexity_isnt_worth_it.md` — bring the body back to the microservices decision and reduce repeated distributed-diagnosis explanation.
3. `2025-09-26-when-encrypted-data-must-survive-the-handoff.md` — factual source review: locate the missing reference `[5]` and verify the central CANIS workflow it was meant to support. The prose does not require a broad rewrite.

### Minor editorial improvements — P2

- `2021-01-19-quantum-computings-promise-depends-on-the-problem.md` — verify its original publication date and former URL, then resolve the editor's note/frontmatter conflict without an inferred date change.
- `2022-05-26-how-cloud-computing-reshaped-global-it-infrastructure-2006-2019.md` — resolve the orphaned drafting fragment.
- `2023-03-19-the-ai-framework-boom-exposes-the-foundations-of-mlops.md` — format the disclosure.
- `2024-05-13-the-engineers-who-make-data-protection-real.md` — ground or remove the abrupt Souza mention.
- `2025-05-06-how-rusts-ownership-model-emerged-before-1-0.md` — verify and disclose the post-publication sources without changing the original date by inference.
- `2028-07-19-ai-code-assistants-change-code-review.md` — fix the malformed draft disclosure label.

### Optional refinements — P3

- More specific profile headlines: `2021-09-15-fabio-akita-codeminer42.md`, `2023-01-15-zeno-rocha-developer-tools.md`, `2025-03-17-sebastian-ramirez-and-the-rise-of-fastapi.md`, `2027-03-05-evan-you-vue-vite.md`, `2027-05-07-daniel-stenberg-and-curl.md`, `2027-09-10-leandro-ferreira-filament.md`, `2028-01-25-jefferson-goncalves-filakit.md`, `2028-03-20-how-andrey-nering-created-task.md`, and `2028-09-16-the-story-behind-poku.md`.
- `2026-07-05-sqlite-in-production-when-a-single-node-database-beats-a-distributed-setup.md` — remove title's terminal period if desired.

## Cross-Article Observations

1. **Specific bodies sometimes sit under generic profile titles.** The Akita, Zeno Rocha, FastAPI, Evan You, curl, Filament, Filakit, Task, and Poku profiles all contain a more precise engineering question than their lead headline phrase conveys. The issue is headline specificity, not a reason to standardize narrative structure or rewrite the profiles.
2. **Hypothetical and reported incidents are usually distinguished well.** The retries, cache, microservices, queue, and PostgreSQL pieces explicitly label illustrative situations. This supports trust and should be retained during any revision.
3. **Source limits are usually acknowledged.** Dropbox's reported savings, Walmart's traceback timing, Cisco's vendor-sponsored observability survey, and the AI support study are framed with their scope. The missing `[5]` in the encrypted handoff article is an exception because it prevents checking central claims from the article's own reference trail.
4. **The diagnosis cluster has one genuine focus problem.** The 2023 diagnosis overview and 2024 queue-handoff investigation are complementary. The 2025 microservices article repeats much of their tracing and sampling discussion while underdeveloping its architecture decision. Shared terminology alone is not duplication; the overlap in central explanation is the reason to revise that article.
5. **Publication-history disclosures need exact dates.** The quantum article's note claims a retained 2020 date while the current frontmatter says 2021; the Rust article lacks an update marker for later sources; and the deprecation draft's note directly conflicts with frontmatter. The public-cloud article's revision note is internally consistent. Git history also records date-prefixed filename renames; these cases should be resolved individually against the publication record, not by changing historical dates for consistency.

## Audit validation and disposition

All 40 names in `post-names.txt` mapped to readable files in `app/content/posts/`; all 40 received an individual review. Source filenames were used as publication identity, consistent with `app/services/posts.js`. The report is the only file created for this task. No article, frontmatter, list, application code, draft state, slug, or publication date was modified. External sources were checked selectively as identified above; remaining links and factual claims were not exhaustively revalidated. Phase Two has not begun.
