---
title: Installing SC Quality
description: What installing SC Quality in Jira Cloud will involve once it is listed on the Atlassian Marketplace: requirements, consent to permissions, first use, the optional Confluence install and uninstalling.
section: sc-quality
status: In development
ogimage: assets/img/sc-quality/icon-512.png
updated: 5 December 2026
---
# Installing SC Quality

:::note Not yet available
SC Quality is coming to the Atlassian Marketplace and cannot be installed yet. This page describes how installation will work once it is listed, based on how the app installs today.
:::

## Requirements

- **Jira Cloud.** SC Quality is an Atlassian Forge app for Jira Cloud. It does not run on Jira Data Center or Server.
- **A Jira site administrator** to install it and consent to its permissions.
- **Confluence Cloud on the same site** (optional), only if you want to publish reports to Confluence.
- **No project changes.** SC Quality needs no new issue types, fields, screens or workflow changes.

## Install

1. As a site administrator, install SC Quality from its Atlassian Marketplace listing, once it is live.
2. Review and accept the permissions it asks for. Each one is explained in the [administrator guide](/sc-quality/admin-guide/#permissions). SC Quality acts as the signed-in user, so Jira's own permissions always apply.
3. Open any project's **SC Quality** tab once. The first use sets up storage for the site; this takes about a minute and the page retries on its own.
4. Open a story and add the **SC Quality** panel from the issue's apps menu. Jira keeps the panel on that issue from then on.
5. As a site administrator, open **Settings, Administration** to review the report policy, environments, and lead and approver roles.

## Optional steps

- **Publishing to Confluence.** To let people publish reports to Confluence, install SC Quality in Confluence on the same site as well. Atlassian lists it as a separate install. Without it everything else works, and the publish dialog explains what is missing.
- **Dashboards.** Add the **SC Quality test completion** gadget to any Jira dashboard.
- **CI results.** Create an upload token on the **Integrations** page and follow [Connecting CI](/sc-quality/admin-guide/#connecting-ci). The client tools are not yet published.
- **Existing tests.** Import test cases from Excel, Word or CSV on the **Import and export** page.

## Upgrades

Atlassian delivers updates to Forge apps. When an update needs new permissions, a site administrator is asked to consent before it applies. After an upgrade that changes storage, the first person to open SC Quality may see the setting-up message for about a minute.

## Uninstalling

1. Optionally, export your data first: an administrator can export the whole installation from **Import and export** in the documented `scq.export/1` format, or export tests as CSV.
2. Uninstall SC Quality from **Apps, Manage apps** in Jira, and from Confluence if you installed it there.

SC Quality's stored data is held in Atlassian's Forge storage for your site and is removed under [Atlassian's data lifecycle for Forge hosted storage](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/). SC Software holds no copy. Evidence files are ordinary Jira attachments on your stories, so they stay in Jira until someone deletes them there. Bugs created from SC Quality are ordinary Jira issues and also stay.
