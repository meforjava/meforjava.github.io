---
title: "The AI Framework Boom Exposes the Foundations of MLOps"
date: "2023-03-19"
excerpt: "TensorFlow, PyTorch, JAX, and model libraries have widened the choices for building AI. The harder engineering question is how to make their outputs reproducible, testable, and reversible in production."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

*More model-building tools make experimentation easier. They also make the contracts around data, evaluation, deployment, and ownership harder to ignore.*

A team can train a model in PyTorch, compare it with a pretrained model from Transformers, and try a different numerical approach in JAX. Those choices have become easier to make. The team still has to explain which data produced the selected model, whether the service will calculate its inputs the same way, what evidence justified release, and how to recover if live predictions deteriorate. None of those questions is answered by a successful training run.

That is the engineering consequence of the AI framework boom. Frameworks have expanded what researchers and developers can attempt without building every learning algorithm or accelerator interface themselves. They have also made it tempting to treat the model artifact as the finished product. **The useful foundation for MLOps is the ability to trace and test a prediction system across its changing data, code, model, and serving environment.** A platform can help provide that foundation, but buying or assembling more tools does not establish it automatically.

## More frameworks, more useful choices

The tools often grouped together as “AI frameworks” solve different problems. TensorFlow's original system represented computation as dataflow graphs and mapped it across heterogeneous hardware. PyTorch emphasized imperative execution that let developers use ordinary Python control flow while building and debugging models. JAX pursued composable transformations of numerical programs, including differentiation and compilation. The Transformers library put pretrained language models and their architectures behind a common interface. These are substantive design differences, not interchangeable branding. [1] [2] [3] [4]

Specialization is valuable. A research group can choose a programming model suited to rapid experiments; an application team can start from a pretrained model when training from scratch would be wasteful. The availability of several approaches also reduces the need to make one library serve every workload. But each new path can introduce another representation of data, another dependency set, and another way to package or execute a model. The engineering cost appears when an experiment must become a service maintained by people who did not run it.

That cost does not, by itself, make one framework the right choice for every experiment. A single training library cannot guarantee that labels are correct, that a feature existed at prediction time, or that a model will behave acceptably after deployment. Google's 2015 study of hidden technical debt in ML systems identified data dependencies, configuration, feedback loops, and undeclared consumers as system-level liabilities. Those liabilities can persist even when the model code is elegant. [5]

## The production unit is a chain of decisions

Consider an *illustrative* fraud-scoring service. A training job reads historical transactions, joins account attributes, calculates features, and produces a model with a promising offline score. In production, the same score must be calculated from information available when a payment arrives. If training used an account status updated after a fraud investigation, the model may learn from information that a live request cannot have. If a serving service computes a seven-day transaction total differently from the training job, the two systems may disagree even though both execute the model correctly.

This is why an MLOps foundation begins before deployment. A team needs a defined data snapshot or query, feature definitions with point-in-time meaning, a record of the code and parameters used for training, and a named evaluation dataset. The record need not guarantee identical numerical results across every hardware and library version. It must be sufficient to investigate what changed and to rerun the relevant steps under known conditions. A model file alone does not provide that account.

Google's TensorFlow Extended (TFX) work made the distinction concrete. Its 2017 platform paper describes a production pipeline with data and model validation, orchestration, training, and serving, built in response to fragile, duplicated glue code. The authors report faster production cycles in their own deployments, including a Google Play case study. That evidence supports the value of integrated pipelines in that setting; it does not prove that every organization needs TFX or a platform of comparable size. [6]

## A reproducible run is not an acceptable release

Tracking experiments addresses one part of the problem. MLflow's 2019 system demonstration argued for recording inputs and artifacts across different ML libraries, precisely because organizations may use several training and deployment environments. A run history can answer what was tried and which artifact emerged. It cannot decide whether the experiment was safe to promote. That decision requires tests tied to the task and its failure costs. [7]

For the fraud example, an aggregate accuracy figure may conceal too many false declines for a group of legitimate customers. A clean holdout score may also be misleading if the evaluation data contains future information or fails to represent recent transactions. Before release, engineers should test data schemas and feature availability, compare the candidate with the current model on a documented evaluation set, and examine errors for consequential slices of traffic. They should also test the serving path for input compatibility and latency. The exact thresholds are product decisions; a framework cannot supply them from a generic default.

This is not merely a theoretical concern about model metrics. Breck and colleagues' ML Test Score describes 28 tests and monitoring needs for production ML. A 2021 interview study of 53 practitioners working on high-stakes AI documented how neglected data quality can create downstream “data cascades.” These studies differ in method and scope, but both show why model quality depends on practices outside the training loop. [8] [9]

## Deployment needs a way back

A model registry or artifact store is useful when it connects a released version to its training evidence, compatible serving code, and evaluation decision. Versioning only the weights leaves important questions open: Did the input schema change? Was a feature pipeline updated? Which threshold converted the score into an action? If those pieces cannot be identified together, rolling back the model file may not restore the previous behavior.

The live system then needs monitoring that can distinguish different failures. Service error rates and latency reveal operational faults. Input schema checks can catch missing or malformed features. Distribution changes can signal that new traffic differs from the training data, but a changed distribution is a warning, not proof that predictions are wrong. Measuring predictive quality may require delayed ground-truth labels and a method for matching them to past predictions. In fraud detection, outcomes can arrive well after the transaction, so a dashboard of today's predictions cannot immediately establish today's error rate.

An interview study of 18 ML engineers published in September 2022 found recurring pressure to balance fast iteration, early validation, and versioning. Participants described keeping historical model and data versions to debug failures and restore service. The sample does not establish how common those practices are across the industry, but it identifies an operational test for any MLOps stack: can engineers explain a bad release and return to a known working path without reconstructing the experiment from memory? [10]

## Build for the system's actual risk

The framework boom has also produced a market for platforms, registries, feature stores, and pipeline orchestrators. These can remove repeated engineering work when teams share datasets, release models often, or face strict reliability requirements. They can impose integration and maintenance costs when an organization has one stable batch model and a small team. A feature store is not a prerequisite for every ML application; consistent, testable feature definitions are. An orchestrator is useful when repeated steps and dependencies justify it; a diagram of a sophisticated pipeline is not evidence that the pipeline improves a particular service.

The practical starting point is to follow one model from raw data to a consequential prediction. Identify the boundaries where the answer could change without a code review: data collection, feature computation, evaluation, promotion, serving, and feedback. Put a clear owner and a check at each boundary that matters for the application. Add shared infrastructure when those checks become repetitive or difficult to maintain. This approach may lead to an integrated platform or to a few disciplined scripts and records. The choice should follow the cost of failure and the rate of change, not the number of frameworks available.

AI frameworks have made the model-building step more accessible and more varied. Their abundance makes the surrounding engineering more visible. The foundation of MLOps is a defensible chain from data and experiment to release decision and live outcome, with enough evidence to change course when that chain breaks. The question for a team choosing its next framework is therefore also a question about its system: can it account for what the model learned, why it was deployed, and what it will do when the world no longer matches the experiment?

## References

1. Martín Abadi and colleagues, [*TensorFlow: A System for Large-Scale Machine Learning*](https://research.google/pubs/tensorflow-a-system-for-large-scale-machine-learning/), USENIX OSDI, 2016.
2. Adam Paszke and colleagues, [*PyTorch: An Imperative Style, High-Performance Deep Learning Library*](https://proceedings.neurips.cc/paper_files/paper/2019/hash/bdbca288fee7f92f2bfa9f7012727740-Abstract.html), NeurIPS, 2019.
3. Roy Frostig, Matthew James Johnson, and Chris Leary, [*Compiling Machine Learning Programs via High-Level Tracing*](https://cs.stanford.edu/~rfrostig/pubs/jax-mlsys2018.pdf), SysML, 2018.
4. Thomas Wolf and colleagues, [*Transformers: State-of-the-Art Natural Language Processing*](https://aclanthology.org/2020.emnlp-demos.6/), EMNLP System Demonstrations, 2020.
5. D. Sculley and colleagues, [*Hidden Technical Debt in Machine Learning Systems*](https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html), NIPS, 2015.
6. Denis Baylor and colleagues, [*TFX: A TensorFlow-Based Production-Scale Machine Learning Platform*](https://research.google/pubs/tfx-a-tensorflow-based-production-scale-machine-learning-platform/), KDD, 2017.
7. Corey Zumar and colleagues, [*Demonstration of MLflow: A System to Accelerate the Machine Learning Lifecycle*](https://mlsys.org/Conferences/2019/doc/2019/demo_33.pdf), SysML demonstration, 2019.
8. Eric Breck and colleagues, [*The ML Test Score: A Rubric for ML Production Readiness and Technical Debt Reduction*](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/), IEEE Big Data, 2017.
9. Nithya Sambasivan and colleagues, [*“Everyone Wants to Do the Model Work, Not the Data Work”: Data Cascades in High-Stakes AI*](https://research.google/pubs/everyone-wants-to-do-the-model-work-not-the-data-work-data-cascades-in-high-stakes-ai/), CHI, 2021.
10. Shreya Shankar and colleagues, [*Operationalizing Machine Learning: An Interview Study*](https://arxiv.org/abs/2209.09125), preprint, September 2022.

*Editorial disclosure: AI assistance was used to research and draft this article.*
