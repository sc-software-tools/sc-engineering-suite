---
title: "{{ suite }}"
description: "Documentation and support for {{ company }}'s apps for Jira Cloud. {{ quality }}, {{ flow }}, {{ releaseready }} and {{ auditpack }}."
hide:
  - navigation
  - toc
---

# {{ suite }}

Focused Jira apps that run on Atlassian and keep your data there. Made by {{ company }}.

The suite is a family of four apps for engineering teams who already plan and track their work in Jira Cloud. Each app runs on Atlassian Forge, follows the permissions you have already set in Jira, and keeps its data in your Atlassian site. None of the apps is on the Atlassian Marketplace yet: this site describes them as they are built and tested today.

<div class="grid cards" markdown>

-   ![](assets/img/sc-quality/icon.svg){ .app-icon } **[{{ quality }}](sc-quality/index.md)**

    ---

    Test management on the Jira story, with live test completion reports. Test inside the story, record runs and evidence, connect your automated tests, and get a report for any ticket, epic, sprint or release.

    [Overview](sc-quality/index.md) · [Install](sc-quality/installation.md) · [User guide](sc-quality/user-guide/index.md) · [Automation](sc-quality/automation/index.md)

-   ![](assets/img/delivery-insight-icon.svg){ .app-icon } **[{{ flow }}](delivery-insight/index.md)**

    ---

    Explainable flow figures and improvement advice from your Jira history. Team level only.

    [Overview](delivery-insight/index.md) · [User guide](delivery-insight/user-guide.md)

-   ![](assets/img/release-readiness-icon.svg){ .app-icon } **[{{ releaseready }}](release-readiness/index.md)**

    ---

    A clear go or no-go for every Jira release, with a sealed decision record.

    [Overview](release-readiness/index.md) · [User guide](release-readiness/user-guide.md)

-   ![](assets/img/audit-evidence-icon.svg){ .app-icon } **[{{ auditpack }}](audit-evidence/index.md)**

    ---

    Sealed evidence packs from Jira that show what is missing, not just what exists.

    [Overview](audit-evidence/index.md) · [User guide](audit-evidence/user-guide.md)

</div>

## How the suite is built

- **Inside Atlassian.** The apps are built on Atlassian Forge, so screens, logic and storage run on Atlassian's platform. None of them declares outside network access, and {{ company }} runs no servers that hold your data.
- **Your permissions.** People see what Jira already lets them see. Reads are made as the signed-in user, and every request is checked on the server.
- **No tracking.** No analytics, advertising or third-party processors in the apps or on this site.
- **Honest records.** Results, decisions and evidence are recorded as they happened. Corrections are new records, and sealed records show when they have been changed outside the app.

Read more in the [security overview](security/index.md).

## Find what you need

| I want to | Go to |
| --- | --- |
| Install an app and get started | [{{ quality }} installation](sc-quality/installation.md), [{{ flow }}](delivery-insight/installation.md), [{{ releaseready }}](release-readiness/installation.md), [{{ auditpack }}](audit-evidence/installation.md) |
| Connect automated tests from CI | [{{ quality }} automation](sc-quality/automation/index.md) and [CI/CD pipelines](sc-quality/automation/ci-cd.md) |
| Move from another test management tool | [Migration to {{ quality }}](sc-quality/migration/index.md) |
| Use {{ quality }} from a terminal or an AI assistant | [API, CLI and MCP](sc-quality/api/index.md) |
| Fix a problem | [Troubleshooting](sc-quality/troubleshooting.md), then [getting help](support/index.md) |
| Check how data is handled | [Security overview](security/index.md), [privacy policy](privacy/index.md) |

Use the search box at the top of every page to search all documentation.
