---
title: "{{ auditpack }} administrator guide"
description: "Administering {{ auditpack }}. Templates, storage, archiving, site usage and essential mode, data and permissions, personal data and seals, and troubleshooting."
---

# Administrator guide

## Templates

**Templates** shows each pack template: which evidence a pack needs, by section. Built-in templates are fixed; save a copy to change sections, required flags and issue types. Each save is a new version, and packs keep the version they used.

## Storage and archiving

The **Evidence packs** page shows storage used by stored packs against the installation's pack limit. Packs are stored compressed.

- At 80% of the limit a warning is shown; at the limit, new packs are refused. Nothing is removed automatically.
- Packs older than 24 months are listed as due for archive.
- **Archive** (Jira administrators only), from a pack's page: the app first saves the pack's JSON export, then removes the pack's content and keeps its row, seal and link in the chain. An archived pack shows "Archived, seal kept" in the integrity check, and later packs still link to it.

## Site usage and essential mode

**Site usage** (Jira administrators) shows requests, pack generation and storage. The app limits requests per person and per site, pack generation per hour and per day, and integrity checks per hour. In **essential mode**, no new packs or integrity runs are started; packs can still be opened, verified and exported with the viewer's permissions.

## Data and permissions

- **Reads Jira and Confluence as the person who generates or opens a pack.** Lists show only packs whose every project the viewer can browse now. Opening a pack checks each issue again; issues the viewer cannot see are hidden.
- **Stores in Forge SQL (compressed):** issue keys and titles, a one-line detail per evidence item, history entries (what changed, when, and the account ID of who changed it), links, development information, approval states, Confluence page existence and version, and the {{ quality }} testing hint; exceptions and their approvers; an activity log; account IDs and display names in a separate people table. Issue description text is never stored.
- **Creates nothing in Jira or Confluence.**

### Personal data and seals

Each pack is sealed over account IDs only; names are kept outside the seal. When Atlassian reports an account as closed, its name becomes "Former user" and the seal stays valid. The account ID stays inside sealed packs, because removing it would break the evidence record.

## Retention

Packs are not deleted automatically. They can be archived as above. On uninstall, Atlassian deletes the app's storage under its [data lifecycle for Forge hosted storage](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/); keep the JSON exports you need first.

## If the subscription is not active

Nothing is deleted or hidden. A read-only banner explains the state on every screen, and the server refuses changes with the same message. Atlassian keeps the app available for 60 days after the end of the billing or evaluation period unless a site administrator removes it; reinstalling within 21 days brings the data back. During an evaluation a banner shows the end date when Atlassian supplies it, and everything works.

- **Still works:** Packs, seal verification, the integrity check, history, activity, every export, admin controls, and archiving a pack (its export is handed over first and the seal is kept).
- **Paused until a site administrator subscribes again:** Generating packs, templates, and adding or withdrawing exceptions.

## Troubleshooting

| Symptom | Likely cause and fix |
| --- | --- |
| A pack is not in the list | You cannot browse one of its projects |
| Export is refused | You cannot see every issue in the pack |
| "Linked Confluence page not found, or you cannot see it" | The page was deleted or trashed, is on another site, or you cannot see it. The app is also needed in Confluence on the same site |
| New packs are refused | The pack storage limit is reached, a generation limit was reached, or essential mode is on. Archive old packs or wait |
| Generation refuses a very large scope | The pack would be too large to store. Narrow the scope, for example fewer projects or a shorter period |
| "Seal check failed" | The stored pack was changed outside the app. Contact your site administrator and compare with a JSON export |
| Archive is not offered | Only Jira administrators can archive |

Still stuck? See [getting help](../support/index.md).
