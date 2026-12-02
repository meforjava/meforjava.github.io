---
title: "Rethinking Build Automation: How Andrey Nering Created Task"
date: "2024-06-08"
excerpt: "Getting Make to run on Windows sent Brazilian engineer Andrey Nering toward a task runner written in Go. Task’s history shows what it takes to share a build command across operating systems and where teams still need to account for files, tools, and platform differences."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

*A frustrating Windows setup led Nering to rethink which parts of a build workflow a task runner should carry with it.*

When Andrey Nering started Task in 2017, Windows was his main operating system. Getting a working copy of Make was enough of a nuisance that he took it as a design problem. His early versions of Task looked for Bash. A developer who launched the tool from Git Bash could get one interpretation of a recipe, while a colleague running it with only Windows Command Prompt available could get another. An automation tool intended to let a team share its commands was already asking its users to agree on a shell. [1] [2] [3]

Nering, a software engineer from Joinville in southern Brazil, built Task in Go and made named jobs the center of its interface. A project could put its build, test, and release commands in a YAML file and have developers call them by name. That gave the project a place to describe how its work should run. The harder question was how much of the environment Task needed to carry so the same job could run on different machines. [1] [2] [3]

The project’s changelog dates Task 1.0.0 to February 28, 2017. In April, version 1.3.0 switched to `mvdan/sh`, a shell interpreter written in Go. Task could interpret Bash-style syntax on Windows without relying on an installed Bash. Projects that relied on Command Prompt syntax had to adapt their recipes. Today, Task distributes prebuilt executables for multiple operating systems and architectures, so developers can install the runner independently of the toolchains its recipes call. [1] [3] [4] [5]

## What a task means

The choice of what to automate was just as consequential. In GNU Make, a normal rule describes a target file, the files it depends on, and the recipe that updates it. If a header changes, properly declared prerequisites let Make rebuild the affected object files and relink a program. Make can also run named actions through `.PHONY` targets, which tell it to treat names such as `clean` as actions even when a file of that name exists. Task makes the named action the default unit. A job can run tests or launch a development server without having to explain what file either operation produces. That starting point suits a project whose compiler or package manager already handles the fine-grained build. [6] [7]

Task also gives execution order and freshness separate declarations. Consider a hypothetical repository that generates an API client before running tests against it. Listing generation and testing as sibling entries in `deps` lets them run concurrently. If tests require the new client, the project can call generation and then testing in order under `cmds`, or make generation a dependency of the test task. The YAML makes those relationships visible, and maintainers still have to know which operations can overlap. [8]

For jobs that produce files, Task’s default checksum method compares the contents of declared `sources` with a saved fingerprint and checks that declared `generates` outputs exist. A generation task can skip work when the schema and generator configuration match its previous inputs. If the generator version changes and the version is absent from its inputs, that check can still accept the old output. The check can also accept an output edited by hand when its inputs still match. A version file can account for a generator upgrade if the task both tracks the file and uses it to select the generator. [8] [9]

## The shell was only the first dependency

A common interpreter gave a recipe a consistent way to express an operation. The program performing that operation could still be missing. The shell could read `cp source output`, for example, while a Windows machine with no `cp` on its path would still fail to copy the file. In an April 2019 GitHub discussion, Nering pointed out a practical obstacle. Existing Go versions of basic utilities had often been written as standalone executables. Task needed versions it could call inside its own process. [1] [10]

Task 3.45.3 shipped a first set of built-in core utilities for Windows in September 2025. Nering adapted utilities from the u-root project and worked with the shell interpreter’s maintainer on a way for the interpreter to dispatch commands to them. The collaboration made routine operations such as copying files available inside the Task binary. Nering later wrote that u-root reverted the changes that made the utilities importable, leaving Task tied to an older revision. On December 1, 2026, Task 3.55.0 shipped a replacement from Charm’s Turtle library. That release preferred Turtle on Windows and used it as a fallback for missing system utilities on other platforms. [1] [3] [11] [12]

Arduino’s projects illustrate both sides of the arrangement. The Arduino CLI contributor guide uses Task to expose build and test commands. Building still requires Go, and the full integration suite needs a board connected to a serial port. A separate Arduino project, Arduino App CLI, uses one named task to update the runner version in a Go file. Its Taskfile gives Linux and Windows one form of the `sed` command and macOS another. A contributor can ask for the same operation on any of the three systems, and the project can review the platform difference alongside the rest of the workflow. [13] [14]

The first failed build on a new machine is still a test of the handoff Nering wanted to improve. The failure might belong to a utility Task supplies, a compiler the project expects, or a recipe that assumed a particular operating system. Working out which component should change is part of making a build portable. The Taskfile gives the team a place to record that decision for the next person who tries it.

*Editorial disclosure. OpenAI Codex assisted with source research, analysis, and drafting.*

## References

1. Andrey Nering. [Announcing Built-in Core Utilities for Windows](https://taskfile.dev/blog/windows-core-utils). Task, September 15, 2025.
2. Andrey Nering. [GitHub profile](https://github.com/andreynering).
3. Task project. [Changelog](https://github.com/go-task/task/blob/main/CHANGELOG.md), especially versions 1.0.0, 1.3.0, and 3.45.3.
4. Task project. [Installation](https://taskfile.dev/docs/installation#download-a-binary).
5. Daniel Martí and contributors. [Go shell interpreter](https://github.com/mvdan/sh#shell-interpreter).
6. Free Software Foundation. [GNU Make manual](https://www.gnu.org/software/make/manual/make.html), sections on rules, prerequisites, and phony targets.
7. Task project. [Task overview](https://taskfile.dev/).
8. Task project. [Dependencies and task calls](https://taskfile.dev/docs/guide/dependencies).
9. Task project. [Up-to-date checks](https://taskfile.dev/docs/guide/up-to-date).
10. Task project. [Support built-in shell commands for an improved Windows support](https://github.com/go-task/task/issues/197). GitHub issue opened April 12, 2019.
11. Andrey Nering. [An Update On The Core Utilities For Windows](https://taskfile.dev/blog/an-update-on-the-coreutils). Task, 2026.
12. Task project. [Task v3.55.0 release notes](https://github.com/go-task/task/releases/tag/v3.55.0). December 1, 2026.
13. Arduino. [How to contribute to Arduino CLI](https://arduino.github.io/arduino-cli/1.6/CONTRIBUTING/). Arduino CLI 1.6 documentation.
14. Arduino. [Arduino App CLI Taskfile](https://github.com/arduino/arduino-app-cli/blob/main/Taskfile.yml), the `bump:runner-version` task.
