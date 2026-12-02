---
title: "Building Technology That Makes a Difference: Jefferson Gonçalves and the Filakit Ecosystem"
date: "2022-12-12"
excerpt: "A Brazilian postal-code field and a Laravel starter kit show how PHP developer Jefferson Gonçalves turns recurring work into open-source tools, and where the work of maintaining them lands."
category: "engineering"
type: "profile"
professional_name: "Jefferson Gonçalves"
professional_headline: "How a Brazilian PHP developer decides what belongs in a shared package and what belongs in each application."
profile_format: "profile"
author: "Tech Chain Editorial"
draft: false
---

A web crawler was showing up as search traffic on Jefferson Gonçalves’s website. It sent a forged referrer that resembled a search-engine hostname, and the site counted the visits as if people had followed search results. Gonçalves wrote that he fixed the classification in `laravel-page-visits`, the package his site uses to record traffic. The package’s next release flagged those requests as bot visits by default. Updating the dependency brought the change to his site and made the same fix available to other applications using the package. [1] [2]

Gonçalves, a PHP developer based in Assis, in the Brazilian state of São Paulo, has built a family of open-source starter kits called Filakit around Laravel and Filament. In an account of how he built his website, he describes looking for code he needed in more than one place and extracting the parts that could stand on their own. His GitHub README reader lives in a package, for instance, while the rules for rewriting links to point at his own pages live on the site. Filakit’s starter kits and his installable components carry that distinction into other people’s projects. The form in which he ships each piece determines who has to do the work when it changes. [1] [3] [4]

## An application that starts with two kinds of account

Laravel gives PHP developers a framework for web applications. Filament supplies interface components such as forms and tables and lets developers organize them into panels, each with its own pages and resources. Gonçalves’s Filakit v5 starter kit comes with an administrative panel at `/admin`, a signed-in user panel at `/app`, and a public panel for visitors. The two signed-in panels use different Laravel authentication guards. Both use sessions, but one looks up an `Admin` account and the other a `User` account. That makes separate staff and customer identities the starting point. [5] [6]

For a team that already knows it needs separate accounts, the kit makes the design tangible. Developers can open the panel configuration and see which account model backs each login. A team whose staff are ordinary users with extra permissions may prefer a single account model to simplify account provisioning and recovery. Either design still needs rules for what signed-in people can do. An application that lets customers edit their own records, for instance, needs to enforce ownership even when everyone has signed in through the correct panel. [6] [7]

Filakit’s command-line tool delegates project creation to the Laravel installer. The kit’s application code lands in the new project, where the team can change it alongside its own code. That freedom has a consequence. A later change to an upstream panel configuration reaches an existing application only if its developers bring that change over. Its installed libraries can still receive updates through Composer, PHP’s dependency manager. The kit gives new projects a shared starting point, while day-to-day ownership of those files passes to each team. [4] [8]

## Drawing the boundary at a Brazilian postal code

Gonçalves’s Filament CEP Field illustrates a smaller unit of reuse. It formats a Brazilian postal code, known as a CEP, and can fill in the street, neighborhood, city, and state. A developer chooses which form fields receive those values. In release 3.0.3, the component delegates the lookup to Gonçalves’s separate `laravel-cep` package. The lookup package checks a local database first. If it has no match, it tries external services in sequence and stores a successful result. The form component can stay concerned with input and field names, while another Laravel application can reuse the lookup without adopting Filament’s form interface. [9] [10]

That division also exposes a decision at the application boundary. In the releases examined, when every provider is unreachable and there is no local match, the component surfaces the same validation message it would show for a code that no provider finds. For an order form, those situations can call for different responses. A mistyped code needs correcting, while a temporary outage might justify letting the customer enter an address manually. The application team still has to decide whether automatic lookup is a convenience or a requirement for submitting the form. [9] [10]

## When the same fix needs three releases

Filakit offers starter projects for Filament 3, 4, and 5. Gonçalves also maintains separate release lines for several plugins, including the CEP field. That gives a team on an older version a compatible package line. It also gives a maintainer more places to apply and test a fix. And a project’s upgrade still depends on its full set of packages. Filament’s own version 5 upgrade guide calls out third-party plugins that may need to be upgraded, replaced, or temporarily removed. [1] [4] [9] [11]

In November 2026, that work became visible in the release history of Gonçalves’s Plausible Analytics plugin. According to his account, a version calculation picked up old Git tags with a `v` prefix and generated three tags whose version numbers were already in use. Composer ignores the prefix when interpreting versions. Gonçalves reported that Packagist rejected all three. The GitHub release for `v3.2.0` still points readers to the replacement, `3.5.0`, for that branch. The code was ready to go, but users could only get the update once the release version was sorted out. [12] [13] [14]

The crawler fix worked as shared code because the rule could apply to more than one site. Decisions such as whether staff need separate accounts depend on how an organization works and may change as it grows. Filakit can give a team a concrete version of that choice on its first day. The test of the starting point comes later, when the team understands its own needs well enough to change it.

*Editorial disclosure. OpenAI Codex assisted with source research, analysis, and drafting.*

## References

1. Jefferson Gonçalves. [Um site montado com 43 pacotes próprios](https://jeffersongoncalves.dev.br/en/blog/um-site-montado-com-43-pacotes-proprios). December 1, 2026.
2. Jefferson Gonçalves. [`laravel-page-visits` release 1.9.0](https://github.com/jeffersongoncalves/laravel-page-visits/releases/tag/1.9.0). November 21, 2026.
3. Jefferson Gonçalves. [Professional website](https://jeffersongoncalves.dev.br/en). Accessed December 2, 2026.
4. Filament plugin directory. [Filakit CLI by Jefferson Gonçalves](https://filamentphp.com/plugins/jeffersongoncalves-filakit-cli). Accessed December 2, 2026.
5. Filament. [Panel configuration](https://filamentphp.com/docs/5.x/panel-configuration#introducing-panels). Version 5.x documentation, accessed December 2, 2026.
6. Filakit v5. Version 5.11.2, November 13, 2026. [Release notes](https://github.com/jeffersongoncalves/filakitv5/releases/tag/5.11.2), [README](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/README.md), [admin panel](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/app/Providers/Filament/AdminPanelProvider.php), [user panel](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/app/Providers/Filament/AppPanelProvider.php), and [authentication configuration](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/config/auth.php).
7. Filament. [Resource authorization](https://filamentphp.com/docs/5.x/resources/overview#authorization). Version 5.x documentation, accessed December 2, 2026.
8. Laravel. [Starter kits](https://laravel.com/php/docs/13.x/starter-kits#how-do-i-upgrade). Version 13.x documentation, accessed December 2, 2026.
9. Jefferson Gonçalves. Filament CEP Field version 3.0.3, October 28, 2026. [Package metadata and compatibility table](https://packagist.org/packages/jeffersongoncalves/filament-cep-field#3.0.3) and [input component source](https://raw.githubusercontent.com/jeffersongoncalves/filament-cep-field/16d6331c303ad0c0d4055267cf5d1173d147b976/src/Forms/Components/CepInput.php).
10. Jefferson Gonçalves. Laravel CEP version 2.0.1. [Local lookup](https://raw.githubusercontent.com/jeffersongoncalves/laravel-cep/c558f56c6a7f4aedce10a98e82e2c3a9fe144a24/src/Models/Cep.php) and [provider fallback](https://raw.githubusercontent.com/jeffersongoncalves/laravel-cep/c558f56c6a7f4aedce10a98e82e2c3a9fe144a24/src/Services/CepService.php).
11. Filament. [Upgrade guide](https://filamentphp.com/docs/5.x/upgrade-guide#running-the-automated-upgrade-script). Version 5.x documentation, accessed December 2, 2026.
12. Jefferson Gonçalves. [A tag que o Packagist recusou](https://jeffersongoncalves.dev.br/en/blog/a-tag-que-o-packagist-recusou). November 26, 2026.
13. Composer. [Versions and constraints](https://getcomposer.org/doc/articles/versions.md#tags). Accessed December 2, 2026.
14. Jefferson Gonçalves. Filament Plausible releases, November 8, 2026. [Voided v3.2.0](https://github.com/jeffersongoncalves/filament-plausible/releases/tag/v3.2.0) and [replacement 3.5.0](https://github.com/jeffersongoncalves/filament-plausible/releases/tag/3.5.0).
