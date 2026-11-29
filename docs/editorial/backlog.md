# Editorial backlog

The three articles below were set to `draft: true` on 2026-11-29 after a read-only comparison of the 11 current article sources. No identical article bodies were found. These drafts share substantial explanations of metrics, logs, traces, OpenTelemetry, sampling, and a hypothetical slow order. This backlog records work to make their editorial contributions distinct; it does not authorize merging, deleting, renaming, or republishing them.

## Distributed-systems diagnosis

### Why Distributed Systems Remain Hard to Diagnose

- **Source:** `app/content/posts/2024-05-04-how-linux-kernel-changed-technology.md`
- **Current question:** How can engineers turn partial telemetry from a slow checkout into a defensible diagnosis?
- **Overlap:** The microservices draft uses a similar gateway/order/payment path, a long external-call span, a timeout and retry, and connection-pool wait as a competing explanation. Both also cover signal roles, context propagation, sampling, and telemetry cost.
- **Material to preserve:** The distinction between a measured call boundary and its underlying cause; specific tests of local pool wait against provider processing; treatment of partial traces and the cost of missing data.
- **Editorial work:** Decide whether this should be the main diagnosis article. Tighten its central question and remove explanations that another article can address more specifically. Review its evidence and hypothetical figures before release.
- **Identity issue:** The filename and URL describe the Linux kernel, while the title and body describe distributed-system diagnosis. Resolve that publication-identity conflict through a deliberate URL and historical-record decision before republishing. Do not silently rename the source or reuse its URL for a different subject.

### The Missing Evidence in Distributed-System Incidents

- **Source:** `app/content/posts/2025-01-08-security-challenges-in-artificial-intelligence.md`
- **Current question:** How can an investigator locate a delay that falls between a producer, a queue, and a worker when traces are incomplete?
- **Overlap:** Its general monitoring-versus-observability discussion, trace mechanics, OpenTelemetry overview, sampling, and telemetry-cost sections substantially repeat the 2024 diagnosis draft.
- **Material to preserve:** The distinct asynchronous fraud-check path; broker-observed message age versus worker scheduling time; propagation and span-link limits across a queue; the warning against subtracting timestamps from unsynchronized hosts.
- **Editorial work:** Refocus on queue and worker evidence. Make its unique measurement strategy the main argument, and trim generic telemetry explanations that readers can find in the broader diagnosis article.
- **Identity issue:** The filename and URL describe AI security, while the title and body describe a distributed-system incident. Resolve the same publication-identity question before republishing.

## Microservices architecture

### Microservices: When the Complexity Isn't Worth It

- **Source:** `app/content/posts/2026-02-08-microservices_when_the_complexity_isnt_worth_it.md`
- **Current question:** When do independent deployment, scaling, and ownership benefits justify the operational cost of service boundaries?
- **Overlap:** Most of the article replays the 2024 draft's slow order, provider call, retry, connection-pool diagnosis, and telemetry limitations. The architectural decision appears mainly in the opening and final section.
- **Material to preserve:** The comparison between service separation and a modular monolith; independent deployment and scaling requirements; ownership of failures and cross-process investigation as continuing costs.
- **Editorial work:** Build the article around a concrete architecture decision and its trade-offs. Use the incident only as a bounded example of one operational cost. Reduce repeated trace and Collector instruction, and check that the conclusion answers the architecture question.
- **Link issue:** Its related-reading link uses `/posts/2026-02-08`, which is not this file's route, and its next-article link names a diagnosis article at an old quantum-computing route. Review those links before publication. The old `public/posts/2020-07-04-microservices-pros-cons.html` fallback also points to `/posts/2026-02-08`; any routing change needs its own decision.

## Release checks for these drafts

Before changing any draft back to published, compare the revised central questions, examples, evidence, and conclusions side by side. Preserve each article's date and URL until a reviewed migration plan exists. Verify sources and internal links, run the publication and editorial validators, and record actual editorial approval. A passing metadata check alone does not establish that the articles are distinct or ready to publish.
