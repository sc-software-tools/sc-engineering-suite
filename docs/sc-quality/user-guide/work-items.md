---
title: Work items and Home
description: "{{ quality }} Home, Work items and My dashboard. Scopes, testing statuses, filters, saved views and the next action for every work item."
---

# Work items and Home

**Home** answers "where are we for this scope, and what next?". **Work items** is the item-by-item list. Both use the same calculation as [reports](reports.md), so their figures always match.


## Home

Choose a scope at the top (for example a sprint or a release). Home shows:

- the report status and one sentence on what is outstanding, with **How this is worked out** for the full detail;
- key numbers: work items in scope, pass rate, acceptance criteria covered, open defects and decisions waiting;
- testing-status counts you can click through to Work items;
- **Needs attention**: the most urgent items;
- the top failures in this scope, open regression runs and recent activity.

Everyone sees the same Home page. **My dashboard** is the one you arrange yourself. Inside a Jira project, the lists of sprints, releases and epics show that project's own; **Show other projects** adds the rest.

**Save current view** keeps the scope and filters for later. A short guided tour, chosen by role, is offered on Home for new users.

## Work items

<figure markdown>
![The Work items page listing work items with their testing status, acceptance criteria coverage, failed results, defects and next action. Synthetic demo data.](../../assets/img/sc-quality/work-items.png)
<figcaption>Work items: every item in scope with its testing status and next action. Synthetic data.</figcaption>
</figure>

**Scopes:** one project or up to ten selected projects, a sprint, a release, an epic, an initiative or a team, and inside Jira a JQL query or a saved filter.

**Filters:** testing status, work item type, Jira status, assignee, updated date range, text, and saved views. Rows are paged on the server.

**Testing statuses:**

| Status | Meaning |
| --- | --- |
| No tests | The item has no tests |
| Incomplete | Tests are still to run |
| Failed | A test is failing |
| Retest needed | A retest is pending, or a result is stale |
| Needs testing | Any of the four above |
| AC gaps | An acceptance criterion is not covered |
| Open defects | A linked defect is not done |
| Pending concessions | A concession is waiting for a decision |
| Testing complete | Required testing passed |
| Ready for completion | Testing complete, no open defect, no pending concession, and the Jira status is not yet done |
| No testing required | Someone recorded that the item needs no testing |

Filters, sort order and the page you were on are kept when you open an item and come back.

Each row shows the next action, for example "Fix, link a defect or request a concession".

Which Jira issue types count as stories, epics and initiatives is set by an administrator in **Administration, Work item types**.

## My dashboard

**My dashboard** is a personal set of widgets that only you see. To make it your start page, choose it in **Settings, Personal**.
