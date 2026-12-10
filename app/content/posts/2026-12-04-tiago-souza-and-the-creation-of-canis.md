---
title: "Tiago Souza and the Engineering of Verifiable Data Protection"
date: "2026-12-04"
excerpt: "From a financial-systems file handoff to an empirical study, Tiago Souza's work shows how key custody, access boundaries, and tested recovery can turn data-protection duties into operational evidence."
category: "engineering"
type: "profile"
professional_name: "Tiago Souza"
professional_headline: "The engineer behind Canis studied how encrypted handoffs, shared trust, and recovery behave when separate systems depend on them."
profile_format: "profile"
author: "Tech Chain Editorial"
draft: false
---

A key service can restart after an incident while an organization remains unable to read the encrypted files it protected the day before. Tiago Souza's operational recovery runbook sets a more demanding threshold: before restoring traffic, operators must decrypt a file created *before* the incident and compare the result with its known contents. The distinction between a running service and a recovered obligation is small enough to fit in a runbook step. It is also where abstract promises about data protection become testable. [1] [7]

Souza arrived at that question through engineering work, then made it the subject of empirical research. According to his account and an August 2024 letter cited in his study, an earlier mechanism served file exchange among financial applications written in Java, COBOL, and PowerBuilder. Such integrations expose a particular dependency: the program producing a file may be gone by the time another program needs it. Encrypting the file is only part of the answer. The recipient must still be able to recover the right key, and the organization must know who can request that recovery. Souza later developed the MIT-licensed, open-source Canis project around that problem and published an evaluation in *Research, Society and Development* on November 30, 2026. The paper identifies him as an independent researcher in Brazil. The predecessor explains the origin of his question; the study examines the later Java implementation. [1] [2] [4]

**How does an engineer turn a duty to protect data into a capability an institution can demonstrate?** Souza's path offers one answer: make the custody of keys, the boundaries of access, and the recovery of old data explicit in a design, then test each claim under conditions that could disprove it. The value lies as much in the questions the experiments separate as in the encrypted files they successfully open.

## What the law asks, and what a system must show

Brazil's General Data Protection Law, the LGPD, requires technical and administrative measures capable of protecting personal data against unauthorized access and accidental or unlawful loss, alteration, disclosure, or other improper processing. Article 46 says those measures should be considered from the design of a product or service through its operation. The EU's GDPR, in Article 32, frames security in terms of risk and names encryption, continuing confidentiality and availability, timely restoration after an incident, and regular testing among measures that may be appropriate. NIST's 2020 key-management guidance addresses the protection, use, and recovery of cryptographic material on which such systems can depend. [6] [8] [9]

These sources leave implementation risk-dependent. The institutional question is whether an organization can demonstrate that an intended reader can regain access after a failure while an unintended reader cannot. A policy document may assign responsibility, but an encrypted archive, a running process, and a backup each answer only part of that question. The missing evidence comes from observing the whole workflow.

## Designing the handoff around custody

Canis did not arrive at its present division of labor all at once. Its 2024 repository description contemplated a recipient retrieving a private key. In the client-side file-envelope design added in 2026, a producer generates a fresh AES key for each file and encrypts the file locally. It protects that data key with an RSA public key obtained from Canis, then leaves the encrypted envelope in shared storage. A recipient can arrive later, ask the service to recover the file key, and decrypt the file locally. The long-lived RSA private key remains on the server; the bulk file contents stay outside it. [2] [3] [4]

That separation expresses an engineering judgment about custody. Shared storage can carry encrypted work between applications that never run at the same time, while the organization concentrates control over the private material used for recovery. Concentration also creates a responsibility: the service, its matching key database and master key, its credentials, and its backups must remain usable together. NIST's guidance treats key availability and recovery as part of key management. [4] [7] [9]

The design assumes a specific institution around the software. Canis uses mutual TLS and application login, but its admitted clients share access to stored key names. A name identifies a key; it is not a separate permission boundary. Souza's threat model places the service within an organization-managed environment whose administrators, hosts, and identity systems are trusted. An institution that needs separate authority for payroll, billing, or independent tenants must draw a different boundary, such as separate deployments or key-specific authorization. [5]

## Experiments that make boundaries visible

Souza's study moved beyond a demonstration in which one program encrypts and immediately decrypts its own output. It used separate producer, service, and delayed recipient processes, with synthetic files checked against their original bytes. Across the measured baseline runs, 2,000 files were recovered and verified. The more consequential finding is conceptual: the producer could exit while the encrypted file remained recoverable through another service. The experiment made the time gap that motivated the design an observable condition. [1]

Other tests asked who could cross that gap. An invalid password was rejected, yet a second admitted identity could recover data under another service's key, even with a distinct valid client certificate. That result describes the project's shared trust domain. It also shows why authenticating a connection and authorizing access to a particular record are separate institutional decisions. The study's paired transport runs examined the supported mutual-TLS path as an operating workflow, with timing shaped by the entire path. [1] [5]

A tampered authentication tag caused rejection, while an intact encrypted file presented again was accepted. Integrity checking therefore did not establish the producer's identity or prevent repeat processing. In a financial workflow, those properties would have to be supplied by the surrounding application and its records. Souza's tests made a useful line visible: cryptography protects the contents of an envelope, while the institution remains responsible for who may submit it and what happens if it arrives twice. [1]

The fault experiments returned to recovery. A live process could continue selected work with key material already in memory after a key-file change, yet an invalid restart failed. Restoring the matching database and master key allowed an older encrypted file to be read again. These observations distinguish a service that happens to be running from a system whose prior data can still be recovered. [1]

## A runbook turns a result into a decision

The runbook gives that distinction an owner and an order of operations. Operators preserve the failed state, identify a valid database and its matching master key, restore them under restricted access, and keep ordinary traffic away until a pre-incident test envelope decrypts correctly. A successful startup is one check; successful recovery of old data is the acceptance criterion. If that check fails, the procedure directs operators back to investigation. [7]

This is institutional governance written in engineering terms. A recovery drill can rehearse the same criterion; an incident team can record whether it was met; managers can ask for evidence that backups contain usable cryptographic state. The runbook shows how a design claim can become a repeatable decision at the moment when failure makes the claim matter most.

The same method can travel beyond one system. An organization can turn each boundary into an acceptance question: which admitted identities may recover which data, how does a recipient detect a changed or repeated file, and can yesterday's encrypted records still be opened after a restore? Those questions belong in architecture reviews and operational drills because they concern the institution's ability to keep its commitments, not merely the behavior of a cryptographic library. [1] [5] [7]

Souza's journey from a financial integration problem to a published empirical study illustrates a broader contribution of security-minded engineering. Privacy obligations become more credible when teams can trace them to explicit custody, defined access, and demonstrated recovery. Canis is one bounded, shared-trust example. Its lesson is methodological: engineers can make an institution's promises about data protection precise enough to test, challenge, and operate. [1] [5] [6]

## References

1. Tiago Ribeiro de Souza. “Asynchronous encrypted file exchange and key recovery under shared trust: An empirical evaluation.” *Research, Society and Development*, 15(11), e210151152240, November 30, 2026. [Journal article](https://rsdjournal.org/rsd/article/view/52240) · [DOI](https://doi.org/10.33448/rsd-v15i11.52240).
2. Tiago Souza. [Canis repository migration from Mercurial to Git](https://github.com/metiago/canis/commit/ed4c79f), December 10, 2024.
3. Tiago Souza. [Canis client-side file envelope implementation](https://github.com/metiago/canis/commit/b93bf17), April 29, 2026.
4. Canis project. [Repository README](https://raw.githubusercontent.com/metiago/canis/7e7b01a5432e37f9fa117a0c889df7333fc52111/README.md), revision `7e7b01a`, December 2, 2026.
5. Canis project. [Threat model](https://raw.githubusercontent.com/metiago/canis/7e7b01a5432e37f9fa117a0c889df7333fc52111/docs/threat-model.md), revision `7e7b01a`, December 2, 2026.
6. Brazil. [Law No. 13,709 of August 14, 2018 (LGPD), consolidated text](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), especially Article 46.
7. Canis project. [Operational recovery runbook](https://raw.githubusercontent.com/metiago/canis/7e7b01a5432e37f9fa117a0c889df7333fc52111/docs/operational-recovery.md), revision `7e7b01a`, December 2, 2026.
8. European Parliament and Council. [Regulation (EU) 2016/679 (GDPR)](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), especially Article 32.
9. Elaine Barker, National Institute of Standards and Technology. [*Recommendation for Key Management: Part 1 – General*](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final), SP 800-57 Part 1 Rev. 5, May 2020.
