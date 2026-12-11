---
title: "{{ flow }} user guide"
description: "Using {{ flow }}. Overview and recommendations, flow, rework, blocked work and dependencies, sprints, trends and the management report."
---

# User guide

Choose a **team** at the top: a project, or a board or saved filter that has been added. Every figure is for that team and the reporting period (the last 28 days by default), compared with the previous period of the same length. Figures cover only projects you can browse in Jira.

## Overview

Key figures (completed issues, cycle time median and 85th percentile, flow efficiency, first-time acceptance and work in progress), then the **recommendations** for the team, most important first.

Each recommendation says what it found, what to try, and **why**: the rule, the threshold, this period's value against the previous period, and the issues behind it, so you can check it yourself.

| Rule | Fires when |
| --- | --- |
| Low flow efficiency | Completed work spent less than the threshold share of its cycle time actively worked on |
| High rework | More than the threshold share of completed issues moved backwards or were reopened |
| Blocked time | Blocked time took more than the threshold share of cycle time, or an open issue has been blocked longer than the day limit |
| Bottleneck | One status held more than the threshold share of all in-progress time |
| Frequent handoffs | Completed issues changed assignee more than the threshold number of times on average. It counts handoffs; it does not identify anyone |
| Sprint predictability | Over the last closed sprints (up to three), too little committed work was completed, or scope changed too much |
| Cross-team dependencies | Open issues are blocked by unfinished issues in other projects, or cross-project work took much longer |
| Ageing work in progress | Too much work in progress is older than the 85th percentile cycle time |
| Cycle time rising | The 85th percentile cycle time grew by more than the threshold |
| Work in progress growing | Work in progress grew while more work was started than finished |

Thresholds are set by an administrator in Settings.

## Flow

How time splits into active, waiting and blocked time for finished issues, and time spent in each status.

<figure markdown>
![The Flow tab showing cycle time split into active, waiting and blocked time. Synthetic demo data.](../assets/img/delivery-insight/flow.png)
<figcaption>Flow: where the time goes. Synthetic data.</figcaption>
</figure>

## Rework

Issues that moved backwards in the workflow or were reopened after they were done, with the most common backward move.

## Blocked and dependencies

Work that is blocked now, and open issues blocked by unfinished issues in other projects.

## Sprints

For each sprint: committed, added, removed, completed and carried-over issues, the share of committed work done, and scope change. Choose a sprint and **Build report** for a sprint report covering commitment, scope change, carry-over, flow figures and the top recommendations, ready to paste into Confluence or email, or download it as Markdown or HTML.

<figure markdown>
![The Sprints tab with committed, added, removed, completed and carried-over issues per sprint, and the sprint report builder. Synthetic demo data.](../assets/img/delivery-insight/sprints.png)
<figcaption>Sprints and the sprint report. Synthetic data.</figcaption>
</figure>

## Trends

The key figures over recent periods, so you can see whether a change helped.

## Management report

A report across teams for managers, downloadable as HTML, Markdown or CSV. Administrators can **save a copy** to keep a record of the report at that date.

## How figures are worked out

- Time is counted from Jira's status history. Status categories and status names decide whether time is active, waiting or blocked; flagged time counts as blocked.
- **Working days only** leaves weekends out. Working hours and public holidays are not modelled.
- Workflow order is inferred from the order issues first visit statuses; an administrator can override how a status counts.

## Appearance

The palette button at the foot of the menu changes how the app looks for you, and nobody else: ready-made presets, a theme that matches your Jira (or light, dark or OLED dark), an accent colour, spacing, motion, and themes you make yourself. Every colour is checked for contrast before you can use it. Colours that carry meaning, such as passed and failed, never change.

Your choice is remembered in your browser. **Back to the standard look** undoes it.
