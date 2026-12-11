---
title: "The Engineers Who Make a Data-Protection Law Real"
date: "2024-05-04"
abstract: "A corrected record can remain wrong in an export, a backup, or a contractor's system. Brazil's LGPD puts duties around personal data; engineers have to trace its copies, enforce access decisions, and prove that protected systems can recover."
excerpt: "A privacy rule fails in practice when a forgotten export, broad service account, or unusable backup defeats it. The engineering work behind Brazil's LGPD is concrete, testable, and dependent on decisions that code cannot make alone."
category: "security"
type: "article"
author: "Tech Chain Editorial"
draft: false
---

Consider a hypothetical benefits portal. A resident corrects an address in the application, but an overnight CSV export still carries the old value to a contractor. The database looks right. The next letter goes to the wrong address. The team cannot answer which other copies exist or when the contractor will replace its file.

Brazil's General Data Protection Law (LGPD) gives people rights concerning their data and requires safeguards against unauthorized access and accidental or unlawful loss, alteration, disclosure, and other improper processing. Most of its provisions took effect on September 18, 2020. None of that tells a developer where the CSV is stored or which job created it. Those answers have to come from the system and the people who operate it. [1]

## Find every copy before promising a correction

The first engineering task is to trace a field from collection to disposal. For the benefits portal, that means identifying the request that collects an address, the database column, the export job, the contractor's destination, any logs that contain it, and the backup schedule. A correction workflow that updates only the primary table leaves the resident with a misleading success message. A useful test creates a record, changes it, runs the export, and checks what the recipient actually receives. The recipient also needs a defined way to apply corrections and report failures.

Collection deserves the same scrutiny. If an eligibility decision needs confirmation of a fact, the application may not need a copy of every document used to establish it. Fewer stored fields mean fewer places to secure, search, correct, and eventually delete. Under the LGPD, purpose, necessity, and storage rules depend on the actual processing; some data may need to be kept under a legal obligation or another applicable basis. Product owners and legal specialists must decide those rules. Engineers can then attach each field and export to a documented purpose and retention rule, and make exceptions visible in the implementation. [1]

Deletion is harder than removing a row. A record may remain in a backup until that backup expires, and an export already sent to another organization has its own lifecycle. A team needs to know which stores are searchable for a request, which recipients must receive a correction or deletion instruction, and which retained copies are covered by a valid exception. The answer may differ by data category and purpose. The LGPD's rights and retention provisions require that distinction; they do not supply a universal deletion timer. [1]

## Make access decisions at the point of use

An authenticated user can still be the wrong person to read a record. The benefits portal might allow a caseworker to view an assigned case while denying a reporting service access to the applicant's full documents. That rule belongs in the application path that serves the data, including batch jobs and internal APIs. A network boundary or a shared service credential cannot decide whether this particular operation is allowed for this particular record.

One practical design gives each service a distinct identity and checks the actor, operation, and resource before returning data. Tests should cover a reassigned case, a disabled account, and an export job requesting a field outside its approved purpose. Logs can record who accessed a record, when, and through which service without copying the record's contents into the log. Those logs also need access controls and retention limits; otherwise the evidence trail becomes another untracked store of personal data. NIST's Privacy Framework offers inventory, access control, and data management practices that can help teams organize this work. It is voluntary guidance, not a specification for LGPD compliance. [1] [2]

The checks have costs. A narrower permission model needs ownership when roles change, and an integration can fail when its access is reduced. The person who approves access must be identifiable, and the team needs a way to discover broken workflows before users depend on them. Software can enforce a policy only after someone has decided which uses are legitimate.

## Prove the protected system can recover

Consider a separate, hypothetical health service during a network outage. Clinicians may need a patient's record while the central authorization service is unavailable. Giving every employee permanent access would make ordinary browsing easier too. An emergency path can require a stated reason, limit the duration and scope of access, and queue an audit event for review when connectivity returns. Clinicians and health authorities must define when that path is appropriate; engineers can test whether it works during the failure modes the service expects.

Encryption creates another dependency. A backup is useful only if the organization can restore the data *and* the keys needed to read it. A recovery exercise should use an isolated environment, verify that restored records are usable, and check how long the operation takes. Key rotation and backup expiry complicate that exercise: a retired key may still be needed for an older retained backup. NIST's key management guidance addresses protection and recovery of cryptographic material. The EU's GDPR explicitly lists timely restoration and regular testing among security measures appropriate to risk; it is a comparison here, not a claim that EU law governs every Brazilian service. [3] [4]

Recovery also exposes a trade-off. Keeping more backups can improve the chance of restoring an older state, but it extends the life of personal data and increases the number of copies to protect. The retention decision needs a reason and an owner. A successful backup job alone does not prove that the service can recover.

## Turn one sound design into a repeatable check

For a security-minded engineer such as Tiago Souza, the useful work is specific: map data recipients, test unauthorized access and correction propagation, define an emergency path, and demonstrate a restore. Those checks can reach beyond one project when organizations require them from the systems they build or buy. Procurement and data-sharing agreements have to name who handles downstream corrections and who pays for recurring tests.

That upkeep is substantial. Exports change, contractors rotate, service accounts accumulate permissions, and recovery plans become stale. A release that adds a data recipient should trigger a new flow review; a change to backup or key policy should trigger another restore test. Teams need time to run those checks and fix what they reveal.

## References

1. Brazil. [Law No. 13,709 of August 14, 2018 (LGPD), consolidated text](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), especially Articles 6, 15–18, 37, and 46. For the effective date, see the [National Data Protection Authority's explanation](https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes).
2. National Institute of Standards and Technology. [*NIST Privacy Framework: A Tool for Improving Privacy through Enterprise Risk Management*, version 1.0](https://csrc.nist.gov/pubs/cswp/10/nist-privacy-framework-version-10/final), January 2020.
3. Elaine Barker, National Institute of Standards and Technology. [*Recommendation for Key Management: Part 1 – General*](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final), SP 800-57 Part 1 Rev. 5, May 2020.
4. European Parliament and Council. [Regulation (EU) 2016/679 (GDPR)](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), especially Article 32.
