---
title: "{{ flow }} administrator guide"
description: "Administering {{ flow }}. Settings, usage and essential mode, data and permissions, retention, removing a project's data and troubleshooting."
---

# Administrator guide

## Settings

**Settings** (per team) are changed by project administrators:

<figure markdown>
![The Settings tab with the reporting period, how time is counted (calendar days or working days only) and a table of how each Jira status counts, with the reason and a control to change it. Synthetic demo data.](../assets/img/delivery-insight/settings.png)
<figcaption>Settings: period, calendar and status classification. Synthetic data.</figcaption>
</figure>

- **Reporting period:** how many days to compare; the previous period has the same length.
- **How time is counted:** calendar days, or working days only.
- **How each status counts:** to do, active, waiting, blocked or done. The app starts from Jira's status category and the status name, and explains its choice; change a status if your team uses it differently, for example a review step that is really a queue.
- **Thresholds** for each recommendation rule.
- **Saved reports:** every saved management report is kept unless you choose to keep only the newest 12, 26, 52 or 104.

## Usage and essential mode

Jira administrators see requests, synchronisation and storage use. The app limits requests per person and per site so a runaway script cannot exhaust the site's resources; over a limit it answers again a moment later.

**Essential mode** (in Settings) stops synchronisation, recalculation and new saved reports, and shows the stored figures with the time they were calculated and a banner. Permission checks are unchanged. Use it if the app is causing load you need to stop at once.

## Data and permissions

- **Reads Jira as the signed-in user.** Project, board and saved filter access is checked on every request. A project you cannot browse answers "not found".
- **Within a visible project everyone sees the same figures.** Data is stored once per site.
- **What is stored:** for the projects, boards and saved filters your team adds: issue keys, summaries (first 255 characters), types, status changes and their times, flag changes, sprint membership, sprint names and goals, links, settings, saved report copies and usage counters.
- **No people data.** Assignee changes become anonymous per-issue markers; no account IDs or names are stored. Figures are team-level only.
- **Restricted issues** (with a Jira issue security level) are never stored.
- **Nothing is written to Jira.**

## Retention

- Finished work older than 365 days is dropped, and there is a per-project cap on stored issues. The data is a copy of Jira's and is synchronised again on demand.
- An administrator can remove a project's data at any time from Settings.
- On uninstall, Atlassian deletes the app's storage under its [data lifecycle for Forge hosted storage](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/).

## If the subscription is not active

Nothing is deleted or hidden. A read-only banner explains the state on every screen, and the server refuses changes with the same message. Atlassian keeps the app available for 60 days after the end of the billing or evaluation period unless a site administrator removes it; reinstalling within 21 days brings the data back. During an evaluation a banner shows the end date when Atlassian supplies it, and everything works.

- **Still works:** All analyses, sprint and management reports, saved snapshots, CSV, HTML and Markdown exports, admin controls, and forgetting a project.
- **Paused until a site administrator subscribes again:** Jira syncs, adding boards or filters, saving snapshots and project settings.

## Troubleshooting

| Symptom | Likely cause and fix |
| --- | --- |
| "Not enough history" | The project has too little finished work in the period. Choose a longer period, or wait |
| A board or saved filter is missing from the team picker | You cannot see it in Jira, or it has not been added on the global page |
| An issue that no longer matches a saved filter still counts | Synchronisation only sees issues that still match. Remove the project's data and synchronise again |
| Times look wrong for a status | Check how that status counts in Settings |
| No bottleneck is reported | The workflow has only one in-progress status, so there is nothing to compare |
| Figures show a banner with an older time | Essential mode is on, or a usage limit was reached. Stored figures are shown |
| A request is refused for a moment | A per-person or per-site request limit was reached. Try again shortly |

Still stuck? See [getting help](../support/index.md).
