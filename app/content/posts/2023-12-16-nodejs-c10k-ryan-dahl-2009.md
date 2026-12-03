---
title: "Node.js and C10k: Ryan Dahl's 2009 Bet on Nonblocking I/O"
date: "2023-12-16"
excerpt: "Ryan Dahl built Node.js so a server could keep many connections open without giving each one a waiting thread. Its 2009 design joined an event loop, V8, and a thread pool; the harder question was what application code would do once I/O stopped blocking."
category: "engineering"
type: "profile"
professional_name: "Ryan Dahl"
professional_headline: "How Node.js made event driven I/O a practical way to write highly concurrent servers in 2009."
author: "Tech Chain Editorial"
draft: false
---

*Dahl's answer to the problem of thousands of simultaneous clients was a runtime that could wait for I/O without making each connection wait on its own thread.*

A web server can spend most of a connection's lifetime doing no useful computation. A client may be uploading slowly, waiting for a database response, or holding a request open until there is an update to send. Dan Kegel called the challenge of serving ten thousand such clients at once the C10k problem. The number described *simultaneous connections*, not ten thousand requests completed every second. Counting open sockets was a way to expose the cost of keeping a server ready for work that had not arrived yet. [1]

Ryan Dahl's answer in 2009 was Node.js. His May announcement described a server-side JavaScript project with an event-based interface to TCP, HTTP, timers, and file I/O. At JSConf EU that November, he made the argument more explicit: a server should return to other work while an I/O operation is pending. His central design choice was to make that behavior the normal way an application used the runtime. Node did not invent the event loop or eliminate every thread. It made an existing approach accessible to JavaScript programmers building network services. [2] [3]

## The cost of a waiting connection

In a straightforward blocking server, a handler reads a request, asks for data, waits for the answer, and then sends a response. Keeping that style of code responsive to many clients often means assigning multiple threads or processes to concurrent requests. Each execution context has a cost, including memory for its stack and work for the operating system to schedule it. The cost matters most when requests spend long periods waiting. A thread can remain committed to a client that has nothing for it to do. [1] [3]

That model was not the only available one. NGINX already used an event loop, and Dahl named Ruby's EventMachine and Python's Twisted as existing event-driven platforms. The engineering question was how to make the same discipline extend from the network server into the application. An event loop gains little if a database library or file read blocks the thread running it. Dahl's 2009 slides identified that gap directly: common libraries exposed blocking operations, and some operating-system calls could block even when their names gave little warning. [3]

Node's proposed contract was unusually firm. Dahl wrote that a call retrieving information from a disk, network, or another process should deliver its result through a callback. The call would initiate the operation and return; the callback would run when the result was ready. JavaScript's functions and closures made it natural to attach the continuation to the operation. That changed what a server programmer had to express: the code specified *what to do when the result arrives* instead of occupying an execution stack while waiting for it. [3]

## How the 2009 runtime divided the work

Dahl combined Google's V8 engine with `libev`, an event-loop library, and `libeio`, a thread pool for file I/O. The initial public announcement named all three. By the November presentation, Dahl also described an HTTP parser, a stream-socket layer built over `libev`, and a nonblocking DNS resolver. These components did different jobs: V8 ran the JavaScript; the event loop watched for work such as socket readiness; and operations that could block were handled away from the main JavaScript thread, with their completions sent back to it. [2] [3]

Consider a server holding an HTTP response open until it has an update. When no bytes are ready, its handler can return to the loop. The runtime can then respond to another socket, timer, or completed operation. When the update arrives, a callback continues the first response. Dahl demonstrated a streaming HTTP response in which a timer sent more data after the response had begun. In the May discussion of Node, he also identified long-poll applications, with many open requests awaiting an event, as a motivation for the project. [3] [2]

The word *nonblocking* needs care here. Node's JavaScript API could avoid making the main thread wait for a file read, but the original runtime used worker threads to perform blocking or potentially blocking calls. It did not make disks or system calls intrinsically asynchronous. This division was part of the design: Dahl's architecture slide named the `libeio` thread pool and described how completed work returned to the main thread. Later descriptions of Node use `libuv`; projecting that later component back onto the 2009 implementation would obscure what Dahl actually built. [2] [3] [4]

## What C10k still required of the application

An event loop reduces the need for a thread per idle connection, but it does not make every workload cheap. A socket still consumes a file descriptor and buffers; its traffic still consumes bandwidth. If producers write faster than clients can read, data can accumulate in memory unless the application responds to backpressure. Node's stream documentation tells writers to wait for a `drain` event when a stream's buffer fills. Kegel's discussion treated operating-system limits and I/O strategy as part of the C10k problem, alongside application design. A count of open connections alone therefore cannot establish that a service is fast or reliable under load. [1] [6]

Dahl's 2009 announcement and presentation argue for highly concurrent servers; neither establishes that the early Node release passed a ten-thousand-client production test. C10k describes the engineering pressure his design addressed, not a performance result those sources prove. [2] [3]

The main loop also runs JavaScript callbacks one at a time. A callback doing prolonged computation delays every other client assigned to that loop. An asynchronous file operation can free the loop while it waits, yet enough such operations can queue behind a limited worker pool. Node's own guidance later made the condition explicit: the model works well when each client's turn on the event loop is small. A blocking database driver would defeat the same goal. Dahl's 2009 slides listed the lack of asynchronous support in common database libraries among the barriers he still had to confront. [3] [5]

There was a cost in the programming model, too. Callbacks made waiting visible and helped enforce the architecture, but coordinating many dependent operations and their errors could become difficult. In 2009, a participant in Dahl's announcement thread argued for promises; Dahl preferred a simpler callback interface that could support promises above it. In a 2018 retrospective, he regretted removing the early promise support. That later judgment does not undo the original concurrency insight. It shows that an I/O architecture can solve a server resource problem while leaving a separate problem in how developers organize asynchronous work. [2] [4]

Node's 2009 contribution was therefore a practical answer to one part of C10k: keep a large number of connections ready without reserving an operating-system thread for each one that waits. Dahl assembled existing techniques into a runtime and an application-facing contract, then showed that JavaScript could be used to write the server itself. Whether a particular service could actually sustain ten thousand useful connections still depended on its libraries, callbacks, resource limits, and workload. [1] [2] [3] [5]

*Editorial disclosure. OpenAI Codex assisted with source research, analysis, and drafting.*

## References

1. Dan Kegel. [The C10K problem](https://kegel.com/c10k.html).
2. Ryan Dahl. May 31, 2009. [New server-side js project: Node](https://groups.google.com/g/commonjs/c/tFO0rDFYAmg/m/0kDHteaMRB8J).
3. Ryan Dahl. November 8, 2009. [Node.js presentation at JSConf EU](https://tinyclouds.org/jsconf.pdf).
4. Ryan Dahl. June 2018. [Design Mistakes in Node](https://tinyclouds.org/jsconf2018.pdf).
5. Node.js project. [Don't Block the Event Loop (or the Worker Pool)](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop).
6. Node.js project. [Node.js v16.20.2 stream documentation](https://nodejs.org/download/release/latest-v16.x/docs/api/stream.html).
