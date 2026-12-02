---
title: "Engineering Excellence in Practice: The Technology Journey of Zeno Rocha"
date: "2022-08-08"
excerpt: "Brazilian developer Zeno Rocha turned a mismatched set of editor themes and the frustrations of sending application email into tools with international reach. Dracula, React Email, and Resend show how much work an interface can take off a developer’s hands and where that responsibility goes."
category: "engineering"
author: "Byline pending editorial approval"
draft: false
---

*From Dracula’s color palette to Resend’s email API, Rocha’s projects show what it takes to make a familiar workflow travel.*

In October 2013, Zeno Rocha was setting up a replacement laptop in a Spanish hospital. His own had been stolen from his room, he recalls, and he had no backup. As he reinstalled his tools, he kept making the same choice. Each editor and terminal needed a color scheme. He wanted the same one across them. The first commit of what became Dracula was a small Zsh configuration that colored the shell prompt and its Git status indicators. Within a day, Rocha says, he had versions for five applications. [1] [2]

Nine years later, Rocha and his co-founder Bu Kinoshita were working on application email. A team could write a password-reset message using the React components it already knew how to work with. Once Resend agreed to send that message, someone waiting to get back into an account depended on the company’s servers. Rocha’s career shows how far a tool can travel when it fits the way people already work, and how much depends on who takes responsibility for the work the interface hides. [3] [4] [5]

## A palette other people could carry

Rocha’s practice of sharing work took shape in Brazil’s front-end community. In a 2012 retrospective, he recalled meeting a future colleague from Liferay at Pernambuco.JS, where he was a speaker. At the same event in Recife he met Jaydson Gomes, one of the developers with whom he would launch the BrazilJS Foundation that July. Their discussions centered on how useful JavaScript material was scattered across different groups. Rocha joined Liferay that year as a front-end engineer and later became a developer advocate. [6] [7]

Dracula could spread because a port did not require taking over the rest of an application. A maintainer could map the palette to the controls their editor or terminal exposed. The project eventually published rules for those choices. Its syntax specification assigns yellow to ordinary strings and red to regular-expression literals. A palette gives both applications the same yellow. The specification tells an editor maintainer when to use it. That distinction matters when two editors classify the same piece of code differently, or when one exposes visual settings the other lacks. The project offers a shared design and gives port maintainers the work of adapting it. [8] [9]

The contribution guide formalizes that division of labor. Contributors adapt a template repository, submit their port, and can be given permission to maintain it under the Dracula organization. The official Visual Studio Code listing credits its own maintainer and contributors. In December 2023, the project reported more than six million installs for that extension and 370 themes across its catalog. Install counts establish distribution through one marketplace. They say little about how many people still use the theme or whether it helps them concentrate. [8] [10] [11]

## Writing an email and sending it

At Liferay Cloud, Rocha says, customers complained that application messages failed to reach users as expected. He encountered messages landing in spam folders again while leading developer experience at WorkOS. Rocha and Kinoshita began prototyping a sending service in August 2022. According to Resend’s company history, a friend used the prototype in production and paid the founders $10, encouraging them to apply to Y Combinator. They released React Email as an open-source library that December and announced Resend publicly in January 2023, the year they joined the accelerator’s winter batch in San Francisco. Rocha later described the order in which people encountered the products as deliberate. The library would establish the team’s credibility with developers before they had to decide whether to rely on its paid service. [3] [5] [12] [13]

Email already had tools for authoring reusable templates. MJML, for example, provided its own markup for responsive layouts. React Email’s appeal was that a React team could use an existing skill to solve the problem. It could keep a shared button in source control and compose it into receipts or account invitations. The library renders the components to HTML and can derive a plain-text version. Its documented button output includes markup aimed at Microsoft Office-based clients, a reminder that a familiar way to author an email leaves the rendering differences in place. The library absorbs some of that compatibility work. Teams still have to see how their actual messages render. [4] [14]

The rendered output also gives teams something they can take elsewhere. React Email documents sending through providers including Postmark and Amazon SES. Supabase’s authentication guide illustrates the split using Resend. Its example renders an account email as one operation and submits the resulting HTML as another. A team could retain its templates while changing the sending code. It would still have to replace any provider-specific handling for delivery events or other behavior it relied on. For Rocha’s company, the same design that gave the open-source library a wider audience gave its users room to choose a rival. [4] [15]

## What happens after the send call

Resend took on a different kind of work. In January 2024, it announced a Tokyo sending region alongside existing regions in Brazil, Ireland, and the United States. The rationale was tangible for a message such as a sign-in link. Sending from a closer region can shorten the path to the receiving mail server. But region choice addresses only one part of the journey. Google’s sender guidelines, for example, require email authentication and set a limit on reported spam rates. A provider can help customers set up authentication and tell them how a delivery attempt went. The receiving service still decides what to do with the message. [16] [17]

Resend’s own events make that division visible. An `email.sent` event means the API accepted the request and Resend will attempt delivery. An `email.delivered` event means the recipient’s mail server accepted the message. In a hypothetical password-reset flow, the application could record the first event while the user is still waiting. Even the second event leaves open whether the recipient will find the message in the inbox. Those distinctions make an application easier to diagnose because developers can tell which handoff has happened. [18]

Sometimes the first handoff fails entirely. On February 21, 2024, a migration run against Resend’s production database took its API and dashboard offline for about 12 hours. The first restore attempt failed after roughly six hours because the team had chosen the wrong backup timestamp, co-founder Kinoshita wrote in the postmortem. Among the changes he proposed were more frequent recovery tests and a way to preserve sending during a database outage. Offering mail service in multiple regions addressed one class of delivery problems. Keeping the API available when its database failed called for a separate engineering decision. The postmortem documents the failure and the proposed changes at the time. [16] [19]

In the hospital, Rocha could decide whether Dracula worked the moment he opened a terminal. The developer integrating a password-reset email is farther from the outcome. An API can make the request easy to express, and the events it emits can show how far the message got. The person waiting for the link supplies the harder test. As Rocha went from making tools developers could carry with them to running a service they depended on, the quality of that experience came to rest on work they might never see, including whether a backup would restore when called on.

*Editorial disclosure. OpenAI Codex assisted with source research, analysis, and drafting.*

## References

1. Zeno Rocha and the Dracula project, [“The origin story,” Dracula About page](https://draculatheme.com/about). Accessed December 2, 2026.
2. Zeno Rocha, [“Add ZSH theme,” Git commit `7e4d17a`](https://github.com/dracula/dracula-theme/commit/7e4d17ade6a54b7b7d8037a0d2160a293f17ef5c), 2013.
3. Resend, [“How we got here,” company handbook](https://resend.com/handbook/company/how-we-got-here). Accessed December 2, 2026.
4. React Email, [“Render,” project documentation](https://react.email/docs/utilities/render). Accessed December 2, 2026.
5. Zeno Rocha, [“Introducing Resend”](https://resend.com/blog/introducing-resend), January 4, 2023.
6. Zeno Rocha, [“My way,” a retrospective on 2012](https://zenorocha.com/my-way), December 27, 2012.
7. Zeno Rocha, [“About,” career history](https://zenorocha.com/about). Accessed December 2, 2026.
8. Dracula, [“Contribute,” project guidelines](https://draculatheme.com/contribute). Accessed December 2, 2026.
9. Dracula, [“Dracula Syntax Highlighting Specification”](https://spec.draculatheme.com/). Accessed December 2, 2026.
10. Visual Studio Marketplace, [“Dracula Theme Official,” extension listing](https://marketplace.visualstudio.com/items?itemName=dracula-theme.theme-dracula). Accessed December 2, 2026.
11. Zeno Rocha, [“Dracula 2023 wrapped”](https://draculatheme.com/blog/dracula-2023-wrapped), December 19, 2023.
12. Y Combinator, [“Resend,” company and founder directory](https://www.ycombinator.com/companies/resend). Accessed December 2, 2026.
13. Adam Stacoviak, [“Getting to Resend,” interview with Zeno Rocha](https://changelog.com/podcast/585), *Changelog Interviews*, April 4, 2024.
14. MJML, [“MJML — The Responsive Email Framework”](https://mjml.io/). Accessed December 2, 2026.
15. Supabase, [“Custom Auth Emails with React Email and Resend,” developer documentation](https://supabase.com/docs/guides/functions/examples/auth-send-email-hook-react-email-resend). Accessed December 2, 2026.
16. Krithika Yetchina, [“Improving Time to Inbox in Asia,” Resend](https://resend.com/blog/improving-time-to-inbox-in-asia), January 17, 2024.
17. Google, [“Email sender guidelines,” Gmail Help](https://support.google.com/mail/answer/81126?hl=en). Accessed December 2, 2026.
18. Resend, [“Event Types,” webhook documentation](https://resend.com/docs/webhooks/event-types). Accessed December 2, 2026.
19. Bu Kinoshita, [“Incident report for February 21st, 2024,” Resend](https://resend.com/blog/incident-report-for-february-21-2024), February 22, 2024.
