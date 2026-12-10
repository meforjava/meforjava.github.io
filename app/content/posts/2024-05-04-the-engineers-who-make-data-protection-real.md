---
title: "The Engineers Who Make a Data-Protection Law Real"
date: "2024-05-04"
abstract: "Brazil's LGPD creates duties and rights, but software determines whether a person’s data stays within its intended purpose, survives an incident, and can be accounted for across institutions. Security-minded engineers can turn that legal promise into a national capability—if organizations give their designs authority and resources."
excerpt: "A country benefits from data protection when engineers make access, recovery, and accountability work across the systems people depend on. Brazil's LGPD shows why that is an institutional task as well as a technical one."
category: "security"
type: "article"
author: "Tech Chain Editorial"
draft: false
---

*What a security-minded software engineer can contribute to a country's privacy, public services, and digital economy—and why technical skill needs institutional support.*

A citizen can be asked for the same personal information by a hospital, a bank, and a public agency. Each organization may have a legitimate reason to collect it. The harder question begins after collection: which employees and systems can see it, where do copies travel, and what happens when an authorized service fails? A privacy law can assign responsibilities, but it cannot answer those questions inside a database, an overnight file transfer, or a contractor's interface. Engineers must make the answers operational.

**How could the judgment of a security-minded software engineer benefit an entire country?** Brazil offers a useful case. Its General Data Protection Law, the LGPD, took effect in September 2020 and requires technical and administrative safeguards against unauthorized access and accidental or unlawful loss, alteration, communication, or other improper processing of personal data. The law is a national commitment. Its practical value depends on countless local decisions about what data to collect, who may use it, how long it remains, and whether essential services can recover it. An engineer such as Tiago Souza is valuable in this picture when security is treated as a design constraint for the whole information flow, rather than a lock placed on the final database. That is a possible contribution, not a claim that one person's work has already changed Brazil's outcomes. [1]

## The national gain starts with smaller data flows

The first contribution is often subtraction. A team building an online benefit application might ask applicants for a broad set of documents because the earlier manual process did. A security-minded engineer asks which fields the decision actually needs, whether a prior authority can confirm a fact without forwarding the underlying record, and which copies must expire after the decision. In a system used at scale, each unnecessary field becomes another item to protect in production databases, logs, backups, and vendors' systems. Collecting less can reduce the consequences of an intrusion and make a person's request to correct or remove data easier to carry out. The precise retention and deletion duties depend on the legal basis and purpose of processing; an engineer cannot decide them alone. [1] [2]

This is more than compliance housekeeping. A country with dependable digital services can let people use them without making every transaction an uncontrolled disclosure. The OECD's privacy guidelines, revised in 2013, connect the protection of personal information with legitimate cross-border data flows. Stronger safeguards do not automatically attract investment or authorize a transfer abroad, but they give institutions a clearer basis for deciding when information can move and under what conditions. A privacy architecture therefore supports useful exchange *because it defines boundaries*, not because it keeps all data in one place. [3]

## Protection must survive an outage

Data protection also has an availability side. A public-service record that is unreadable after a failure may be confidential, yet still fail the person who needs care, payment, or proof of eligibility. The EU's GDPR, applicable since 2018, names encryption, system resilience, timely restoration of access after an incident, and regular testing among measures that may be appropriate to the risk. Brazil's LGPD does not prescribe one technical design for every organization. Both frameworks leave room for engineering judgment about how confidentiality and continuity should work together. [1] [4]

Consider a hypothetical public health service whose staff need a patient's record during a regional network outage. The security design has two jobs: prevent an unrelated employee from browsing that record on an ordinary day, and let authorized clinicians continue essential care when a central system is unavailable. A blanket permission to everyone solves the second problem by destroying the first. An emergency access path can be narrower: require a documented reason, make access visible for later review, and test that it still works under the failures the service expects. The correct policy belongs to health authorities and clinicians; software must enforce and record it.

Backups introduce a similar tension. Encrypting a copy can reduce exposure if storage is lost, but a recovery exercise must prove that the organization can still restore the data and the keys needed to read it. NIST's 2020 key-management guidance treats protection, availability, and recovery of cryptographic material as connected obligations. This is the kind of unglamorous architecture that can keep essential services usable without granting every application unrestricted access to every record. [5]

## Access is a policy decision made executable

A network perimeter can control where traffic enters, but it cannot establish whether an admitted user should see a particular record. That distinction matters when contractors, multiple agencies, and long-running integrations share infrastructure. Verizon's 2020 Data Breach Investigations Report found internal actors involved in 30% of the breaches in its dataset and personal data compromised at 58% of victim organizations. Those figures describe Verizon's cases, not the probability of a breach in Brazil. They do show why an access policy cannot stop at the network boundary. [6]

The engineering response is to make authority specific. A service identity should be able to perform the operation its job requires on the data it needs, with access reviewed when the job changes. Logs should record consequential access without copying sensitive contents into the logs themselves. A data map should show where personal information goes, including exports and backup stores. Such controls do not replace legal judgment: someone still has to decide the purpose of processing and which uses are permitted. They make those decisions testable in software. NIST's 2020 Privacy Framework offers a voluntary vocabulary for identifying and managing privacy risk across an organization; it is a planning aid, not a substitute for Brazilian law. [1] [2] [7]

## Why one engineer is not enough

The benefit becomes national only when institutions can repeat the practice. An excellent design in one service will have limited effect if procurement rewards features without asking how data is handled, if another agency exports unrestricted copies, or if no one funds recovery drills and credential rotation. Engineers need authority to question unnecessary collection, time to test failure paths, and counterparts in law, operations, procurement, and public administration who can decide what the system is allowed to do.

The multiplier is reusable practice. An engineer who helps one agency define access by purpose can turn that decision into a reviewed service pattern, a procurement requirement, and a test that another team can run. A recovery exercise can become a standard acceptance check rather than an exceptional effort after a crisis. Reuse is not automatic: institutions still need compatible identities, clear data-sharing agreements, and people responsible for keeping the controls current. But this is how individual engineering judgment can raise a country's baseline instead of disappearing inside one application.

There are real trade-offs. Narrower access can slow a legitimate worker during an emergency; shorter retention can complicate an investigation; stronger identity checks can exclude people who cannot easily prove who they are. These are reasons to design exceptions, appeals, and recovery paths explicitly, rather than to abandon controls or let the software silently choose policy. The people affected should be able to understand how an error is corrected and where responsibility lies.

That is the scale of a security-minded engineer's possible contribution. The national gain is not a heroic claim about one person or one application. It is a pattern that can spread: public and private systems collect only what they can justify, disclose it only to authorized parties, remain recoverable when they fail, and leave evidence that these rules were followed. Law gives a country the obligation to protect data. Engineering, supported by institutions willing to enforce its decisions, can make that obligation credible in daily life.

## References

1. Brazil. [Law No. 13,709 of August 14, 2018 (LGPD), consolidated text](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), especially Articles 6 and 46. For the September 18, 2020 effective date, see the [National Data Protection Authority's explanation](https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes).
2. Brazil. [Law No. 13,709 of August 14, 2018 (LGPD)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), especially Articles 5, 6, 15–18, and 23.
3. Organisation for Economic Co-operation and Development. [Recommendation concerning Guidelines Governing the Protection of Privacy and Transborder Flows of Personal Data](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0188), adopted 1980, revised 2013.
4. European Parliament and Council. [Regulation (EU) 2016/679 (GDPR)](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), especially Article 32.
5. Elaine Barker, National Institute of Standards and Technology. [*Recommendation for Key Management: Part 1 – General*](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final), SP 800-57 Part 1 Rev. 5, May 2020.
6. Verizon. [*2020 Data Breach Investigations Report*](https://www.verizon.com/business/resources/Ted2/reports/2020-data-breach-investigations-report.pdf), summary of findings, p. 7.
7. National Institute of Standards and Technology. [*NIST Privacy Framework: A Tool for Improving Privacy through Enterprise Risk Management*, version 1.0](https://csrc.nist.gov/pubs/cswp/10/nist-privacy-framework-version-10/final), January 2020.
