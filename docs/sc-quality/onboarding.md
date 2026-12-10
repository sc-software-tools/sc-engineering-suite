---
title: "Your first week with {{ quality }}"
description: "A practical first week with {{ quality }} for testers, leads, approvers and automation engineers, using only what Jira already has."
---

# Your first week

{{ quality }} does not ask you to build test plans, cycles or folder trees before you start. Testing starts on the stories you are already working on, and reports follow from what you record. This page suggests a first week by role.

## Day 1: test one story

1. Open a story in the current sprint and add the **{{ quality }}** panel from the issue's apps menu.
2. If the description has a list under a line such as "Acceptance criteria:", the criteria appear as AC1, AC2 and so on. If not, add them in the panel.
3. Click **Add test** (or press ++n++), give the test a title, choose the criterion it covers, type the steps and press ++ctrl+enter++.
4. Click **Run**, check the environment and build, mark each step with ++p++, ++f++, ++b++ or ++s++, and save the run.

The panel's status changes as soon as the run is saved. Read [testing a story](user-guide/testing-a-story.md) for the detail.

## Day 2: look at the sprint

Open the project's **{{ quality }}** page. **Home** shows the sprint's completion with the reasons behind it, what needs attention and the most urgent items. **Work items** lists every story with its testing state, with filters and saved views. See [work items and Home](user-guide/work-items.md).

## Day 3: name leads and approvers

An {{ quality }} administrator (in practice a Jira site administrator) opens **Settings, Administration, Lead and approver roles** and names:

- **leads**, who can quarantine flaky failures;
- **approvers**, who can approve concessions, sign off report revisions and record release decisions.

A role can only be given to someone who can already browse the project in Jira. See [permissions](admin-guide/permissions.md).

## Day 4: connect one pipeline

An automation engineer creates an upload token on **Integrations** for one project and one repository, adds `sc-quality.json` to the repository, and adds the reporter or an import step to the existing test job. Automated tests then appear in the **Library** with their history. See [connecting CI](automation/index.md).

## Day 5: a report and a decision

1. On **Reports**, choose the sprint or release and read the status and reasons.
2. **Save revision** freezes it; an approver can **Sign off**.
3. **Release decision** turns the report into a Go, Go with conditions or No go recommendation against your release policy.

See [reports](user-guide/reports.md) and [release decisions](user-guide/release-decisions.md).

## Bringing existing tests

If you have test cases in spreadsheets or documents, [import](user-guide/import-export.md) them with a preview and a dry run. Coming from Xray, Zephyr or TestRail? See [migration](migration/index.md).
