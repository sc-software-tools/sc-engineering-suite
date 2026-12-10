---
title: "{{ auditpack }}"
description: "{{ auditpack }} for Jira Cloud. Sealed evidence packs from Jira history, links and approvals that list missing evidence first."
---

# {{ auditpack }}

Sealed evidence packs from Jira that show what is missing, not just what exists.

!!! note "Not yet on the Atlassian Marketplace"
    This app is built and tested inside Jira Cloud on a development site and is not yet available.

<figure markdown>
![An evidence pack for a release: 68% of required evidence found, the result Evidence missing, 15 gaps, 8 issues and Seal verified, with the list of missing evidence per issue and section, and Record exception beside each. Synthetic demo data.](../assets/img/audit-evidence/pack.png)
<figcaption>An evidence pack: gaps first, with the seal checked. Synthetic data.</figcaption>
</figure>

## The problem it addresses

When an auditor or a customer asks how a change was planned, reviewed, tested and approved, the evidence usually exists, but it is spread across issues, pages, attachments and comments. Gathering it by hand takes days, and it is easy to miss something or include something that should not be shared.

## What it does

- **Evidence packs** for a release, a change record, a project or an audit period, built from Jira as the person who generates them, across up to 10 projects.
- **Missing evidence first,** with the reason for each gap, and exceptions recorded with an approver.
- **Evidence from where it already lives:** issue history, links, development information, Jira Service Management approval states, linked Confluence pages (checked to exist) and, when {{ quality }} is installed, its testing summary (optional).
- **Sealed and checkable.** Every pack is sealed with SHA-256 and chained to the previous pack. Export it as JSON and check the seal yourself; the integrity check verifies every pack.
- **Permission-aware.** People see only packs for projects they can browse.
- **References, not copies.** Linked documents are referenced, and issue descriptions are checked for presence only.
- Read-only access to Jira and Confluence.

The app helps teams prepare evidence. It is not a certification, and it does not by itself show compliance with any standard.

## Documentation

- [Installation and onboarding](installation.md)
- [User guide](user-guide.md)
- [Administrator guide](admin-guide.md), including data, permissions and troubleshooting
