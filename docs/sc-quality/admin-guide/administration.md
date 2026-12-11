---
title: Administration settings
description: "Every section of {{ quality }}'s Settings, Administration page. Report policy, environments, roles, Jira automation, retention, usage and limits, access holds, the change log and engagement."
---

# Administration settings

**Settings, Administration** holds the installation settings. Only {{ quality }} administrators (admins of every project in the installation, in practice Jira site administrators) can see or change them, and every change is recorded in the change log with its before and after values.

<figure markdown>
![The Administration page with sections for testing policy, configuration, security and data, and engagement, showing the report policy with acceptance criteria coverage and negative coverage set to Advisory. Synthetic demo data.](../../assets/img/sc-quality/administration.png)
<figcaption>Administration, Report policy. Synthetic data.</figcaption>
</figure>

## Testing policy

### Report policy

- **Acceptance criteria coverage** and **negative coverage**: off, advisory (the default) or gate. Advisory shows uncovered criteria but never blocks completion. Gate keeps a story with an uncovered criterion In progress.
- **Environment rule**: whether results from any environment count, or only a chosen one. Reports can still ask for another environment.

### Exploratory completion

By default a story with only exploratory sessions stays In progress. For a project you add here, an authorised person can confirm that the agreed exploratory objectives were completed, evidence was recorded and findings were reviewed. You choose who can approve (tester, lead or approver and above), whether the person who ran a session may approve it, and whether evidence is required. The approval is an audited record; it never creates a passing result or changes a pass rate.

### Acceptance criteria fields

Acceptance criteria are always read from the description. If your teams write them in a Jira custom field, add up to 10 fields here (by field id, such as `customfield_10050`), optionally for some projects only. Their criteria are read too, with the field name shown as the source.

### Library health

The thresholds at which Library health suggests a review. Findings are suggestions only: nothing is retired, merged or changed until a person confirms it.

### Defects and quarantine

- The longest quarantine allowed (30 days by default).
- **Automatic defects** for new failures from CI: off by default. When on, they apply only to allowlisted repositories, the environments you choose and the trusted branch, with duplicate detection, hourly limits and outage suppression (a batch with more new failures than a threshold creates nothing and records an alert). Every decision is audited.

### Workflow statuses

How your Jira statuses map to stages, for workflow analytics in Insights.

### Work item types

Which Jira issue types count as stories, epics and initiatives, for Home, Work items and reports.

## Configuration

### Environments

Environment names, their aliases (so `stage` and `staging` count as one) and which are trusted.

### Jira automation

Optional rules that comment on or move a story when its tests pass or fail. Off by default, with a dry-run mode so you can see what a rule would do first.

### Lead and approver roles

Who can quarantine (leads) and who can approve concessions, sign off revisions and record release decisions (approvers), per project.

## Security and data

### Access holds

Remove a person's access at once; see [permissions](permissions.md#access-holds).

### Retention

How long detailed step results are kept, and an optional window after which evidence files are removed. See [data retention and capacity](data-retention.md).

### Usage and limits

Usage against your limits, storage, a switch to pause automation uploads, and limits you can tighten. See [usage limits and licence states](usage-and-licence.md).

### Change log

Every administration change, with who made it, when, and the values before and after.

## Engagement

### Achievements, engagement and recognition

Achievements and leaderboards: off or on, private by default, points and daily caps. **Settings, Workflow** also lets you switch review requests off and set leaderboard seasons and challenges.

**Uploaded pictures.** People can upload a picture as their icon. It is shrunk to a small square first (40 KB at most), each person has one, and a new upload replaces the old. Turn off **Allow uploaded pictures** to refuse uploads and show existing pictures as initials; built icons stay available. The **Uploaded pictures** list shows every picture, including on private profiles, so you can remove one that should not be there. The person goes back to their initials, and the change log records who removed it and why.

## Agent access

Agent keys, for the command line and AI assistants, are not part of the first release; **Settings, Agent access** appears when they are. See [API, CLI and MCP](../api/index.md).
