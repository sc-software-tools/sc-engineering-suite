---
title: Installing {{ flow }}
description: "Requirements, installing {{ flow }} in Jira Cloud, the scopes it asks for, first sync and adding boards and saved filters."
---

# Installation and onboarding

!!! note "Not yet available"
    The app cannot be installed from the Atlassian Marketplace yet. This page describes how installation works today.

## Requirements

- Jira Cloud. The app is an Atlassian Forge app; it does not run on Jira Data Center or Server.
- A Jira site administrator to install it and consent to its permissions.
- No project changes. It reads the history Jira already keeps.

## Install

1. As a site administrator, install the app from its Marketplace listing, once it is live, and accept its permissions:

    | Scope | Why |
    | --- | --- |
    | `read:jira-work` | Read issues, changelogs, sprints and links the user can see |
    | `read:project:jira` | Read project details for the team picker |
    | `read:board-scope:jira-software` | Read boards a user adds as a team |
    | `read:board-scope.admin:jira-software` | Read a board's configuration (its saved filter), which is how the app finds the board's issues |

2. Open a project and choose the app in the project sidebar. The first visit sets up storage and starts reading the project's history in small steps; figures appear as soon as the first step finishes. A project with little history shows a "not enough history" note.
3. To use a **board** or a **saved filter** as a team, open the app from **Apps** in Jira's top navigation (the global page) and choose **Add a board or saved filter**. It appears in the team picker once you can see it in Jira.

## Onboarding your team

1. Check **Settings** for the team: the reporting period, whether to count calendar days or working days only, and how each status counts (to do, active, waiting, blocked or done). Correct any status the app has classified differently from how your team uses it.
2. Read the **Overview** together. Open "Why {{ flow }} says this" on each one to see the rule, the threshold and the issues behind it.
3. At the end of a sprint, build the **sprint report** from the Sprints tab and paste it into your retrospective notes.
