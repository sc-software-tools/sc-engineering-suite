---
title: Reports
description: "{{ quality }} test completion reports. Scopes including JQL and saved filters, the five statuses, executive and detailed views, revisions and sign-off, exports, Confluence publishing and the dashboard gadget."
---

# Reports

A test completion report answers "is this done?" for any scope, worked out from recorded results. Nobody types it.

<figure markdown>
![An executive test completion report for an initiative, showing its overall status, the reasons in order and key numbers. Synthetic demo data.](../../assets/img/sc-quality/report-initiative.png)
<figcaption>A test completion report for an initiative. Synthetic data.</figcaption>
</figure>

## Choosing a scope

On **Reports**, choose the project first (it starts on the one you are in), then what to cover: a ticket, a group of tickets, an epic, an initiative, a sprint, a release (fix version) or a whole project. Epics and initiatives include everything beneath them, without counting shared tests twice.

Inside Jira you can also scope a report by a **JQL query** or a **saved filter**. Jira runs the query as you. If a query matches more issues than a report can include, the report says so; such a report cannot be saved or signed off, so narrow the query first.

## The status

Every report has one overall status, with the reasons listed underneath:

| Status | Meaning |
| --- | --- |
| Complete | Every required test passed on the right build, and criteria are covered as your policy requires |
| Complete with concessions | Complete except for failures an approver has accepted in writing |
| In progress | Tests are still to run, blocked, or waiting for a retest |
| Not met | A required test is failing with no approved concession |
| Unknown | Part of the scope is hidden from you, or there is nothing to judge |

- A story marked Done in Jira is not treated as tested.
- A fixed defect only counts once the test is retested on a build that contains the fix.
- Which environment's results count by default is set in the [report policy](../admin-guide/administration.md#report-policy). You can choose another environment for one report.

## Two views

The **executive** view shows the status, a plain summary, the key numbers, whether the tests were reviewed, and a breakdown by team. Choose a number to see what it counts: work items open in Jira, and tests, failures and defects open in the report. The **detailed** view lists every story with each test link's result, the reason, the build, the environment and the evidence.

## Saving and signing off

- **Save revision** freezes the report as it is now. Saved revisions can never be edited, and each carries a seal that shows if it was changed outside {{ quality }}.
- An approver can **Sign off** a revision with a rationale.
- Later, compare a revision with the live report to see what changed.
- A report with hidden items cannot be saved or signed off, so a partial view is never presented as complete.

## Sharing

| Option | What you get |
| --- | --- |
| Copy summary | A short text summary for chat |
| Export | HTML, PDF or CSV with the same numbers as the screen. Exported HTML contains no script. Administrators can set up report templates for HTML exports |
| Publish to Confluence | A page in a space and under a parent page you choose, created as you, so Confluence applies your permissions. Publishing again updates the same page with a version note. Needs {{ quality }} installed in Confluence on the same site |
| Dashboard gadget | Add **{{ quality }} test completion** to a Jira dashboard and choose a project, epic, release or saved filter. It shows the status and key numbers, kept current from recorded results |

Exports and published pages are generated from the report you can see, so they never contain more than you can see on screen.
