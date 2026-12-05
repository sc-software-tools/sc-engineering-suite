---
title: SC Quality
description: SC Quality is test management inside Jira. Test in the story, record runs and evidence, and get test completion reports worked out from recorded results. In development.
section: sc-quality
status: In development
ogimage: assets/img/sc-quality/icon-512.png
updated: 5 December 2026
---
# SC Quality

<p class="lead">Test management and quality engineering inside Jira. You test in the story, and the reports work themselves out from what you record.</p>

:::note Not yet available
SC Quality is in development and coming to the Atlassian Marketplace. This documentation describes the app as it is built and tested today. Features may change before it is listed.
:::

## What it does

SC Quality appears in two places in Jira: a testing panel on every story, and a full app on each project's SC Quality tab. It needs no new issue types, fields or project configuration.

- **Test in the story.** Acceptance criteria are read from the story description and shown with their coverage. Write tests with steps, run them step by step from the keyboard, and attach screenshots, logs and videos as evidence. Evidence is saved as Jira attachments on the story.
- **Reports nobody types.** A test completion report answers "is this done?" for a ticket, a group of tickets, an epic, an initiative, a sprint, a release, a project, a JQL query or a saved filter. It has one overall status (Complete, Complete with concessions, In progress, Not met or Unknown) with every reason listed.
- **A living test library.** Every test keeps its versions with a word-by-word diff. Results stay attached to the version they proved, so a pass on an older version shows as stale, never as current proof. Health flags show duplicates, tests never run, changed tests, unlinked tests and flaky tests.
- **Failures that stay honest.** A failed test opens a failure record that stays open until a retest passes on a build that contains the fix. Raise a real Jira bug from a failed run, with steps, results and evidence filled in. Quarantine and concessions are recorded and never turn a failure into a pass.
- **Automation results arrive on their own.** Results from Playwright, JUnit XML, .NET TRX, pytest JSON reports, Cucumber JSON and Cypress mochawesome appear in the library with readable steps and history. Issue keys in test names or tags link results to stories.
- **Release decisions.** Turn any report into a Go, Go with conditions or No go recommendation against your release policy. An approver records the decision, which is sealed so that later changes made outside SC Quality are detected.
- **Share it where people look.** Export reports as HTML or CSV, publish them to Confluence, or add the test completion gadget to a Jira dashboard.
- **Exploratory testing without clutter.** Record exploratory sessions against a story. Promote a session to the library only when it is worth repeating.
- **Bring your tests in, take everything out.** Import test cases from Excel, Word or CSV with a preview and a dry run. Administrators can export the whole installation in one documented format.

## Screenshots

These screenshots come from a development build running with fictional data. The interface may change before release.

<div class="shots">
<figure><img src="/assets/img/sc-quality/light-02-story-panel.png" alt="A story with the SC Quality testing panel: overall status Complete with approved concessions, three acceptance criteria with their coverage, and two tests with their latest results." width="1440" height="900" loading="lazy"><figcaption>Testing on the story: acceptance criteria coverage, tests and the story's own status.</figcaption></figure>
<figure><img src="/assets/img/sc-quality/light-05-tcr-executive-initiative.png" alt="An executive test completion report for an initiative showing the status Not met, the four reasons in order, and key numbers such as work items, distinct tests, pass rate and open defects." width="1440" height="900" loading="lazy"><figcaption>A test completion report for an initiative, with every reason it is not yet complete.</figcaption></figure>
<figure><img src="/assets/img/sc-quality/light-01-home-matrix.png" alt="The Home page listing every story in a sprint with its testing state, acceptance criteria coverage, result counts, defects and next action." width="1440" height="900" loading="lazy"><figcaption>Home: every story in scope with its results, coverage, defects and the next thing to do.</figcaption></figure>
<figure><img src="/assets/img/sc-quality/dark-08-library-version-diff.png" alt="The test library in the dark theme, with a test open on its Versions tab comparing version 1 and version 2 and highlighting the changed step." width="1440" height="900" loading="lazy"><figcaption>The library in the dark theme, comparing two versions of a test.</figcaption></figure>
</div>

## Built for Atlassian

- Runs on Atlassian Forge. Screens, logic and storage run on Atlassian's platform, and the app makes no calls outside Atlassian.
- Permissions follow Jira. People see the projects they can browse, and their role comes from their Jira permissions.
- Evidence is stored as Jira attachments, under your site's own permissions and retention.
- Reports, revisions and release decisions are tamper-evident: SC Quality never edits them, and a change made outside the app shows as a failed seal check.

Read [Security and data handling](/sc-quality/security/) for the detail.

## Documentation

- [User guide](/sc-quality/user-guide/): for testers, test leads, approvers and delivery managers.
- [Administrator guide](/sc-quality/admin-guide/): for Jira administrators and the engineers who connect CI.
- [Installation](/sc-quality/installation/): what installing will involve once the app is listed.
- [Privacy policy](/sc-quality/privacy/) (draft) and [changelog](/sc-quality/changelog/).
- [Support](/sc-quality/support/): how to get help and report a security issue.
