---
title: "{{ flow }}"
description: "{{ flow }} for Jira Cloud. Explainable, team-level flow figures and improvement recommendations from your Jira history."
---

# {{ flow }}

Explainable flow figures and improvement advice from your Jira history. Team level only.

!!! note "Not yet on the Atlassian Marketplace"
    This app is built and tested inside Jira Cloud on a development site and is not yet available.

<figure markdown>
![The {{ flow }} Overview for a synthetic team: completed issues, cycle time median and 85th percentile, flow efficiency, first-time acceptance and work in progress compared with the previous period, then a high-priority recommendation that "Ready for QA" is the bottleneck, with the rule, threshold and the issues behind it. Synthetic demo data.](../assets/img/delivery-insight/overview.png)
<figcaption>Overview: key figures against the previous period, and recommendations with their evidence. Synthetic data.</figcaption>
</figure>

## The problem it addresses

Jira records every status change, but it is hard to turn that history into a clear answer to simple questions. Where does work wait? How long does it really take to go from started to done? Which items keep coming back? Teams often export data to spreadsheets to find out, and the answers are out of date by the time they are shared.

## What it does

- **Cycle and lead time,** with active, waiting and blocked time split using Jira's status categories, the status name and the Flagged field.
- **Rework,** reopens and first-time acceptance, with the most common backward move named.
- **Ageing work in progress,** blocked work and cross-project dependencies.
- **Sprint predictability:** committed, added, removed, completed and carried work for every sprint.
- **Ten rule-based recommendations,** each with its threshold, the measured value, the previous period and the Jira issues behind it. The same history always gives the same answer. No AI.
- **Team level only.** No individual figures, and no people's names or account IDs stored.
- **Projects, boards and saved filters** as teams, with calendar-day or working-day counting.
- **Sprint and management reports** as Markdown, HTML or CSV, and saved copies.
- **Optional {{ quality }} context:** when {{ quality }} is installed, its counts-only testing summary is shown as context. It never changes a figure.

## Built for Atlassian

- Runs on Atlassian Forge, reads Jira as the signed-in user, and keeps its data in your Atlassian site.
- Read-only access to Jira: it creates nothing in Jira.
- Issues with a Jira issue security level are never stored.

## Documentation

- [Installation and onboarding](installation.md)
- [User guide](user-guide.md)
- [Administrator guide](admin-guide.md), including data, permissions and troubleshooting
