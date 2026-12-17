---
title: "Microservices: When the Complexity Isn't Worth It"
date: "2025-11-05"
excerpt: "Even with metrics, logs, and traces, diagnosing a distributed failure means reconstructing incomplete causal relationships. That investigative cost belongs in the decision to adopt microservices."
category: "engineering"
author: "Tech Chain Editorial"
image: "/images/microservice-complexity.jpeg"
draft: false
---

Order creation takes longer after a deployment, although nearly every order still succeeds. A gateway dashboard shows the slowdown, and a trace points to a long external call. The incident is **hypothetical**. Its value is to expose a cost of splitting an application: once work crosses process boundaries, diagnosing a customer request depends on several systems and the evidence each one records.

That cost can be justified. Separate services may let teams release different capabilities on different schedules, scale them according to different demands, and contain some failures. But those gains depend on real independence. If every feature still needs coordinated releases, shared data changes, and the same people to operate every component, the split adds network calls and operational work without delivering much of its promised autonomy. [Martin Fowler's account of microservice trade-offs](https://martinfowler.com/articles/microservice-trade-offs.html) makes independent deployment, distribution, and operating complexity central to the choice.

## Independence has to show up in ordinary changes

A candidate service needs a clear responsibility and an owner who can change it without routinely changing its callers. An API boundary alone does not provide that freedom. If a new order field requires simultaneous deployments of the gateway, order service, and downstream consumers, the release remains coordinated even though the code runs in separate processes. Compatible contracts and a way to test old and new versions together are part of what makes independent deployment possible.

Team boundaries matter as much as code boundaries. A service with a distinct change cycle and a team able to build, deploy, monitor, and support it can reduce the number of people involved in each release. Splitting a tightly coupled workflow among several services owned by one small team can instead turn local edits into cross-repository changes. The team still has to coordinate the work, now with additional interfaces to maintain.

Targeted scaling is a similar test. If one capability needs substantially more capacity than its neighbors, running it separately may avoid scaling the whole application. If the proposed services have similar demand and always change together, that benefit may be small. A modular monolith can keep responsibilities and tests separate in the codebase while the team learns whether their release and capacity needs actually diverge. It requires discipline to maintain those module boundaries, but does not charge every interaction for a remote call.

## Data ownership sets the transaction boundary

Independence weakens when services share tables. A schema change then requires agreement among every component that reads those tables, bypassing the service's interface. Giving each service authority over its own data can protect its ability to evolve, but makes cross-service queries and updates harder. [Microsoft's account of data ownership in microservices](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/data-sovereignty-per-microservice) describes both sides of that exchange.

Consider an order that must reserve stock and record payment. Within one database transaction, the application may be able to commit both changes or roll them both back. If order, inventory, and payment each own their data, one local commit cannot by itself make the whole business operation atomic. The team must define what happens when one step succeeds and another fails: whether to retry, compensate, expose a pending state, or require a different boundary for the operation. Those rules also need to handle duplicate requests and delayed messages. A split is easier to justify when the business process can tolerate and explain these intermediate states; a requirement for immediate all-or-nothing behavior raises its cost.

The same ownership question applies to failures. Moving a function into another process can isolate a crash, but a synchronous order request that cannot finish without that service is still exposed to its latency or outage. Timeouts, bounded retries, and a deliberate fallback may limit the damage, depending on what the business operation permits. They also require testing under partial failure. A service boundary that cannot be released independently, own its data, or fail without stopping its callers provides fewer benefits than its diagram suggests.

## The diagnostic example tests the split

Return to the hypothetical slow order. Authentication and database operations look brief, while a provider-client span is long. An order-service log records a timeout followed by a successful retry. The success rate stayed steady because another attempt worked, but the trace does not say whether the first attempt waited for a local connection or for the provider. Calling the whole interval “provider latency” would assign an unmeasured part of the wait to the wrong system.

An engineer would measure connection acquisition separately from each network attempt, compare affected and unaffected instances, and check provider-side records if available. If the deployment reduced the client's connection limit and restoring it removes the local wait under comparable load, the evidence favors local contention. Without those measurements, the cause remains unresolved. The example does not prove that microservices are a bad choice; it shows work the team must be able to do when an order crosses boundaries it owns and a provider boundary it does not. [Why Distributed Systems Remain Hard to Diagnose](/posts/2023-11-06-why-distributed-systems-remain-hard-to-diagnose) develops the tracing investigation; [The Missing Evidence in Distributed-System Incidents](/posts/2024-07-25-the-missing-evidence-in-distributed-system-incidents) examines the analogous gap at a queue handoff.

## Count the operating work before splitting

Each independently run service needs a release path, contract checks, configuration and secret handling, capacity limits, health checks, and an owner for incidents. Teams also need a way to tell whether a failure belongs to a caller, a dependency, or the network between them. Google's [SRE monitoring guidance](https://sre.google/sre-book/monitoring-distributed-systems/) anchors alerts in user-visible symptoms. The [OpenTelemetry trace model](https://opentelemetry.io/docs/specs/otel/trace/data-model/) and [context propagation guide](https://opentelemetry.io/docs/concepts/context-propagation/) explain the records and connections needed to investigate a request across services; the [Collector documentation](https://opentelemetry.io/docs/collector/) describes the pipeline that moves those records. These tools help an investigation, but they do not make an unmeasured wait observable.

That evidence has a continuing cost. [Prometheus warns](https://prometheus.io/docs/practices/naming/) that unbounded metric labels create more time series, while [OpenTelemetry's sampling guidance](https://opentelemetry.io/docs/concepts/sampling/) explains the coverage lost when traces are selected rather than all retained. The [trace SDK specification](https://opentelemetry.io/docs/specs/otel/trace/sdk/) describes how export queues may drop data; [guidance on sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/) addresses what should not be collected in the first place. A team should budget for useful evidence and its operation, not assume that adding an instrumentation library settles the diagnosis problem.

The decision is therefore concrete: will the proposed boundary let a team release or scale a capability independently, give it clear authority over data and incidents, and leave a manageable path when a dependent step fails? If those answers are uncertain, keeping the boundary inside a modular application preserves the option to extract it when its independent needs become clear. If they are convincing, the extra operational work has a purpose. The complexity is worth paying for when the separation changes what the team can do, not merely where the code runs.
