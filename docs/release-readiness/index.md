---
title: "{{ releaseready }}"
description: "{{ releaseready }} for Jira Cloud. A clear go or no-go for every Jira release, with a sealed decision record."
---

# {{ releaseready }}

A clear go or no-go for every Jira release, with a sealed decision record.

!!! note "Not yet on the Atlassian Marketplace"
    This app is built and tested inside Jira Cloud on a development site and is not yet available.

<figure markdown>
![A release page answering "Ready to deploy to production?" with the verdict Not ready, 9 of 10 required criteria satisfied, 1 blocker (business sign-off waiting for approval), and the checklist below with an automatic check that all 8 issues are done. Synthetic demo data.](../assets/img/release-readiness/release.png)
<figcaption>A release with its verdict, blockers and checklist. Synthetic data.</figcaption>
</figure>

## The problem it addresses

Before a release goes to production, someone pulls together the open work, test results, known issues and approvals, often from several tools and conversations. The decision is then recorded in a chat thread or a meeting note, and it is hard to see later what was known at the time.

## What it does

- **A checklist per Jira release** from a template: standard release, major release with a change advisory board, or hotfix. Project administrators can duplicate and edit them.
- **Automatic checks** from Jira: all issues in the release done, blocking links across projects, deployments recorded in Jira where available, and, when {{ quality }} is installed, its testing summary (optional; the app works without {{ quality }}).
- **Evidence per criterion,** including Confluence pages checked to exist.
- **Waivers** with reasons, and **approvals** by named roles, with a second person where the template asks for one.
- **Go is unavailable while the release is not ready.** Each signed decision is sealed with SHA-256 and chained to the previous one, so later changes are detected.
- **Governance report** across releases, as CSV or a printable record.
- Read-only access to Jira and Confluence, as the signed-in user.

## Documentation

- [Installation and onboarding](installation.md)
- [User guide](user-guide.md)
- [Administrator guide](admin-guide.md), including data, permissions and troubleshooting
