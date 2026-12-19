# InfoQ article draft: Canis

Dec 19, 2026

**Working title:** Fail Closed by Default: Lessons from Building a Small Key-Recovery Service in Modern Java

**Key takeaways**

- Envelope encryption lets a central service hold private keys without ever seeing file contents. Only a 256-bit data key crosses the wire.
- Binding authorization to the verified mTLS certificate Common Name gives per-service key ownership without an access-control database.
- A small service can detect tampering and torn writes on its own storage file, but it then has to choose availability or integrity. CANIS chooses integrity and stops.
- Sealed interfaces, records, pattern matching and virtual threads make a hand-written protocol server shorter and easier to audit in Java 25.
- The hardest documentation in a security service is the list of what it does not protect against.

## The problem: exchanging encrypted files without sharing keys

Many internal systems still move data as files. A batch job writes a report, an export lands on a network share, and another service picks it up hours later. The producer and the consumer rarely run at the same time, and the storage between them is often more widely readable than either service.

Encrypting those files is the obvious answer, but it moves the problem to key management. If the producer and consumer share a symmetric key, every new pair of services needs a new secret to distribute and rotate. If each consumer holds its own RSA private key, that key now lives on every consumer host, in every container image, and in every backup of those hosts.

CANIS is an open-source Java service and client library built for this situation. Its README describes it as a “key-recovery service and client for asynchronous encrypted-file exchange between Java services.” A producer fetches a consumer’s public key, encrypts the file locally, and writes it to shared storage. The consumer later asks CANIS to unwrap the file’s data key. The private key never leaves the server, and the file contents never reach it.

The project states its scope explicitly. It targets single-organization networks with trusted host administrators and corporate PKI. It is not a cloud KMS, an HSM, a multi-tenant service or a Vault replacement. That scope shapes almost every decision described below, and it is the first lesson: a security service is easier to reason about when its non-goals are written down before its features.

The rest of this article follows how the design answers four questions. How are files encrypted so that the server never sees them? How does the server know which caller may use which key? How does it protect its own key database? And what does it do when it can no longer trust that database?

## Architecture: the server unwraps keys, clients handle files

CANIS splits the work so that each party handles only what it must. Clients do all bulk cryptography. The server holds RSA private keys and performs one private-key operation: unwrapping a small data key.

```mermaid
flowchart LR
    P["Producer service<br/>Encrypts the file locally<br/>AES-256-GCM + RSA-OAEP"]
    S["Shared storage<br/>CANISHYB1 envelopes<br/>No plaintext, no keys"]
    C["Consumer service<br/>Asks CANIS to unwrap the key<br/>Decrypts the file locally"]
    subgraph CANIS["CANIS server"]
        T["TLS 1.3 listener<br/>Mutual TLS; a client certificate is required"]
        A["LoginAuthenticator<br/>Password check; certificate CN becomes identity"]
        H["ClientHandler<br/>Sealed commands; the CN must own the key"]
        K["KeyValueStore<br/>RSA-2048 key pairs; private keys never returned<br/>db.dat sealed with AES-GCM under the master key"]
        T --> A --> H --> K
    end
    P -- "write envelope" --> S
    S -- "read envelope" --> C
    P -- "|get consumer-name → public key" --> CANIS
    C -- "|decrypt wrapped key → data key" --> CANIS
```

*Figure: File contents stay with the clients; CANIS only unwraps data keys.*

The producer and consumer never talk to each other directly. They share an envelope on storage and a server that both trust.

A complete exchange takes four steps:

1. The consumer registers once with `|set <name>`. The server generates an RSA-2048 key pair and stores it.
2. The producer calls `|get <name>` and receives the consumer’s public key as Base64-encoded X.509 SubjectPublicKeyInfo.
3. The producer generates a fresh AES-256 key, encrypts the file with AES-GCM, wraps the AES key with RSA-OAEP, and writes a `CANISHYB1` envelope to storage.
4. The consumer reads the envelope, sends only the wrapped key with `|decrypt`, receives the AES key, and decrypts the file locally.

The server’s exposure is therefore bounded by key size, not file size. With RSA-2048, a wrapped key is 256 bytes, whatever the size of the file it protects.

The transport is a custom protocol called CANISP/1. Commands are single lines that start with `|` and end with a newline. Responses carry a 4-byte signed length prefix followed by UTF-8 bytes. The documentation calls it “Redis-inspired” but explicitly not RESP-compatible. Both sides cap a command or response at 1 MiB, and both use 30-second socket timeouts.

Applications are expected to use the Java client library, `JpawClient`, rather than speak CANISP directly. The client owns command formatting, response parsing, size limits and the envelope format.

## Implementation: five decisions in the code

The server is about 2,200 lines of Java 25 with SLF4J and Logback as its only runtime dependencies, and the client library is about 800 lines. The size makes it practical to examine each decision in isolation. The listings below are taken from the repository and shortened where marked.

### 1. Envelope encryption with explicit OAEP parameters

The client’s `EnvelopeCryptographer` builds the `CANISHYB1` envelope. Each file gets a new AES-256 key and a random 12-byte nonce. The AES key is then wrapped with the recipient’s RSA public key.

```java
private static final OAEPParameterSpec RSA_OAEP_PARAMETER_SPEC =
        new OAEPParameterSpec("SHA-256", "MGF1", MGF1ParameterSpec.SHA256, PSource.PSpecified.DEFAULT);

private static byte[] encryptHybridEnvelope(byte[] plaintext, PublicKey publicKey)
        throws GeneralSecurityException, IOException {
    SecretKey dataKey = generateDataEncryptionKey();          // AES-256
    byte[] nonce = new byte[GCM_NONCE_LENGTH_BYTES];          // 12 bytes
    SECURE_RANDOM.nextBytes(nonce);

    Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
    cipher.init(Cipher.ENCRYPT_MODE, dataKey, new GCMParameterSpec(128, nonce));
    byte[] ciphertextWithTag = cipher.doFinal(plaintext);
    // ... split ciphertext and 16-byte tag ...
    byte[] encryptedDataKey = encryptDataKey(dataKey.getEncoded(), publicKey);

    // magic | 4 x int32 lengths | wrapped key | nonce | ciphertext | tag
    envelope.write(HYBRID_ENVELOPE_MAGIC);                    // "CANISHYB1"
    envelope.writeInt(encryptedDataKey.length);
    // ...
}
```

The OAEP parameters are passed explicitly rather than relying on the transformation name. In the JDK’s SunJCE provider, `RSA/ECB/OAEPWithSHA-256AndMGF1Padding` uses SHA-256 for the main digest but SHA-1 for MGF1 unless told otherwise. Other providers and languages often default to SHA-256 for both. Pinning the parameter spec makes the envelope format independent of provider defaults, which matters once a non-Java consumer needs to read it.

On the read side, the parser checks every length field before allocating anything. The nonce must be 12 bytes, the tag 16 bytes, and the declared lengths must sum exactly to the envelope size. A truncated or padded file is rejected before any cryptography runs.

```java
long headerLength = HYBRID_ENVELOPE_MAGIC.length + (4L * Integer.BYTES);
long expectedLength = headerLength + encryptedDataKeyLength + nonceLength + ciphertextLength + tagLength;
if (expectedLength != envelopeLength) {
    throw new IOException("Invalid hybrid envelope: length fields do not match payload.");
}
```

The arithmetic uses `long` so that four attacker-controlled `int` lengths cannot overflow into a value that matches. Decryption takes a small functional interface, `DataKeyDecryptor`, instead of a CANIS connection. The envelope code therefore has no network dependency and can be tested with a local private key.

### 2. A protocol modelled as a sealed type

CANISP has six commands. The server parses each line once into a sealed hierarchy of records, then dispatches with an exhaustive `switch`.

```java
public sealed interface Command {
    record Version() implements Command {}
    record Health() implements Command {}
    record Add(String serviceName) implements Command {}
    record Get(String serviceName) implements Command {}
    record Decrypt(String payload) implements Command {}
    record Delete(String serviceName) implements Command {}
    record Unknown() implements Command {}

    static Command parse(String input) {
        return switch (input) {
            case VERSION -> new Version();
            case HEALTH -> new Health();
            case String s when s.startsWith(ADD) -> new Add(extractArg(s, ADD));
            // ...
            case null, default -> new Unknown();
        };
    }
}
```

```java
switch (command) {
    case Command.Version() -> getProtocolVersion(out, remoteAddress);
    case Command.Health() -> healthCheck(out, remoteAddress);
    case Command.Add(var serviceName) -> handleAdd(serviceName, out, remoteAddress);
    case Command.Get(var serviceName) -> handleGet(serviceName, out, remoteAddress);
    case Command.Decrypt(var payload) -> handleDecrypt(payload, out, remoteAddress);
    case Command.Delete(var serviceName) -> handleDelete(serviceName, out, remoteAddress);
    case Command.Unknown() -> invalidCommand(out, remoteAddress);
}
```

The benefit is not brevity. Because the switch has no `default`, adding a command without a handler is a compile error. The same applies to the audit mapping from command to operation, which is a second exhaustive switch. In a security service, a command that silently falls through to a generic path is a defect, and the compiler now rules it out.

Line reading is also bounded. `BufferedReader.readLine()` buffers until it sees a newline, so a client that never sends one can grow the server’s heap without limit. `BoundedLineReader` reads character by character and throws once a line exceeds 1,048,576 characters. Both the login line and every command go through it.

### 3. Identity from the certificate, not the request

Every connection uses TLS 1.3 with client authentication required. `TlsCipherPolicy` restricts the session to three TLS 1.3 suites and refuses to start if the provider enables none of them. After the handshake, the client sends a `|login user:password` line.

The password proves the caller is an approved application. The certificate decides which application it is. On a successful password check, `LoginAuthenticator` extracts the Common Name from the verified peer certificate and validates it against the same rule used for key names, `[A-Za-z0-9._-]{1,128}`.

```java
if (isCredentialValid(username, password)) {
    String cn;
    try {
        cn = extractClientCn(socket);
        if (!ServiceNameValidator.isValid(cn)) {
            throw new IllegalArgumentException("Invalid client certificate CN");
        }
    } catch (Exception e) {
        // audit and reject
        return Optional.empty();
    }
    return Optional.of(cn);   // becomes the session's serviceIdentity
}
```

The handler then applies a single rule to `|set`, `|decrypt` and `|del`: the requested service name must equal the session’s CN.

```java
private boolean rejectIfUnauthorized(String serviceName, Operation operation, /* ... */) {
    if (!serviceName.equals(serviceIdentity)) {
        AuditEvent.commandRejected(serviceIdentity, operation, serviceName, remoteAddress,
                FailureCategory.UNAUTHORIZED);
        sendResponse(out, UNAUTHORIZED.wireMessage());
        return true;
    }
    return false;
}
```

`|get` is deliberately exempt. A producer must be able to fetch any consumer’s public key, and a public key grants nothing beyond the ability to encrypt for that consumer.

This rule arrived late. Earlier documentation described a single shared trust domain in which any authenticated client could decrypt with any key. The commit that introduced CN binding changed no storage schema, because the key name already was the service name. Aligning the key namespace with the certificate namespace turned authorization into a string comparison. The cost is that the PKI now carries authorization weight: whoever can issue a certificate with a given CN can use that service’s private key.

### 4. A key database that fails closed

The server stores all key pairs in one file, `db.dat`. Its contents are serialized in a `CANISDB1` binary format, then sealed with AES-GCM under a master key read from the file named by `CANIS_SECRET_KEY`.

The master key loader is mostly checks. It rejects symlinks and reads with `NOFOLLOW_LINKS`. It requires a regular file of at most 256 bytes that decodes to a 16, 24 or 32-byte AES key. On POSIX systems the file must be owned by the process user with no group or other permissions, and its parent directory must not be group- or world-writable. On Windows, equivalent ACL rules apply. The loader reads attributes before and after reading the content and fails if the file changed in between. Any failure stops startup with a fixed category such as `unsafe_permissions` or `invalid_format`.

The database itself is verified on every connection and every command. The store remembers the SHA-256 digest and filesystem key of the file it last read or wrote. `ensureHealthy()` reads the file again and compares both.

```java
public void ensureHealthy() {
    lock.readLock().lock();
    try {
        if (!healthy) {
            throw new IllegalStateException("CANIS database unavailable; recovery required");
        }
        byte[] current = readDatabase();
        if (!MessageDigest.isEqual(expectedDigest, digest(current))
                || (expectedFileKey != null && !expectedFileKey.equals(fileKey()))) {
            fail("changed_database");   // sets healthy = false and throws
        }
    } catch (IOException | SecurityException e) {
        fail("missing_or_unreadable_database");
    } finally {
        lock.readLock().unlock();
    }
}
```

Once `healthy` is false it never becomes true again in that process. The connection handler catches the resulting `IllegalStateException` and stops the TLS listener. An operator must investigate and restart.

Writes follow a staged protocol designed so that a crash leaves evidence rather than a silently empty store:

1. Serialize and encrypt the whole store, write it to a temporary file in the same directory, and call `force(true)`.
2. Create an empty `db.dat.canis-recovery` file, which fails if one already exists.
3. Atomically move the current `db.dat` over that recovery file.
4. Atomically move the temporary file to `db.dat`.
5. Record the new digest and delete the recovery file.

If the process dies between steps 2 and 5, a recovery file remains. Both normal startup and `--init-db` refuse to run while it exists. The project documentation is candid about the limits: the two moves are not one transaction, directory metadata is not forced, and crash behavior must be validated per filesystem. A missing database is never recreated automatically, because an empty store would make every existing envelope permanently unreadable.

### 5. Virtual threads, one lock and fixed errors

The accept loop hands each socket to `Executors.newVirtualThreadPerTaskExecutor()`. Each connection is a straightforward blocking loop of read, execute and respond, with no callback or reactive layer. With virtual threads, a slow or idle client parks its thread cheaply until the 30-second read timeout closes it.

Shared state sits behind one `ReentrantReadWriteLock` in `KeyValueStore`. Reads, health checks and decryptions take the read lock. Creating or deleting a key takes the write lock and rewrites the entire file. This is a whole-database design: correct and simple, at the cost of write latency that grows with the store.

Error handling follows one rule: nothing variable reaches the wire. Responses come from a fixed `ProtocolError` enum, such as `ERROR: Decryption failed` or `ERROR: Service temporarily unavailable`. Exception messages, paths and payloads never do. The `io.canis.audit` logger records operations as fixed-vocabulary fields: event type, operation, result, identity, validated key name, failure category and remote IP. A failed decryption tells the caller that it failed, not whether the padding, the key or the input format was wrong. That denies an attacker a decryption oracle, and it moves diagnosis into the audit log.

## Alternatives and trade-offs

Each decision in CANIS gives something up. The table summarizes the main ones; the paragraphs after it discuss the three with the widest consequences.

| Decision | What CANIS does | Main alternative | What CANIS gives up |
| --- | --- | --- | --- |
| Where private keys live | One server holds them; clients send wrapped data keys | Each consumer holds its own private key | A central, online dependency for every decryption |
| Authorization | Requested key name must equal the mTLS certificate CN | ACL table mapping identities to keys | Sharing a key between services, and any authorization not expressible as one CN |
| Shared credential | One configured username and password for all clients | Per-client credentials, or certificate-only auth | Revoking one client by password; the certificate is the real revocation point |
| Wire protocol | Custom line protocol over raw TLS | HTTPS with JSON, or gRPC | Off-the-shelf tooling, proxies and observability |
| Storage | Whole-file encrypted database, rewritten on each change | Embedded database or external store | Write throughput as the store grows; the documented cap is 256 MiB |
| Integrity monitoring | Re-read and hash the database on each connection and command | Check at startup only | Per-request I/O that grows with database size |
| Failure mode | Stop serving on any storage doubt | Degrade to read-only, or keep serving from memory | Availability; one integrity fault takes the service down |
| Concurrency | Virtual thread per connection, one read-write lock | Event loop or reactive I/O | Nothing significant at this scale; code stays sequential |

### A central service versus keys on every consumer

The simplest alternative to CANIS is to give each consumer an RSA key pair and publish the public halves. That removes the online dependency: files can be decrypted with the server down. It also spreads private keys across every consumer host and its backups. CANIS trades availability for a smaller footprint of private keys, and accepts that the server becomes a component that must be backed up, monitored and recovered.

The same reasoning explains why the server never returns a private key. Even an authenticated owner cannot export its key. A compromised consumer can still ask CANIS to unwrap keys for its own CN while the compromise lasts, but it cannot carry the key away for later use. Every use is also audited.

### A custom protocol versus HTTP

A line protocol over TLS is easy to implement and to reason about, which suits a small attack surface. It also costs the ecosystem that comes with HTTP: load balancers, API gateways, standard health probes, and tracing. The project offsets part of this with an official client library and a `|health` command. Teams that need to front the service with standard infrastructure would feel this choice most.

### Build versus adopt

Managed key services and secret managers with encrypt and decrypt APIs already exist, and many organizations run one. CANIS’s documentation does not compare itself with specific products. It places itself below them in scope: a single-organization service for a single workflow, with operational recovery left to the operator. Whether building such a service is justified depends on constraints the code cannot show, such as network isolation requirements or the cost of adopting an existing platform. The article should not claim more than that without input from the team.

## Lessons for experienced engineers

**Write the threat model before the feature list.** CANIS’s most useful document lists what it does not defend against: a compromised OS, root access, memory extraction, multi-tenant use. Each exclusion removed a class of features, such as HSM integration or tenant isolation. That kept the code small enough to review in an afternoon.

**Let one namespace do two jobs when it can.** Making the key name equal the certificate CN turned authorization into `serviceName.equals(serviceIdentity)`. No ACL table, migration or admin API was needed. The cost is coupling: key rotation now involves certificate issuance, and the PKI becomes part of the authorization system. The threat model documents both rotation paths because the coupling makes them non-obvious.

**Pin cryptographic parameters in code, not in transformation strings.** The OAEP digest default is a classic interoperability trap in the JCA. A format that will outlive its first implementation should name every parameter explicitly, and the envelope should carry a version marker. CANIS uses `CANISHYB1`, `CANISDB1` and `CANISGCM1` for this.

**Decide what “cannot verify” means before it happens.** Many services treat a missing data file as a first run and create an empty one. For a key store, that choice silently turns every existing ciphertext into noise. CANIS separates initialization into an explicit `--init-db` command that refuses to overwrite, and treats a missing or changed database as an incident. Integrity-first services should make that decision explicitly, and document the operator runbook that follows from it.

**Let the compiler enforce protocol completeness.** A sealed command hierarchy plus pattern-matching switches without `default` means a new command cannot ship without a handler and an audit mapping. That is a cheap guarantee, and it reads better than a visitor pattern.

**Fixed error vocabularies serve two audiences.** Clients get messages that leak nothing. Operators get stable categories they can alert on. Each new failure path has to choose a category, which forces a small design conversation that free-form messages skip.

**Test the lifecycle of background tasks, not only their logic.** The per-IP rate limiter schedules its cleanup task inside a try-with-resources block:

```java
static {
    try (ScheduledExecutorService cleaner = Executors.newSingleThreadScheduledExecutor(/* daemon */)) {
        cleaner.scheduleAtFixedRate(RateLimiter::cleanup, 1, 1, TimeUnit.MINUTES);
    }
}
```

Since JDK 19, `ExecutorService` is `AutoCloseable`, and `close()` shuts the executor down. A `ScheduledThreadPoolExecutor` cancels periodic tasks on shutdown by default, so the cleanup never runs. A minimal reproduction on JDK 25 confirms that a task scheduled this way runs zero times. The limiter still enforces its limit; only stale entries are never evicted. In a closed corporate network the map is bounded by the number of client IPs, so the practical impact is small, but the pattern is easy to copy into code where it matters. *(Development team to confirm; see the final section.)*

**Keep the documentation under the same review as the code.** The authorization change and the audit schema both landed with updated reference documents, yet some older documents still describe the previous behavior. In a security service, readers act on the documentation. Doc drift there is a correctness problem, not a cosmetic one.

## Conclusion

CANIS is a narrow service: it unwraps data keys for encrypted files exchanged between Java services inside one organization. Its design keeps file contents on the clients and private keys on the server. Authorization comes from the client certificate, and on any doubt about its own storage the service stops instead of guessing.

None of these techniques is new. Envelope encryption, mTLS identity, atomic file replacement and fixed error codes are all well understood. What the project shows is how they combine under an explicit threat model, and how modern Java features can make a small security service easier to audit. Sealed types, records, pattern matching and virtual threads each remove a category of boilerplate in which bugs hide.

The open questions are operational rather than cryptographic: how the whole-file store behaves as it grows, how teams handle certificate-coupled key rotation, and whether fail-closed availability suits their recovery objectives. Those answers depend on deployment experience, which the next section asks the team to supply.

## Items requiring confirmation from the development team

This draft is based on the repository at commit `31b2067` (14 Dec 2026). The approved InfoQ proposal was not available, so the outline was built from the code and docs and should be checked against the proposal. The draft contains no benchmarks, production figures or adoption claims. Any that are added must come from the team.

| # | Topic | What the repository shows | Needed from the team |
| --- | --- | --- | --- |
| 1 | Outline and title | No proposal file in the repo | Confirm the section order, title and target length against the approved proposal |
| 2 | Authorization model | `README.md` says any authenticated client may operate on any key. `threat-model.md` and `ClientHandler` bind `set`, `decrypt` and `del` to the certificate CN (commit `ed8c202`) | Confirm CN binding is the intended model and update the README before publication |
| 3 | Audit log format | `audit-schema.md` specifies JSON lines with `schemaVersion`. `AuditEvent` emits `key=value` text. The schema matrix omits the `unauthorized` category | Confirm which is current; the article avoids naming the format until resolved |
| 4 | Rate-limiter cleanup | The cleanup task is cancelled when its try-with-resources block closes the scheduler. A JDK 25 reproduction ran the task zero times | Confirm and decide: fix before publication, or keep the lesson as written |
| 5 | Motivation and alternatives | No record of why the team built CANIS rather than adopting an existing key service | Supply the real constraints (network isolation, cost, policy) for the “Build versus adopt” section |
| 6 | Deployment experience | Version `0.1.1-SNAPSHOT`; the protocol doc says breaking changes are allowed before the first production release | State maturity and any real deployments; supply measured numbers only if they exist |
| 7 | Performance of the whole-file store | Every command re-reads and hashes `db.dat`; every write rewrites it; cap is 256 MiB. No measurements in the repo | Provide measured latency vs. store size if you want the trade-off quantified |
| 8 | Password comparison | `LoginAuthenticator` compares with `String.equals`; key comparisons use `MessageDigest.isEqual` | Confirm whether a constant-time comparison was considered |
| 9 | Crash durability | Recorded validation is a process-crash drill on Windows NTFS (30 Nov 2026) plus POSIX CI failure cases; no power-loss validation | Confirm the article’s description of durability limits is accurate |
| 10 | Algorithm choices | RSA-2048 key pairs, AES-256 data keys, master key AES-128/192/256 | Give the rationale for RSA-2048, and whether larger keys or other algorithms are planned |
| 11 | Project naming | Server package `io.canis`, client package `io.canis.jpaw`, client class `JpawClient` | Confirm how the article should name the project and the client library |
