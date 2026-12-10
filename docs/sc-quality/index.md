---
title: "{{ quality }}"
description: "{{ quality }} is test management inside Jira Cloud. Test in the story, record runs and evidence, connect automated tests, and get test completion reports worked out from recorded results."
---

# {{ quality }}

Test management on the Jira story, with live test completion reports. You test in the story, and the reports work themselves out from what you record.

!!! note "Not yet on the Atlassian Marketplace"
    {{ quality }} is built and tested inside Jira Cloud and is preparing for the Atlassian Marketplace. It cannot be installed from the Marketplace yet. This documentation describes the app as it is built today; features may change before it is listed.

<figure markdown>
![A Jira story open in {{ quality }}: the story description with three acceptance criteria, the {{ quality }} testing panel showing the status Complete, a bar of five passed and one failed result, every criterion passed, and the story's tests below. Synthetic demo data.](../assets/img/sc-quality/story-panel.png)
<figcaption>Testing on the story: acceptance criteria, coverage, tests and the story's own status. Synthetic data.</figcaption>
</figure>

## What it does

{{ quality }} appears in two places in Jira: a testing panel on every story, and a full app on each project's {{ quality }} page. It needs no new issue types, fields or project configuration, and no mandatory test plans, cycles or folders.

- **Test in the story.** Acceptance criteria are read from the story description and shown with their coverage. Write tests with steps, run them step by step from the keyboard, and attach screenshots, logs and videos as evidence. Inside Jira, evidence is saved as attachments on the story.
- **Reports nobody types.** A test completion report answers "is this done?" for a ticket, a group of tickets, an epic, an initiative, a sprint, a release, a project, a JQL query or a saved filter. It has one overall status (Complete, Complete with concessions, In progress, Not met or Unknown) with every reason listed.
- **A living test library.** Every test keeps its versions with a word-by-word diff. Results stay attached to the version they proved, so a pass on an older version shows as stale. Health flags show duplicates, tests never run, changed tests, unlinked tests and flaky tests. Folders, saved filters and server-side search keep large libraries usable.
- **Failures that stay honest.** A failed test opens a failure record that stays open until a retest passes on a build that contains the fix. Raise a real Jira bug from a failed run with steps, results and evidence filled in. Quarantine and concessions are recorded and never turn a failure into a pass.
- **Automation results arrive on their own.** Results from Playwright, JUnit XML, .NET (TRX, NUnit, xUnit), pytest, Cucumber, Cypress, Postman (Newman) and Bruno appear in the library with readable steps where the framework provides them, and with their history. Issue keys in test names or tags link results to stories.
- **Release decisions.** Turn any report into a Go, Go with conditions or No go recommendation against your release policy. An approver records the decision, which is sealed so that later changes made outside {{ quality }} are detected.
- **Share it where people look.** Export reports as HTML, PDF or CSV, publish them to Confluence, or add the test completion gadget to a Jira dashboard.
- **Bring your tests in, take everything out.** Import test cases from Excel, Word or CSV, or migrate from Xray, Zephyr or TestRail exports. Administrators can export the whole installation in one documented format.
- **Terminals and AI assistants.** The `scq` command line and an MCP server give read access to reports, failures, the library and release recommendations, with the same permissions as the app.

## Built for Atlassian

- Runs on Atlassian Forge. Screens, logic and storage run on Atlassian's platform, and the app makes no calls outside Atlassian.
- Permissions follow Jira. People see the projects they can browse, and their role comes from their Jira permissions.
- Evidence is stored as Jira attachments, under your site's own permissions and retention.
- Report revisions and release decisions are tamper-evident: {{ quality }} never edits them, and a change made outside the app shows as a failed seal check.

Read [Security and data handling](security.md) for the detail.

## Where to start

<div class="grid cards" markdown>

-   **Administrators**

    ---

    [Install and set up](installation.md), then read the [administrator guide](admin-guide/index.md).

-   **Testers and test leads**

    ---

    Read [your first week](onboarding.md) and the [user guide](user-guide/index.md).

-   **Automation engineers**

    ---

    [Connect CI](automation/index.md) with Playwright, JUnit XML and other formats, then add it to your [pipeline](automation/ci-cd.md).

-   **Moving from another tool**

    ---

    [Migrate](migration/index.md) from Xray, Zephyr or TestRail, or [import](user-guide/import-export.md) spreadsheets.

</div>
