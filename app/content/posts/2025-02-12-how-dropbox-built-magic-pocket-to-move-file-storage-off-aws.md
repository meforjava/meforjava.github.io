---
title: "How Dropbox Built Magic Pocket to Move File Storage Off AWS"
date: "2025-02-12"
abstract: "Dropbox's 2016 account of Magic Pocket described more than a move to its own disks. The company built a storage system around immutable file blocks, then made a massive migration depend on continuous verification."
excerpt: "Dropbox shifted most user file content from Amazon S3 into Magic Pocket. Its architecture and migration show why owning storage meant taking responsibility for placement, repair, and proof that the data remained intact."
category: "engineering"
author: "Tech Chain Editorial"
draft: true
---

On March 14, 2016, Dropbox said it was storing and serving more than 90% of its users' data on infrastructure it had built and operated. The milestone had actually been reached the previous October. The public announcement put a name, Magic Pocket, to a storage project that began in 2013 and had already moved hundreds of petabytes of file content away from Amazon S3. Dropbox had relied on S3 to grow quickly; by 2016 it had more than 500 petabytes of user data and a reason to tailor storage to its own workload. [1]

**How could Dropbox move that much data without making users bear the risk of the move?** Magic Pocket's answer was architectural as much as logistical. Dropbox separated immutable file blocks from the metadata that describes files, built a storage system that exploited its access patterns, and surrounded the new infrastructure with checks that could detect missing or misplaced data. That combination made a selective move feasible at Dropbox's scale. It did not mean the company stopped using AWS altogether, and its financial reports do not reduce the outcome to a single, universal cloud-exit savings figure. [1] [2] [3]

## The boundary was file content

Before Magic Pocket, Dropbox kept metadata about files and users, along with its web servers, in data centers it managed; Amazon S3 held the file content. This division gave Dropbox a useful migration boundary. Magic Pocket could replace the storage layer for file blocks without requiring every Dropbox service to move at once. A user's file still needed metadata to identify its blocks and track changes, so the new store had to preserve the behavior expected by the rest of the product. [1] [2]

The storage system was built for a particular pattern. Dropbox reported that recently uploaded data was likely to be read again soon, especially as files synced to other devices, while much older data was read less frequently but still had to be available quickly. Magic Pocket kept recent uploads highly replicated and cached, then used erasure coding for denser long-term storage. That exchanged some of the storage overhead of full replication for encoding, reconstruction work, and more complicated repair. The choice followed the shape of Dropbox's own reads and the price of keeping hundreds of petabytes online. [2]

Dropbox's files were split into encrypted, immutable blocks of up to four megabytes. File changes lived in a separate system, FileJournal; Magic Pocket stored the resulting block content. For most uses, a block's key was its SHA-256 hash. Rather than manage each tiny block as an independent physical placement decision, Magic Pocket grouped blocks into roughly one-gigabyte buckets, which were held in replicated or erasure-coded volumes. A volume could be moved or repaired as a unit when a disk failed or a storage node was replaced. The engineering gain was a tractable placement and repair problem; the cost was another layer of metadata that had to stay correct. [2]

## A simple index carried a large responsibility

Magic Pocket's frontend accepted block reads and writes. To locate a block, it consulted a Block Index mapping the hash to a cell and bucket; another table mapped the bucket's volume to the storage devices holding it. Dropbox built the Block Index on sharded MySQL and kept the smaller Replication Table in MySQL too, rather than building a new distributed key-value store for the main index. Its engineers already operated MySQL at scale, and the tables supported the queries and maintenance the system needed. This was an engineering decision about the team's existing capability, not a claim that MySQL is inherently the right index for every object store. [2]

A successful write involved more than sending bytes to a disk. The frontend checked whether the block was already indexed, chose an open volume, and sent the block to the relevant storage devices. Those devices flushed the data before acknowledging it. The frontend then added the block to the index. If a device failed, it retried in another volume; a background process cleaned up partial writes. A read reversed the lookup and fetched the block from a device holding it, reconstructing an erasure-coded block from other devices when necessary. [2]

This design also defined failure boundaries. Magic Pocket stored each block in at least two US zones, with replication within each zone. Cross-zone copies were asynchronous: Dropbox said they were normally written to the remote zone within one second of the local upload. The system therefore had to rely on enough local redundancy while the remote copy was pending. Its central coordinator, called the Master, watched storage nodes and planned repairs so reconstruction traffic could be spread across many disks and network links. Dropbox's architecture favored controlled coordination and known operational tools over adding a new consensus protocol to every storage operation. [2]

## Moving data required a way to prove it arrived

Dropbox's published timeline shows how much preparation preceded the 2016 announcement. Magic Pocket became a major project in summer 2013. In August 2014, the team began a dark launch with data mirrored between two regional locations. On February 27, 2015, Dropbox began storing and serving some user files exclusively on its own infrastructure. It then expanded capacity and moved data at a reported peak transfer rate above half a terabit per second. The company said it passed its target of serving 90% of user data from its own infrastructure on October 7, 2015, without a major service disruption or data loss during that effort. Its later securities filing says the period of duplicating user data across internal and third-party infrastructure ended in the fourth quarter of 2016. These dates describe different milestones: serving most data in-house, then finishing the temporary dual-storage phase. [1] [3]

A copy operation could confirm that bytes had been sent and still miss an error in location metadata, a corrupt disk sector, or a deletion that should never have happened. Dropbox therefore built verification into the running system. A disk scrubber read back data and checked checksums. A metadata scanner compared Block Index entries with the storage devices expected to hold them. A separate cross-zone verifier walked Dropbox's file-level records and checked that the corresponding blocks existed in the right zones. The distinction is important: checking the storage system against its own index cannot reveal a file block that the index itself forgot. [4]

Other checks tested the service from a user's side of the boundary. Dropbox said a black-box watcher sampled 1% of newly written blocks and attempted to fetch them after intervals ranging from a minute to a month. When moving or deleting a volume, the system first placed the old copy in temporary storage and inspected it before permanent removal. Dropbox reported that more than half of disk and database work in Magic Pocket came from internal verification. That overhead was part of the cost of operating the replacement, and part of the reason the migration could proceed without relying only on a one-time copy check. [4]

## The financial result had more than one cause

Dropbox's later filing provides a useful check on the familiar claim that leaving AWS simply saved it a vast bill. Comparing 2016 with 2015, the company reported a $92.5 million reduction in expense for its third-party data center provider, offset by $53.0 million more in depreciation, facilities, and support for its own infrastructure. It described a net $39.5 million reduction in infrastructure costs. Its gross margin rose from 33% to 54% over the same period, while revenue grew 40%. Those are reported company-wide figures, not a controlled comparison of Magic Pocket against an equivalent S3 deployment. [3]

The filing groups the storage migration with other “Infrastructure Optimization” work, including managing the storage footprint of long-inactive Basic users. It also says duplication during migration temporarily raised storage costs. The evidence supports a narrower economic conclusion: at Dropbox's scale, custom infrastructure and related optimization reduced reported unit costs, while Dropbox took on hardware, facilities, network, repair, and verification work. The filing does not isolate what Magic Pocket alone saved or establish a break-even point for another company. [3]

Nor was the move a complete exit from AWS. In its 2016 announcement, Dropbox said it would keep working with Amazon where that made sense, including planned storage in Germany for European business customers. A later Dropbox engineering account confirms that S3 continued to serve other internal storage needs after user file data moved to Magic Pocket. The decision was about the dominant file-content workload, not a declaration that every cloud service had become unsuitable. [1] [5]

Magic Pocket's lasting lesson lies in the scope of the replacement. Dropbox could improve the economics of a huge, relatively well-understood block-storage workload because it had the scale to fill custom infrastructure and the engineering capacity to operate it. The decisive achievement was not merely putting bytes on company-managed disks. It was making placement, replication, repair, and independent verification dependable enough that a file could still be found and read after the move. The 2016 story is therefore a case of selective infrastructure ownership, with a large operational obligation attached to the savings it reported.

*Editorial disclosure: OpenAI Codex assisted with source research, analysis, and drafting. Human editorial and technical review are pending.*

## References

1. Akhil Gupta. [Scaling to exabytes and beyond](https://dropbox.tech/infrastructure/magic-pocket-infrastructure). Dropbox Engineering, March 14, 2016.
2. James Cowling. [Inside the Magic Pocket](https://dropbox.tech/infrastructure/inside-the-magic-pocket). Dropbox Engineering, May 6, 2016.
3. Dropbox. [Registration statement and financial disclosures](https://dropbox.gcs-web.com/node/6241/html). US Securities and Exchange Commission filing, 2018; sections on Infrastructure Optimization and 2016 results.
4. James Cowling. [Pocket watch: Verifying exabytes of data](https://dropbox.tech/infrastructure/pocket-watch). Dropbox Engineering, July 6, 2016.
5. Lawrence Xing. [Everything in its write place: Cloud storage abstraction with Object Store](https://dropbox.tech/infrastructure/abstracting-cloud-storage-backends-with-object-store). Dropbox Engineering, October 11, 2022.
