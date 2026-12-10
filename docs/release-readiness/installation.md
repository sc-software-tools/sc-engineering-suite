---
title: Installing {{ releaseready }}
description: "Requirements, installing {{ releaseready }} in Jira Cloud and optionally Confluence, scopes, and getting a team started."
---

# Installation and onboarding

!!! note "Not yet available"
    The app cannot be installed from the Atlassian Marketplace yet. This page describes how installation works today.

## Requirements

- Jira Cloud. The app is an Atlassian Forge app; it does not run on Jira Data Center or Server.
- A Jira site administrator to install it and consent to its permissions.
- Releases (fix versions) in your Jira projects.
- Optional: Confluence Cloud on the same site, to check Confluence pages given as evidence. Install the app in Confluence too; without it, page evidence is stored as "not checked".
- Optional: {{ quality }}, for testing results. Without it, testing criteria are confirmed by hand.

## Install

1. As a site administrator, install the app from its Marketplace listing, once it is live, and accept its permissions:

    | Scope | Why |
    | --- | --- |
    | `read:jira-work` | Read releases, issues, links, issue properties and the user's permissions |
    | `read:jira-user` | The signed-in user's display name for decisions and approvals |
    | `read:page:confluence` | Confirm that a Confluence page given as evidence exists, as the user |
    | `report:personal-data` | Weekly personal data reporting for stored account IDs |

2. Open a project and choose the app in the project sidebar. The first visit sets up storage.

## Onboarding your team

1. A project administrator opens **Roles** and names people for each sign-off role: release manager, engineering, quality, security, change approval (CAB), operations and business owner.
2. Check **Templates**. Use a built-in template or create your own.
3. On **Releases**, choose **Start checklist** on an upcoming release and pick a template.
4. Work through the checklist: add evidence, ask role holders to approve, and record waivers where a criterion cannot be met.
5. When the release is ready, record the decision on **Go/no-go**.
