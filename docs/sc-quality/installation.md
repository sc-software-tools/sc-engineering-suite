---
title: "Installing {{ quality }}"
description: "Requirements, installing {{ quality }} in Jira Cloud, consenting to permissions, first use, the optional Confluence install, the dashboard gadget and connecting CI."
---

# Installation and onboarding

!!! note "Not yet on the Atlassian Marketplace"
    {{ quality }} cannot be installed from the Marketplace yet. This page describes how installation works today, so you can plan for it.

## Requirements

- **Jira Cloud.** {{ quality }} is an Atlassian Forge app for Jira Cloud. It does not run on Jira Data Center or Server.
- **A Jira site administrator** to install it and consent to its permissions.
- **Confluence Cloud on the same site** (optional), only if you want to publish reports to Confluence.
- **No project changes.** {{ quality }} needs no new issue types, fields, screens or workflow changes.

## Install

1. As a site administrator, install {{ quality }} from its Atlassian Marketplace listing, once it is live.
2. Review and accept the permissions it asks for. Each one is explained in [permissions and scopes](admin-guide/permissions.md). {{ quality }} reads and writes Jira as the signed-in user, so Jira's own permissions always apply.
3. Wait about five minutes. {{ quality }} prepares its storage for your site in the background. You can open it from a project's sidebar straight away: the page says about how long is left, you can close it, and it fills in on its own when it is ready.
4. Open a story and add the **{{ quality }}** panel from the issue's apps menu. Jira keeps the panel on that issue from then on.
5. As a site administrator, open **Settings, Administration** to review the report policy, environments, and lead and approver roles. See [administration settings](admin-guide/administration.md).

## Optional steps

| Step | What to do |
| --- | --- |
| Publish reports to Confluence | Install {{ quality }} in Confluence on the same site as well. Atlassian lists it as a separate install. Without it everything else works, and the publish dialog explains what is missing. |
| Dashboards | Add the **{{ quality }} test completion** gadget to any Jira dashboard and choose a project, epic, release or saved filter. |
| Automated results | A project administrator creates an upload token on **Integrations**, then follows [connecting CI](automation/index.md). |
| Existing test cases | Import from Excel, Word or CSV on **Import and export**, or [migrate](migration/index.md) from Xray, Zephyr or TestRail. |
| Command line and AI assistants | See [API, CLI and MCP](api/index.md). |

## Onboarding your team

Nothing needs setting up before people can test. A good first week is described in [your first week](onboarding.md). In short:

1. **Testers** open a story they are working on, add the panel, and write and run a test there.
2. **Test leads** look at **Home** for the current sprint and the **Library** for health flags.
3. **Approvers** are named in **Administration, Lead and approver roles**. Until then nobody can approve concessions or sign off reports.
4. **Automation engineers** connect one pipeline, so automated results appear next to manual ones.

The app also offers a short guided tour on Home, chosen by role.

## Upgrades

Atlassian delivers updates to Forge apps automatically. When an update needs new permissions, a site administrator is asked to consent before it applies. Most updates apply without anyone noticing. An update that changes stored data applies that change once, in a few seconds; anyone who opens {{ quality }} meanwhile sees that it is updating, and the page carries on by itself. Adding an index never takes the app offline, and a passing read error is never mistaken for an update. See [upgrades and uninstalling](admin-guide/upgrades-and-uninstall.md).
