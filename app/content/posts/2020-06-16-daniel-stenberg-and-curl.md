---
title: "The Architect Behind the Solution: Daniel Stenberg and cURL"
date: "2020-06-16"
excerpt: "Daniel Stenberg turned a utility for fetching exchange rates into software that other programs could build on. An abandoned Rust experiment and seven Debian backports show how much work goes into keeping those programs running as the network changes."
category: "engineering"
type: "profile"
professional_name: "Daniel Stenberg"
professional_headline: "How curl’s creator decides what to change in a tool that other software expects to keep working."
author: "Tech Chain Editorial"
draft: false
---

In December 2024, Daniel Stenberg announced he was pulling an experimental HTTP engine out of curl after four years of work. By his account, the two engines behaved the same way in almost all of the project’s tests. He and Hyper lead developer Sean McArthur had worked to make Hyper, a library written in Rust, an alternative to curl’s own implementation. Stenberg saw little demand for it and few developers equipped to finish and maintain it. In February 2025, curl 8.12.0 removed the option. [1] [2]

The decision gets at a question Stenberg has faced since curl became a dependency for other software. How do you improve the way data moves across a network without making every application keep pace with the changes underneath it? His approach has been to keep the interface steady and be selective about the implementations curl’s maintainers agree to carry. Even then, an update can leave work for the people who package and deploy it.

## From exchange rates to a library

In 1996, Stenberg, a software developer from Huddinge, Sweden, was writing a bot for an Amiga channel on Internet Relay Chat. He wanted people in the channel to be able to convert currencies, and the exchange rates were already on the web. He adapted HttpGet, a small open-source program by Brazilian developer Rafael Sagula, to fetch the data automatically and took over as maintainer. The tool gained support for more protocols and for uploads. It went through the name urlget before Stenberg released curl 4 on March 20, 1998, carrying over the version numbering. [3] [4]

The consequential change came in 2000, when the project reorganized the transfer code as a C library. A script could run the `curl` command to retrieve a URL. An application could now call libcurl from inside its own process, give it a URL and receive the incoming data through a callback. Git is one example of what that made possible. Its HTTP and HTTPS transports use libcurl to fetch and push repositories. A developer working with an HTTPS remote can use Git for years without ever typing a curl command. [3] [5] [6]

Embedding the library made upgrades a design constraint. When an application dynamically links to libcurl, a compatible update lets the existing executable keep calling the same functions with the same binary conventions. Stenberg saw what that commitment was worth in 2006, when curl 7.16.0 removed the ability to arrange a transfer between two FTP servers. Stenberg says few people used the feature. The accompanying change to libcurl’s shared-object name had a wider effect. Moving an application to the new library could require rebuilding it and, in some cases, changing its source. Stenberg recalls the complaints and says they made binary compatibility a priority. The project records 7.16.0 as its last such break. [7] [8]

## Why Hyper was hard to keep

The nonprofit Internet Security Research Group funded Stenberg’s work on Hyper in 2020. The idea was to move some network-facing processing into a memory-safe language while keeping curl’s existing interface. The group hoped the new engine could eventually become the default. A C binding connected libcurl to the Rust library. The team could build curl with either HTTP implementation and compare their behavior against the same tests. Doing that exposed places where curl’s own HTTP parsing could be stricter, a change Stenberg counted as a gain from the experiment. [1] [9]

A passing test captures behavior somebody has had the time and foresight to specify. With two implementations, a future change could still leave the team tracing a discrepancy through curl, the C binding and Hyper. Stenberg’s account identifies a shortage of people prepared to do that work and little demand visible to the maintainers. ISRG’s companion project to integrate Rustls for encrypted connections survived. Stenberg attributed part of the difference to where the libraries plugged in. Rustls used a cleaner internal interface for TLS, which helped make it easier to maintain. The two projects suggest that where a replacement connects to existing code can matter as much to its survival as the language it is written in. [1] [10]

## Who keeps an old version working?

Stenberg began working full-time on curl at wolfSSL in 2019, doing paid support and development as well as work on the public project. The public project cuts releases from one development branch. That concentrates upstream fixes in one place, and applications that can take the latest release get those fixes along with its other changes. A Linux distribution can keep the curl version it shipped and apply selected fixes to it, a practice known as backporting. Users then get a smaller change to test, and the distributor takes on the work of fitting new fixes to old code. [11] [12]

Samuel Henrique documented that work in a May 2026 update proposal for Debian 12. All seven upstream security patches in the update needed adapting to Debian’s curl 7.88.1 base because the relevant code had moved or been reorganized. Henrique recorded the adaptations individually so reviewers could examine each one on its own. The revised package went into the Debian 12.15 point release. The amount of work hidden behind a package version can grow each time the upstream and distribution versions diverge. [13]

In 2024, Stenberg and wolfSSL began offering paying customers a similar choice with Rock-solid curl. The service commits to at least five years of updates for each supported branch, taking security fixes and important stability corrections. Stenberg said he would handle releases and most of the backporting. Customers buy the labor of selecting, adapting and shipping fixes against a version they can keep in production. Whether that reduces regressions for a given customer depends on its application and the changes in the public release it would otherwise deploy. [14]

The chat bot Stenberg wrote in 1996 could change downloaders on his schedule. Once other people built their software around libcurl, changing it meant accounting for applications on schedules set by other people. A routine `git fetch` over HTTPS can be the visible result of that work. Upstream, someone kept an old interface usable. In a distribution, someone may have backported a fix to the version Git uses.

*Editorial disclosure. OpenAI Codex assisted with source research, analysis, and drafting.*

## References

1. Daniel Stenberg. December 21, 2024. [dropping hyper](https://daniel.haxx.se/blog/2024/12/21/dropping-hyper/).
2. curl project. February 5, 2025. [Changes in 8.12.0](https://curl.se/ch/8.12.0.html).
3. curl project. Accessed December 2, 2026. [How curl Became Like This](https://curl.se/docs/history.html).
4. Royal Swedish Academy of Engineering Sciences. October 21, 2025. [Gold Medal profile of Daniel Stenberg](https://www.iva.se/en/published/ivas-gold-medal-2025-daniel-stenberg--the-architect-behind-a-global-communications-backbone/?epslanguage=en).
5. curl project. Accessed December 2, 2026. [The libcurl API](https://curl.se/libcurl/c/).
6. Git project. Version 2.50.0. [Git installation and build requirements](https://raw.githubusercontent.com/git/git/v2.50.0/INSTALL).
7. Daniel Stenberg. October 30, 2024. [Eighteen years of ABI stability](https://daniel.haxx.se/blog/2024/10/30/eighteen-years-of-abi-stability/).
8. curl project. Accessed December 2, 2026. [libcurl binary interface](https://curl.se/libcurl/abi.html).
9. Josh Aas, Internet Security Research Group. October 9, 2020. [Memory Safe ‘curl’ for a More Secure Internet](https://isrg.org/post/memory-safe-curl/).
10. Prossimo, Internet Security Research Group. Accessed December 2, 2026. [curl initiative](https://www.memorysafety.org/initiative/curl/).
11. Daniel Stenberg. February 2, 2024. [Five year full time curl anniversary](https://daniel.haxx.se/blog/2024/02/02/five-year-full-time-curl-anniversary/).
12. Daniel Stenberg. May 14, 2025. [Supported curl versions and end of life](https://daniel.haxx.se/blog/2025/05/14/supported-curl-versions-and-end-of-life/).
13. Samuel Henrique and the Debian Release Team. May–July 2026. [Debian bug log for curl 7.88.1-10+deb12u15](https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1136034).
14. Daniel Stenberg. November 7, 2024. [Rock-solid curl](https://daniel.haxx.se/blog/2024/11/07/rock-solid-curl/).
