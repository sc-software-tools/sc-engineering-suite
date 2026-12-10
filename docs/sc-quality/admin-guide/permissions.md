---
title: Permissions and scopes
description: "How {{ quality }} roles come from Jira permissions, lead and approver roles, access holds, and the Atlassian scopes the app asks for with the reason for each."
---

# Permissions and scopes

## Roles come from Jira

Roles are worked out from Jira permissions, per project:

| Jira permission | {{ quality }} role |
| --- | --- |
| Browse projects | **Viewer**: read everything in that project |
| Create or edit issues | **Tester**: write tests, record runs, add evidence |
| Administer projects, or Jira administrator | **Admin** for that project |
| Granted in Administration | **Lead** (quarantine) or **approver** (concessions, sign-off, release decisions) |

- **Installation-wide settings** need admin in every project of the installation; in practice this means Jira site administrators.
- **Losing access in Jira removes it in {{ quality }}.** Every read of project content checks with Jira again in the same request, and so does every write, export and sign-off. Revoking an upload token, agent key or runner, or placing an access hold, applies at once. Jira itself can take a minute or more to reflect a permission change.
- **Granted roles never widen access.** A lead or approver role can only raise someone who can already browse the project.
- **Issue security levels apply.** Issues under a Jira issue security level are hidden from people outside the level, in every list, count and report. A report with hidden items says it is partial and cannot be saved or signed.
- **Anonymous and unlicensed Jira users are refused.**

## Access holds

For an urgent removal, an installation administrator can place an **access hold** in **Administration, Access holds**. It removes the person's {{ quality }} memberships and grants at once and stops them being restored from Jira until the hold is released. Use it when you cannot wait for Jira's own permission change to take effect.

## Scopes the app asks for

{{ quality }} reads and writes Jira and Confluence as the person using it, so their own permissions always apply. Scheduled jobs use the app's own read access only.

| Scope | Why |
| --- | --- |
| `read:jira-work` | Read issues, projects, sprints, versions, permissions and attachments, as the signed-in user |
| `write:jira-work` | As the signed-in user: save evidence as attachments on the story, create defects, issue links and comments, and run optional automation rules. As the app: write the counts-only `scq-quality-summary` issue property and Automation Composer job properties on the queue work item your team chose |
| `read:jira-user` | Show the signed-in user's display name (email is never stored) |
| `report:personal-data` | Atlassian's weekly personal data report, so closed accounts are anonymised |
| `read:space:confluence` | List the spaces a user can publish a report to, as that user |
| `read:page:confluence` | Find the parent page and the version of a page {{ quality }} published, as the user |
| `write:page:confluence` | Create or update the published report page, as the user |

## Addresses the app exposes

| Address | Used by | What it can do |
| --- | --- | --- |
| Upload address (`scq-ingest` web trigger) | Your CI | Accept result batches with an upload token. Replies are fixed messages; it cannot return data |
| Runner address (`scq-runner` web trigger) | Your Automation Composer runners | Claim jobs and report results with a runner token. Fixed replies only |
| Agent API (Forge app REST API) | The `scq` command line and AI assistants with an agent key | Not yet enabled; see [agent API](../api/agent.md) |
