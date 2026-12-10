---
title: "{{ quality }} administrator guide"
description: "For Jira administrators and the engineers who connect CI. How {{ quality }} is built, permissions, administration settings, limits, retention, capacity, upgrades and uninstalling."
---

# Administrator guide

This guide is for Jira administrators and the engineers who connect CI. Day-to-day use is in the [user guide](../user-guide/index.md).

## How {{ quality }} is built

{{ quality }} is an Atlassian Forge app: its screens, logic and storage all run on Atlassian's platform inside your site.

<figure markdown>
![Diagram. Everything runs inside your Jira Cloud site on the Atlassian platform, with no outside servers. Your CI pipeline sends results with an upload token to the site's upload address. The story panel and project page act as the signed-in user. Both feed the {{ quality }} engine, which handles reports, access control from Jira permissions, cost guards and audit. The engine uses Forge SQL (one database per site) and Jira data (issues, permissions, attachments), and scheduled jobs handle retention, privacy and history.](../../assets/img/sc-quality/architecture.png)
<figcaption>Everything runs inside your Jira site on Atlassian.</figcaption>
</figure>

- People use {{ quality }} through the story panel, the project page and the dashboard gadget, which act as the signed-in user.
- CI posts results to the site's own upload address with an upload token. Automation Composer runners use a separate runner address and token.
- The engine works out reports, enforces Jira permissions and usage limits, and records an audit trail.
- Data is kept in Forge SQL (one database per installation) and, for evidence, as Jira attachments.
- Scheduled jobs handle daily maintenance and retention, the weekly personal data report, and Jira status history for analytics.

## In this guide

| Page | What it covers |
| --- | --- |
| [Permissions and scopes](permissions.md) | Roles from Jira, lead and approver roles, the scopes the app asks for and why |
| [Administration settings](administration.md) | Every section of Settings, Administration |
| [Usage limits and licence states](usage-and-licence.md) | What happens at a limit, pausing uploads, licence lapses |
| [Data retention and capacity](data-retention.md) | Retention windows, storage accounting, warnings and the archive export |
| [Upgrades and uninstalling](upgrades-and-uninstall.md) | Updates, exports before uninstalling, what stays in Jira |

Also see [connecting CI](../automation/index.md), [troubleshooting](../troubleshooting.md) and [security and data handling](../security.md).
