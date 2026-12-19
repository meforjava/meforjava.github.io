*Information Security / Technical article*

# CANIS: Managing Cryptographic Keys for Secure File Exchange in Distributed Systems

Encrypting a file is a relatively well-understood operation. Managing the cryptographic keys that allow independently operating systems to exchange and recover that file introduces a different class of architectural and operational challenges.

**Tech Chain Editorial**

Consider a financial institution operating three independent services: one responsible for processing transactions, another for reconciliation, and a third for regulatory reporting. Each produces and consumes files containing sensitive information. These files may pass through shared storage, internal networks, and automated processing pipelines before reaching their intended destinations.

Encrypting the files before publication reduces the exposure of sensitive information, but it leaves several questions unanswered. How does a producer obtain the recipient's public key? Where should private keys reside? What happens when a key is lost, replaced, or becomes unavailable?

These questions concern the architecture of the distributed system rather than the encryption algorithm alone.

CANIS, an open-source Java project developed by software engineer Tiago Souza, approaches this problem by separating file encryption from cryptographic key management. Applications perform encryption locally, while a dedicated service manages the asymmetric keys required to support asynchronous file exchange.

The architectural benefit is a separation of responsibilities. The corresponding trade-off is that access to cryptographic material becomes dependent on a shared infrastructure component.

## From financial systems to a key management architecture

The origins of CANIS date back to 2017, when Souza began conducting independent research into information security, motivated by data breaches involving sensitive information, particularly in the banking sector.

His professional experience developing software for banks and financial institutions provided a practical perspective on the problem. Organizations were handling substantial volumes of confidential information while facing the costs and technical complexity associated with implementing appropriate security mechanisms.

The regulatory environment reinforced these concerns in 2018, when the European Union's General Data Protection Regulation (GDPR) became applicable and Brazil enacted its General Data Protection Law (LGPD).

According to Souza, one of the principal challenges was not identifying cryptographic techniques, but translating research into software that could address enterprise integration requirements.

The choice of Java reflected this background. Its established presence in banking and payment systems, together with its security ecosystem, provided a foundation for developing a solution that could integrate with existing applications.

The first version of CANIS was developed and released as open-source software in 2018. Souza reports that some companies subsequently used the software in their own environments. As the project evolved into its second version, he initiated a software registration process with Brazil's National Institute of Industrial Property (INPI) in 2020.

The project emerged from a distinction that remains relevant in contemporary distributed architectures: implementing encryption is not equivalent to designing a system for managing encrypted information.

## Separating file encryption from key management

A straightforward approach to encrypted file exchange is to distribute cryptographic keys directly to participating applications. This can be manageable when only two services are involved, but additional integrations introduce more configuration, key storage, and lifecycle-management responsibilities.

CANIS adopts a client-server architecture in which cryptographic key pairs are managed by a dedicated service, while file encryption and decryption take place within the participating applications.

The project's [CANISP protocol documentation](https://github.com/metiago/canis/blob/master/docs/canisp-protocol.md) describes a hybrid encryption model that combines symmetric and asymmetric cryptography.

The producing application retrieves the public key associated with the intended recipient. The Java client generates an AES key, encrypts the file using AES-GCM, and protects that AES key with the recipient's RSA public key. The encrypted contents and associated cryptographic information are stored in a file envelope identified as `CANISHYB1`.

The resulting file can be published to shared storage without requiring the storage infrastructure to process its plaintext contents.

When a consuming application retrieves the encrypted file, it requests recovery of the protected AES key from CANIS. The server performs the corresponding private-key operation, allowing the application to decrypt the file locally.

This separation matters because the key management service does not need to receive the entire document, transaction report, or dataset being exchanged. Its responsibility is the cryptographic material required to recover that information.

It also allows producers and consumers to operate asynchronously. The receiving application does not need to be running when the producing application publishes an encrypted file.

However, this does not eliminate infrastructure dependencies. A producer needs access to the appropriate public key, and a consumer needs access to the corresponding key recovery operation. An unavailable key management service can therefore delay processing even when the encrypted files remain accessible.

## A dedicated protocol makes cryptography an integration concern

During the development of CANIS, Souza identified that file encryption alone would not provide a complete solution. Participating applications also needed a consistent mechanism for communicating with the key management service.

This requirement led to CANISP, the project's internal communication protocol.

The documented implementation, `CANISP/1`, uses a TCP request-response model with text commands and length-prefixed responses. Its design draws inspiration from Redis-style communication without implementing the Redis Serialization Protocol.

The protocol exposes operations for generating cryptographic key pairs, retrieving public keys, recovering encrypted key material, and deleting registered keys. Applications can interact with these operations through the project's Java client, `JpawClient`, rather than implementing the wire protocol independently.

The current development version requires mutual authentication through TLS 1.3, followed by application-level credential verification. Communication limits, input validation, and controlled error responses are also part of the documented interface.

Defining a dedicated protocol provides CANIS with an explicit contract between the service and its clients. It also creates a maintenance obligation that extends beyond the server implementation.

Changes to command behavior, authentication requirements, or message formats can affect independently deployed applications. The project's [versioning documentation](https://github.com/metiago/canis/blob/master/docs/versioning.md) illustrates this distinction: the previously published Java client is incompatible with the current server's mandatory mutual TLS configuration.

The project is currently documented as being in pre-production development, with protocol compatibility guarantees intended to be established by its first production-ready release.

A dedicated protocol can simplify integration by giving applications a consistent interface, but its value ultimately depends on how that interface evolves without disrupting existing systems or access to previously encrypted information.

## Centralizing cryptographic keys changes the trust boundary

Keeping asymmetric private keys inside a dedicated service reduces the need to distribute them across application environments.

That is a meaningful architectural benefit, particularly when applications are deployed independently and maintained by different engineering teams. Each additional location containing private-key material can introduce another set of storage, backup, and access-control responsibilities.

Centralization, however, concentrates responsibility rather than eliminating it.

The CANIS architecture is intended for organization-managed environments. Its security model assumes trusted infrastructure administrators, operating systems, deployment processes, and corporate identity infrastructure.

The project explicitly distinguishes itself from public cloud key management services, hardware security modules (HSMs), and multi-tenant security platforms.

This distinction is important when evaluating its suitability for a particular environment. An authenticated connection establishes that a client has been admitted to the service, but authentication alone does not establish the scope of operations that client should be permitted to perform.

The repository's README and threat-model documentation currently describe different approaches to client-level key authorization. Consequently, an organization evaluating CANIS would need to verify the effective authorization behavior of the specific version being deployed before relying on isolation between applications.

For applications operating under independent security requirements, separate service deployments may be necessary to establish appropriate trust boundaries.

The broader engineering lesson is that encrypted storage, authenticated connections, and centralized key management address different security concerns. None should be treated as a substitute for a clearly defined authorization model.

## Recovery is part of the security architecture

The confidentiality of an encrypted file is valuable only while authorized systems retain the ability to recover its contents.

CANIS maintains its registered key pairs in an encrypted database. A separate AES master key protects the stored cryptographic material, and the service validates the master-key configuration before accepting connections.

The project's [master-key documentation](https://github.com/metiago/canis/blob/master/docs/master-key.md) describes safeguards intended to prevent accidental exposure and unsafe configuration, including checks on file ownership, permissions, and key format.

These mechanisms reduce certain deployment risks, but they cannot protect cryptographic material against every threat. A compromised operating system or privileged administrator remains outside the intended protection boundary.

There is also an availability consequence. If the encrypted key database or its corresponding master key becomes irrecoverable, applications may permanently lose access to previously encrypted files.

The project's [operational recovery runbook](https://github.com/metiago/canis/blob/master/docs/operational-recovery.md) addresses this by requiring verified backups of both components and recommending that recovery be tested against an existing encrypted file.

A service that starts successfully after a restoration has demonstrated only that it can initialize. Recovering a file encrypted before the incident provides stronger evidence that the restored cryptographic material remains usable.

The documentation also acknowledges limitations in filesystem crash durability. Database replacement involves separate filesystem operations, and successful process-crash tests do not establish durability under every power-loss or storage-failure scenario.

These are operational properties that need to be validated against the actual deployment environment.

For an organization handling financial records or other long-lived sensitive information, key retention, backup protection, recovery procedures, and key rotation belong in the architectural design rather than being deferred until an operational incident occurs.

## Evaluate the architecture against the workload and threat model

CANIS occupies a specific architectural space: encrypted file exchange between distributed applications operating within an organization-managed environment.

Its approach is particularly relevant when services exchange sensitive files asynchronously, when plaintext should remain outside shared storage, and when distributing asymmetric private keys among applications would increase operational complexity.

The appropriate evaluation is not limited to whether the software can encrypt and decrypt a file successfully.

Engineering teams should also examine key recovery latency under concurrent demand, application behavior during service interruptions, certificate expiration, authorization boundaries, key rotation, database restoration, and compatibility between independently deployed client and server versions.

Where stronger isolation, hardware-backed key protection, independently enforced access policies, or managed availability guarantees are required, other key management architectures may be more appropriate.

The available project documentation does not establish comparative performance benchmarks or independently verified security guarantees. Those properties would require testing and assessment against explicit organizational requirements.

For Souza, the decision to release CANIS as open source was also an opportunity to share knowledge accumulated through independent research and professional experience. The source code provides developers with a concrete implementation through which to examine the relationship between cryptography, communication protocols, and distributed software architecture.

As cloud computing, artificial intelligence, and cross-platform integrations expand the number of systems handling sensitive information, that relationship becomes increasingly important.

CANIS illustrates why secure file exchange cannot be reduced to the choice of an encryption algorithm. Cryptographic operations must exist within an architecture that defines how applications communicate, where trust is established, how keys are protected, and what happens when infrastructure fails.

Encryption protects the information. Key management determines whether that protection remains usable, recoverable, and appropriate for the systems that depend on it.

## References

1. Tiago Souza, “Behind the Development of CANIS: Technical Challenges and Architectural Decisions,” interview provided for this article.
2. Tiago Souza, [CANIS — Open-Source Key Management Service](https://github.com/metiago/canis), GitHub.
3. CANIS, [CANISP/1 Protocol Reference](https://github.com/metiago/canis/blob/master/docs/canisp-protocol.md).
4. CANIS, [Threat Model](https://github.com/metiago/canis/blob/master/docs/threat-model.md).
5. CANIS, [Java Client Package](https://github.com/metiago/canis/blob/master/docs/client-package.md).
6. CANIS, [Database Master Key](https://github.com/metiago/canis/blob/master/docs/master-key.md).
7. CANIS, [Operational Recovery Runbook](https://github.com/metiago/canis/blob/master/docs/operational-recovery.md).
8. CANIS, [Versioning and Releases](https://github.com/metiago/canis/blob/master/docs/versioning.md).