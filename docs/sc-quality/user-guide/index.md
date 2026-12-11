---
title: "{{ quality }} user guide"
description: "The {{ quality }} user guide for testers, test leads, approvers and delivery managers. Where {{ quality }} appears in Jira, what each page is for, and who can do what."
---

# User guide

This guide is for testers, test leads, approvers and delivery managers. Administrators should also read the [administrator guide](../admin-guide/index.md).

## Where {{ quality }} appears in Jira

**On a story.** Open any story, bug or task. The first time, choose **{{ quality }}** from the issue's apps menu; Jira then keeps the panel on that issue. The panel shows the story's acceptance criteria, its tests, the latest results and the story's own completion status.

**On a project.** Open a Jira project and choose **{{ quality }}** in the project sidebar. This is the full app.

<figure markdown>
![The {{ quality }} Home page for a sprint: a status of Unknown with its reasons, key numbers for work items, pass rate, acceptance criteria covered, open defects and decisions waiting, and a Needs attention list. Synthetic demo data.](../../assets/img/sc-quality/home.png)
<figcaption>Home: where testing stands for the chosen scope and what needs attention. Synthetic data.</figcaption>
</figure>

| Page | What it is for | Guide |
| --- | --- | --- |
| Home | Where testing stands for a scope, what needs attention and what to do next | [Work items and Home](work-items.md) |
| My dashboard | Your own widgets, only you see them | [Work items and Home](work-items.md#my-dashboard) |
| Work items | Every work item with its testing status, filters and saved views | [Work items and Home](work-items.md) |
| Library | Every maintained test, its versions, health and history, in folders | [Library and reviews](library.md) |
| Composer | Compose automated scenarios from registered components, run by your own runner | [Automation Composer](composer.md) |
| Regression | Regression packs, active runs and history | [Regression packs and run plans](regression.md) |
| Execution | Run a test: the next one that is yours, or any test you choose | [Recording a result](regression.md#recording-a-result) |
| My work | Your tests to run, reviews to answer and concessions to sign off | [Running tests](regression.md#sharing-the-work-out), [reviews](library.md#reviews) and [concessions](failures.md#concessions) |
| Failures | Known failures, quarantine, defects, concessions and retests | [Failures, defects and concessions](failures.md) |
| Reports | Test completion reports, revisions, sign-off and exports | [Reports](reports.md) |
| Insights | Trends, flaky tests and workflow analytics | [Insights and journeys](insights.md) |
| Journeys | How stories across teams connect, and the tests they share | [Insights and journeys](insights.md#journeys) |
| Achievements, Contributions | Optional, private recognition of quality work | [Personal settings](settings.md#achievements-and-leaderboards) |
| Integrations | How automation results reach {{ quality }}, upload tokens and recent uploads | [Automation](../automation/index.md) |
| Import and export | Import test cases, migrate from another tool, export everything | [Import and export](import-export.md) |
| Settings | Your own preferences; administration for administrators | [Personal settings](settings.md) |

## What you can see and do

{{ quality }} follows Jira permissions. You see the projects you can browse in Jira, and your role comes from your Jira permissions:

| In Jira you can | In {{ quality }} you are |
| --- | --- |
| Browse the project | A **viewer**: you can read everything in that project |
| Create or edit issues | A **tester**: you can write tests, record runs and add evidence |
| Administer the project, or you are a Jira administrator | An **admin** for that project |

An {{ quality }} administrator can also make you a **lead** (quarantine) or an **approver** (concessions, sign-off and release decisions). Items in projects you cannot see are never shown; reports count them and say the view is partial.

## Principles worth knowing

- **Nobody types a status.** Statuses are worked out from recorded results, the build and environment they ran on, and the version of the test they proved.
- **A story with no tests is never complete.** It always counts as untested, unless someone records that no testing is required.
- **Done in Jira is not tested.** A story marked Done is not treated as tested.
- **History is kept.** Corrections are new records. Saved revisions and decisions are never edited.
