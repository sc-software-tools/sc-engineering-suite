---
title: "{{ releaseready }} administrator guide"
description: "Administering {{ releaseready }}. Roles, templates, usage and essential mode, data and permissions, retention and troubleshooting."
---

# Administrator guide

## Roles

**Roles** names who owns and approves each kind of criterion in a project: release manager, engineering, quality, security, change approval (CAB), operations and business owner. Project administrators can do everything. A role nobody holds can be updated by anyone who can edit issues, but approvals always need the role or an administrator.

<figure markdown>
![The Sign-off roles page with seven roles and the people who hold them. Synthetic demo data.](../assets/img/release-readiness/roles.png)
<figcaption>Sign-off roles. Synthetic data.</figcaption>
</figure>

## Templates

**Templates** lists the built-in templates (Standard release, Major release with CAB, Hotfix) and your own. A template says which criteria apply, their area, owner role, whether they are required, whether they need approval (or a second person), how much evidence they need and which automatic check applies. Built-in templates cannot be changed; project administrators duplicate and edit them. A release keeps the template version it started with.

## Usage and essential mode

**Usage** (Jira administrators only) shows requests and Jira refreshes today and storage use. The app limits requests per person and per site, and Jira refreshes per hour. Over the refresh budget, or in **essential mode**, a release page shows the stored Jira information with its time and a banner. Signing a decision always reads Jira first.

## Data and permissions

- **Reads Jira and Confluence as the signed-in user.** People see releases in projects they can browse.
- **Stores in Forge SQL:** checklists and criteria, templates, evidence references (links, and Confluence page references with their title), waivers and reasons, approvals and roles, signed decisions with their justification and seal, a governance history and an audit log; account IDs and display names of people who act in the app. Email addresses are never stored.
- **Creates nothing in Jira or Confluence.**
- **Closed accounts** become "Former user" through Atlassian's weekly personal data reporting.

## Retention

Signed decisions and their history are kept while the app is installed; nothing is removed automatically. On uninstall, Atlassian deletes the app's storage under its [data lifecycle for Forge hosted storage](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/).

## If the subscription is not active

Nothing is deleted or hidden. A read-only banner explains the state on every screen, and the server refuses changes with the same message. Atlassian keeps the app available for 60 days after the end of the billing or evaluation period unless a site administrator removes it; reinstalling within 21 days brings the data back. During an evaluation a banner shows the end date when Atlassian supplies it, and everything works.

- **Still works:** Checklists, sealed decisions and their verification, governance reports, decision and governance exports, admin controls, and removing a role.
- **Paused until a site administrator subscribes again:** New checklists, criteria, evidence, approvals, decisions and templates, adding roles, and refreshing Jira signals (screens show the stored signals with their time).

## Troubleshooting

| Symptom | Likely cause and fix |
| --- | --- |
| Go is unavailable | The release is not ready. Resolve or waive the blockers listed |
| A Confluence page shows "Not checked" | The page is on another site, or the app is not installed in Confluence on this site |
| A Confluence page is refused | The page does not exist, or you cannot see it |
| Testing shows no results | {{ quality }} is not installed, or the release's issues have no testing summary yet. Confirm testing by hand with a quality approval |
| No deployments are shown | Your tools do not send deployment information to Jira, or it cannot be read. The app reports nothing rather than guess |
| An approval is refused | You do not hold the criterion's role, or the criterion needs a second person and you marked it met |
| The release page shows an older time and a banner | Essential mode is on, or the Jira refresh budget was reached. Stored information is shown |
| A seal check failed | The decision record was changed outside the app. Contact your site administrator |

Still stuck? See [getting help](../support/index.md).
