---
title: Upgrades and uninstalling
description: "How {{ quality }} updates are delivered, what to expect after an upgrade, what to export before uninstalling, and what stays in Jira afterwards."
---

# Upgrades and uninstalling

## Upgrades

- Atlassian delivers updates to Forge apps automatically.
- When an update needs new permissions, a site administrator is asked to consent before it applies.
- After an update that changes stored data, one instance applies the change while others wait, usually in a few seconds. Anyone who opens {{ quality }} meanwhile sees that it is updating; the page carries on by itself.
- Adding an index does not take the app offline. A fresh install is assumed only when the app can prove there is no data yet, so a passing read error never starts a storage change.
- Storage changes only add to what is there. Existing data is read as before.

## Before uninstalling

Export what you want to keep, from **Import and export**:

- **Download full export (JSON)**: every test, version, link, run, step result, evidence detail and the audit log, in the documented `scq.export/1` format. Needs an administrator of every project.
- **Download tests (CSV)**: the tests, in a form that imports back in.

{{ company }} keeps no copy of your data.

## Uninstalling

Uninstall {{ quality }} from **Apps, Manage apps** in Jira, and from Confluence if you installed it there.

| What | What happens |
| --- | --- |
| App storage (Forge SQL) | Atlassian soft-deletes it on uninstall and deletes it under its [data lifecycle for Forge hosted storage](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/). A reinstall within 21 days can be relinked to the old data on request to Atlassian. {{ company }} cannot read or restore it |
| Evidence attachments | Ordinary Jira attachments on your stories. They stay until someone deletes them in Jira |
| Bugs, links and comments created from {{ quality }} | Ordinary Jira content. It stays |
| Confluence pages published from {{ quality }} | Ordinary Confluence pages. They stay |
| The `scq-quality-summary` issue property | May stay on issues. It holds counts and status words only: no names, evidence or secrets |
