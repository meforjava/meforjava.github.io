---
title: "Tiago Souza and the Encrypted File Handoff"
date: "2025-09-26"
excerpt: "Tiago Souza turned a practical file-exchange problem into a way for companies to keep sensitive data encrypted, recoverable, and under deliberate key custody."
category: "security"
type: "article"
author: "Tech Chain Editorial"
draft: false
---

*How Souza's approach to delayed file recovery helps companies protect data without making the application that created it responsible for every later reader.*

Tiago Souza recognized a security problem that begins after encryption succeeds. A company can protect a file from outsiders and still leave its intended recipient unable to open it. Consider an overnight transaction export: one application writes the encrypted file and exits; another needs to process it in the morning. The handoff succeeds only if the second application can recover the right key without inheriting a copy of the producer's long-lived private key. Souza's contribution is to make that separation an explicit part of the workflow. [4][5]

Souza's later study traces the question to a predecessor file-exchange mechanism reportedly used among financial applications written in Java, COBOL, and PowerBuilder. That workplace setting helps explain why the problem matters: business processes often outlive the application process that produced their input. The pressure to protect those handoffs is broader than one organization. Verizon's Data Breach Investigations Report found third-party involvement in 30% of the breaches in its dataset. Brazil's LGPD calls for safeguards against unauthorized access and accidental or unlawful loss of personal data; the EU's GDPR identifies encryption and timely restoration of access among measures that may be appropriate to a given risk. These are separate concerns, but together they make both secrecy and recoverability engineering questions. [1][2][3][5]

**How can a company let a later application read an encrypted file without distributing the private key that protects it?** Souza's answer assigns different jobs to the producer, shared storage, recipient, and key service. The producer asks CANIS for the registered RSA public key through `get`, encrypts the file locally with a fresh AES key, and wraps that file key with the public key. It then publishes the encrypted envelope to shared storage. The `get` response includes the public key but no private key; the RSA private key stays on the server. [5][8]

## Why recoverability is part of protection

The recipient may start after the producer has stopped. It reads the encrypted envelope, sends the wrapped file key to CANIS, and receives the recovered AES key over an authenticated, TLS-protected connection. It decrypts the file locally. The file itself stays outside the key service, and the private RSA key never needs to be copied into either application. This is the useful ingenuity of Souza's design: the producer and recipient need not be online together, while the long-lived private key remains under one organization's custody. [5][8]

For a company, that separation can simplify a difficult handoff. Shared storage can retain ciphertext without becoming a key store. Application teams can schedule producers and consumers independently. Key-service operators can manage recovery material separately from the files it unlocks. NIST's key-management guidance treats availability and recovery of key material as part of continuity planning. A backup that preserves encrypted files but loses their matching keys preserves bytes, not the ability to resume work. [5][6][7]

Souza's approach also concentrates responsibility. The organization must protect the service host, its encrypted key database, its master key, and the credentials used to reach it. Recovery planning must preserve the database and matching master key as a usable pair while controlling access to each. The business value is more specific than a general promise of secure storage: later decryption remains possible under a defined custody and operating model. [5][6][7]

## Where Souza draws the trust boundary

CANIS is designed for organization-managed corporate environments. Its model trusts host administrators, deployment automation, service accounts, and corporate identity systems. Clients use mutual TLS with corporate certificates, authenticate to the service, and connect through restricted networks. Once admitted, they share access to stored key names. A service name identifies cryptographic material; it does not grant one application exclusive permission to use that key. Souza's design makes this a choice about which applications belong in the same trust domain. If payroll and billing require separate authorization domains, the documented approach is to operate separate CANIS deployments. [5][7][8]

This boundary matters because keeping a private key on the server does not, by itself, decide which admitted client may request recovery under it. A company has to align client admission with its own data-sharing policy and protect the shared namespace accordingly. The same care applies to continuity: loss of the key service can delay a recipient even when the encrypted file is intact. These are operational trade-offs of centralized custody. [6][7][8]

The merit of Souza's work lies in how directly it addresses a company's real constraint. He took a familiar file-exchange problem and treated confidentiality, delayed access, and key custody as one design question. The resulting division of labor lets a company ask concrete questions: who can publish a file, who may enter the recovery domain, and can the matching keys still be recovered when the producer is gone? Answering those questions is how encrypted data remains useful to the people authorized to depend on it. [5][7]

*Editorial source check, December 2026: This account describes the shared-access CANIS revision examined in [5]. The project's [current threat model](https://github.com/metiago/canis/blob/master/docs/threat-model.md) documents certificate-bound key permissions, so its present access rules differ from those described here.*

## References

1. Verizon, [2025 Data Breach Investigations Report announcement](https://www.verizon.com/about/news/2025-data-breach-investigations-report), April 23, 2025. The third-party figure describes breaches in Verizon's dataset.
2. Brazil, [Lei Geral de Proteção de Dados Pessoais, Law No. 13,709](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), especially Article 46.
3. European Parliament and Council, [Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), especially Article 32.
4. Tiago Souza, [CANIS project](https://github.com/metiago/canis).
5. Tiago Ribeiro de Souza, [Asynchronous encrypted file exchange and key recovery under shared trust: An empirical evaluation](https://rsdjournal.org/rsd/article/view/52240), *Research, Society and Development* 15, no. 11 (November 2026). This study examines a shared-access CANIS revision and reports the predecessor account.
6. National Institute of Standards and Technology, [SP 800-57 Part 1 Rev. 5, Recommendation for Key Management](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final), May 2020, especially Sections 8 and 9.
7. CANIS project, [Threat Model](https://github.com/metiago/canis/blob/9b01048256a5bfe260aebfe0429f521282f6f475/docs/threat-model.md), shared-access revision.
8. CANIS project, [CANISP Protocol](https://github.com/metiago/canis/blob/9b01048256a5bfe260aebfe0429f521282f6f475/docs/canisp-protocol.md), same revision.
