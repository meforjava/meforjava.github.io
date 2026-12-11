---
title: "Tiago Souza and the Engineering of Verifiable Data Protection"
date: "2026-12-04"
excerpt: "A key service can restart while yesterday's encrypted files remain unreadable. Tiago Souza's Canis study tests delayed recovery, shared key access, and what a restore must prove."
category: "engineering"
type: "profile"
professional_name: "Tiago Souza"
professional_headline: "The engineer behind Canis studied how encrypted handoffs, shared trust, and recovery behave when separate systems depend on them."
profile_format: "profile"
author: "Tech Chain Editorial"
draft: true
---

Suppose a key service restarts after an outage. Health checks pass. The encrypted files written yesterday still will not open because the restored database lacks the key used for those files. Tiago Souza's Canis recovery runbook treats that as a failed restore: operators must decrypt a test file created before the incident and compare its contents with a known value before admitting normal traffic. [7]

The problem predates Canis. Souza's study describes a predecessor used to exchange files among financial applications written in Java, COBOL, and PowerBuilder, citing his account and an August 2024 letter. The application that writes a file may exit hours before another application reads it. Souza later built the MIT-licensed, open-source Canis project and published an empirical evaluation of its Java implementation in *Research, Society and Development* on November 30, 2026. The earlier workplace account explains the motivation; the published experiments test the later system. [1] [2] [4]

## Keep the file and its key on different paths

Canis's design changed over time. A 2024 repository description contemplated giving a recipient a private key. In the client-side file-envelope implementation added in 2026, the producer instead creates a fresh AES key for each file, encrypts the file locally with AES-GCM, and wraps the file key with an RSA public key fetched from Canis. It writes the encrypted envelope to shared storage and exits. Later, a recipient sends the wrapped key to Canis, receives the recovered AES key over an authenticated connection, and decrypts the file locally. Canis retains the RSA private key; it does not handle the file contents. [1] [2] [3] [4]

That lets a recipient work without the producer process or a copy of the service's RSA private key. It also places recovery on a critical path. The key service must be reachable, the recipient must have valid credentials, and operators must retain the encrypted key database with the master key that protects it. Backing up only the file envelopes leaves the organization with ciphertext it may never read again. [1] [7]

## Admission grants broad access

Canis uses mutual TLS and application login, but every admitted client can request operations under every stored key name. An application admitted for billing can request recovery under a payroll key in the same deployment. The project's threat model calls this a shared trust domain: service names identify keys; they do not define permissions. It assumes trusted host administrators, deployment automation, and corporate identity systems. Separate deployments provide a documented way to isolate applications with different access requirements, at the cost of operating and recovering more instances. [5]

Souza tested the boundary. An invalid password was rejected. A second admitted identity recovered material under another service's key, including in a case with a distinct valid client certificate. Those results confirm the documented access model; they do not show a bypass of a per-key policy, because Canis has no such policy. An organization using one instance has to be comfortable granting that scope to every client it admits. [1] [5]

The envelope has limits too. In the study, changing an AES-GCM authentication tag caused decryption to fail, while replaying an intact envelope succeeded. A valid tag checks that encrypted content has not changed; it does not identify who published the file or tell a recipient whether it has processed the file before. A payment importer, for example, still needs its own sender checks and a way to reject duplicate jobs. [1]

## What the experiments established

The study ran separate producer, key-service, and delayed-recipient processes and checked recovered synthetic files byte for byte. Its twenty measured baseline runs verified all 2,000 files. The producer could finish before the recipient started, which directly tests the handoff Canis was built to support. The local workloads cannot establish production availability or maximum throughput. The lower reported rates in delayed runs include scheduled waiting time. [1]

The paired transport runs compared the supported mutual-TLS workflow with a loopback-only research fixture. Their end-to-end timings also include connection setup, login, and other workflow differences, so they cannot isolate the cost of TLS cryptography. The study also tested selected faults: a running process could continue some work with key material already in memory after a key-file change, while an invalid restart refused to proceed. Restoring the matching database and master key made an older encrypted file readable again. None of those tests establishes what survives an untested storage power loss or a long service outage. [1] [7]

The operational runbook starts by stopping Canis and preserving the failed database, key file, logs, and recovery candidates. Operators then find a verified database and its matching master key, restore the pair with restricted access, and start the service while application traffic remains blocked. Only a successful decryption of a pre-incident test envelope clears the restore. Canis offers no automatic failover or distributed recovery, and the runbook says sudden power-loss behavior must be validated on the actual storage layout. Deployment and incident drills have to cover that work. [7]

## Turn protection requirements into checks

Brazil's LGPD requires technical and administrative measures against unauthorized access and accidental or unlawful loss of personal data. Article 46 calls for those measures from design through operation. The GDPR's Article 32 names encryption, the ability to restore access after an incident, and regular testing among measures appropriate to the risk; NIST's key-management guidance covers protecting and recovering cryptographic material. None of these sources prescribes Canis or certifies a deployment because one test passed. [6] [8] [9]

For this design, the useful checks are specific: can a delayed recipient recover an old file after the producer exits, can an admitted client recover data under another service's key, and can operators restore yesterday's file from protected backups? Souza's study answers the first two under its test conditions. The runbook gives operators a procedure for the third. Anyone deploying Canis still has to decide whether its shared key namespace fits their applications, add producer and replay controls where the workflow needs them, and rehearse recovery against their own storage and backups. [1] [5] [7]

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
