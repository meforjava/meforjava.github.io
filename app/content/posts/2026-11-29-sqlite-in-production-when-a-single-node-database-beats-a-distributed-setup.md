---
title: "SQLite in production: when a single-node database beats a distributed setup."
date: "2026-11-29"
abstract: "For workloads whose state and writes fit on one host, local transactions avoid a network dependency. The deciding evidence is write contention, recovery time, and the cost of losing a node."
excerpt: "SQLite can be a sound production database when writes are brief, data is local, and recovery objectives permit one active node. Its simplicity stops paying off when contention or availability requirements demand a different topology."
category: "engineering"
author: "Byline pending editorial approval"
draft: false
---

Database replicas, failover, and connection routing solve real problems, but each adds work to operate a service whose data and write load may fit on one machine. The extra nodes may be justified by a recovery requirement. They do not automatically make the service faster or easier to operate. For a small transactional workload, the more consequential question is whether the application actually needs a network boundary between its code and its data.

That is the case for considering SQLite in production. SQLite runs inside the application process and stores its database in a local file. It can remove a database server, remote connection pool, and network request from each query path. But the gain is conditional: the file has one writer at a time, the host is an availability boundary, and someone still has to make and restore backups. **A single-node SQLite deployment wins when the workload can keep its mutable state local and the organization can meet its recovery promises without live replicas.** Once either condition fails, a networked or distributed database may be worth its additional machinery.

## First, be precise about the alternative

“Distributed database” can mean a primary with read replicas, a failover pair, a partitioned cluster, or a system that accepts writes in several regions. Those designs solve different problems. A single PostgreSQL server is a networked client/server database, but it is not a distributed deployment. A primary with replicas can improve recovery and serve some reads elsewhere; it does not necessarily increase write capacity because the primary may still own every write. A partitioned or multi-writer system can distribute writes, but then partition placement and cross-partition operations become part of application design.

This distinction prevents an unfair comparison. SQLite's strongest advantage is not that a database file is intrinsically better than a server. It is that **when code and data already belong on the same host**, embedding the engine eliminates a network hop and a separately operated database service. SQLite's own [guide to appropriate uses][1] recommends a client/server engine when many computers must access the same database directly, while explicitly allowing an application server and its database to reside together even when users reach that server over a network. The topology of *database access*, rather than the existence of web traffic, is the relevant boundary.

For a single-region service with modest updates, this can simplify both performance and correctness. A transaction that changes several related tables stays within one local database. The application need not treat each SQL statement as a remote call that can time out while the server's result is uncertain. That does not make the surrounding business operation atomic: sending an email or charging a card still crosses a separate boundary. It does mean that local relational state can be changed and committed without coordinating with another machine.

## The write lock is the real capacity question

SQLite's write-ahead log mode, or WAL, lets readers continue while a writer appends changes. Readers see a stable snapshot, and checkpoints later transfer committed pages into the main database file. The [WAL documentation][2] is equally clear about the limit: a database file still has only one writer at a time. Adding more application threads does not turn it into a multi-writer database.

Whether that limit matters depends less on total HTTP traffic than on how long writes hold the database. A service that mostly reads and commits short updates may leave the write lock free much of the time. A transaction that waits for an external API, scans a large table before updating it, or performs a long batch job can make unrelated writes queue. A configured busy timeout lets a connection wait for a lock; it cannot create additional write capacity. SQLite documents `SQLITE_BUSY` behavior [during transactions][3] and the [busy timeout][4].

The production test is therefore concrete. Measure write arrival rate, transaction duration, time waiting for the writer, `SQLITE_BUSY` errors, and tail latency under bursts. Test with the same indexes, durability settings, storage, and connection behavior expected in service. Keep network calls outside write transactions and split large updates where the business rules permit. If lock wait becomes a material part of the request deadline after those changes, the single-writer design is becoming an architectural constraint. A benchmark of isolated `SELECT` statements would not reveal it.

WAL adds another operational signal. A long-lived reader can prevent a checkpoint from completing, allowing the WAL file to grow and making reads slower. SQLite calls this [checkpoint starvation][2]. Watch WAL size and checkpoint progress, and investigate transactions that keep snapshots open. It is a manageable failure mode, but it is evidence that “embedded” does not mean “maintenance-free.”

## Local durability is not host availability

SQLite can provide durable local transactions, but the guarantee depends on configuration and the storage system. In WAL mode, `synchronous=FULL` syncs the log at each commit; with `synchronous=NORMAL`, a committed transaction can be rolled back after an operating-system crash or power loss even though the database remains consistent. SQLite's [synchronous setting documentation][4] makes that distinction. The right setting follows the loss the service can tolerate, not a generic throughput recommendation.

Neither setting makes a failed host available. If the machine or its disk disappears, service resumes only when another host is prepared and current data is available there. A SQLite deployment needs an explicit recovery point objective (how much acknowledged data can be lost) and recovery time objective (how long the service can be unavailable). An occasional backup may be adequate for a regenerable catalog; it is a poor substitute for live redundancy when every newly committed order must survive a host loss. That judgment depends on the business record, not on SQLite's correctness as a database engine.

Backups deserve engineering rather than a file-copy habit. In WAL mode the log is part of the database's persistent state, so copying only the main file while writes continue can miss committed data. SQLite provides an [online backup API][5] and `VACUUM INTO` for making a consistent copy of a live database. A useful recovery plan moves copies off the host, checks that they can be opened, and rehearses restore onto replacement infrastructure. Backup age and restore duration are the evidence for recovery objectives; a successful backup job alone is not.

Replicas can change this equation, but they introduce their own choice. [PostgreSQL's high-availability documentation][6] explains that asynchronous replication can lose recently committed transactions at failover, while synchronous replication waits for remote confirmation and can increase commit latency. The comparison is not “simple but unsafe” versus “complex but safe.” It is a comparison of stated failure and latency guarantees, each backed by a tested recovery procedure. Replication also needs a decision about promotion and where clients connect after failover.

## Local execution can coexist with distributed durability

Cloudflare's SQLite-backed Durable Objects offer a useful counterexample to the idea that choosing SQLite dictates a single-machine service. Cloudflare describes [one addressable object for each logical name][7], with compute and storage placed together. Requests for a given object converge on that object, so its local SQLite operations avoid a separate database request. The platform can scale by creating many objects for independent units of state, rather than making every object a multi-writer database.

Yet this is **not** evidence that a lone SQLite file supplies global availability. Cloudflare's [engineering account][8] describes a separate storage relay that forwards committed changes to follower machines and persists change batches and snapshots. The local execution model reduces coordination on the query path; Cloudflare's distributed infrastructure supplies recovery and durability beyond that host. Its design is a reminder that “SQLite in production” and “no distributed systems anywhere” are different claims. It also shows the limit of partitioning: if many requests must update the same logical object, that object remains a hot spot.

## Choose the smallest topology that meets the failure promise

The best candidates for one SQLite database are services where the application can be pinned to a host with local persistent storage, writes are short and infrequent enough to queue, and an outage during host replacement is acceptable under a measured recovery plan. Internal tools, bounded workflow services, and local data processing can fit this pattern, but the label of a product is not proof. What matters is its actual write shape and the value of the data since the last recoverable copy.

A networked database earns its cost when multiple application hosts need direct access to one mutable dataset. Live replication earns its cost when the service must continue through a host failure with little interruption; partitioning or a different write architecture may be needed when measured contention cannot be removed within the application's latency budget. Placing a single WAL-mode SQLite file on a network filesystem does not supply those properties: [SQLite says WAL requires processes to share one host][2], and its usage guide warns about network-filesystem locking risks [more generally][1]. If several application instances need one mutable database, a client/server endpoint or deliberate state partitioning gives them a clearer ownership model.

Before selecting either design, compare the same workload and failure targets. Record peak and normal read and write rates, lock wait and query latency, database growth, backup age, restore time, and the consequence of a host loss. For a replicated alternative, include network latency, replica lag, failover behavior, and the staff work required to keep it healthy. No published SQLite throughput number can settle that comparison for a different application's transactions and hardware.

The case for SQLite is strongest when locality is a property of the workload. One active node can then provide fast local transactions with a small operating surface. A service that requires a second live copy or more concurrent writers needs an architecture capable of providing them, together with the coordination that architecture entails. The engineering choice is to know which promise the service actually makes before paying for, or omitting, the system that keeps it.

## References

1. [SQLite, “Appropriate Uses For SQLite”][1], consulted December 2026.
2. [SQLite, “Write-Ahead Logging”][2], consulted December 2026.
3. [SQLite, “Transaction”][3], consulted December 2026.
4. [SQLite, “Pragma statements supported by SQLite”][4], consulted December 2026.
5. [SQLite, “SQLite Backup API”][5], consulted December 2026.
6. [PostgreSQL Global Development Group, “High Availability, Load Balancing, and Replication,” PostgreSQL 19 documentation][6], consulted December 2026.
7. [Cloudflare, “What are Durable Objects?”][7], updated November 21, 2026.
8. [Cloudflare, “Zero-latency SQLite storage in every Durable Object”][8], September 2024.

[1]: https://www.sqlite.org/whentouse.html
[2]: https://www.sqlite.org/wal.html
[3]: https://www.sqlite.org/lang_transaction.html
[4]: https://www.sqlite.org/pragma.html
[5]: https://www.sqlite.org/backup.html
[6]: https://www.postgresql.org/docs/19/high-availability.html
[7]: https://developers.cloudflare.com/durable-objects/concepts/what-are-durable-objects/
[8]: https://blog.cloudflare.com/sqlite-in-durable-objects/
