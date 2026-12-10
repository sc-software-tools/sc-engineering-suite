---
title: "{{ quality }} security and data handling"
description: "Where {{ quality }} keeps data, how access follows Jira permissions and issue security, evidence, tamper-evident records, uploads, credentials, logging, personal data and retention."
---
# Security and data handling

{{ quality }} runs on Atlassian, keeps its data in Atlassian, and lets Jira decide who sees what. This page describes the controls as they are built and tested today.

!!! note "No certification claims"
    It holds no security certification, and {{ company }} holds none. Nothing on this page claims compliance with any standard. It describes what the app does.

## Runs on Atlassian

- {{ quality }} is an Atlassian Forge app. Its screens, logic and storage run on Atlassian's platform.
- The app declares no external network access and no remote servers. It makes no calls outside Atlassian. The only network calls are to your own Jira and Confluence.
- Atlassian's tooling reports the app as eligible for the **Runs on Atlassian** programme. This is an eligibility check by Atlassian's tooling, not a certification.
- {{ company }} runs no servers for the app and has no access to your site's data.

## Where data lives

| Data | Where |
| --- | --- |
| Tests, steps, versions, acceptance criteria, runs, step results, failures, concessions, report revisions, release decisions, audit log, settings, usage counters | Forge SQL, one database per installation |
| A working copy of Jira information the user can already see (issue keys, summaries, descriptions, types, statuses, hierarchy, sprints, releases, links) | Forge SQL, refreshed from Jira as the signed-in user |
| Atlassian account IDs and display names | Forge SQL. Email addresses are never requested or stored |
| Each user's role per project, worked out from Jira permissions | Forge SQL, re-checked from Jira |
| Evidence files (screenshots, logs, videos) | Jira attachments on the story, created as the signed-in user. {{ quality }} keeps only the file name, type, size, checksum and attachment reference |
| Display preferences (theme, density, favourites) | Forge SQL, per user |
| Upload tokens, runner tokens and agent keys | Forge SQL, as SHA-256 hashes only |
| A counts-only testing summary (`scq-quality-summary`) | A Jira issue property on tested issues, readable by people and apps that can read the issue. No names |
| Automation Composer job definitions | Signed Jira issue properties on the queue work item your team chooses |

Forge SQL storage follows your site's data residency setting, as Atlassian provides it for Forge hosted storage.

## Permissions follow Jira

- **Identity comes from Atlassian.** The signed-in user is taken from the Forge context, never from anything the browser sends. Anonymous and unlicensed callers are refused.
- **Roles come from Jira.** Browse projects gives viewer, create or edit issues gives tester, and administer projects or Jira administrator gives admin. An {{ quality }} administrator can raise someone who can already browse a project to lead or approver; nothing in {{ quality }} can grant access that Jira refuses.
- **Every call is checked on the server.** Hiding a button is never the only control. Every read and write checks the user's role for that project.
- **Hidden means not found.** Items in projects you cannot see answer "not found", the same as items that do not exist, so their existence is not revealed.
- **Shared tests are reduced.** A test owned by one project and linked to a story in another shows only the steps that prove your story. The other project's steps, notes and details stay hidden.
- **Partial reports are labelled.** Items you cannot see are counted, never listed. A report with hidden items has the status Unknown and cannot be saved, signed off or published.
- **Point of use.** Writes and copies out of {{ quality }} (exports, publishing) re-check the person's Jira access at that moment, and any Jira error refuses the request rather than falling back to stored data.
- **Separation of duties.** Concessions need an approver on every project in scope, and nobody can approve their own request.
- **Project content is not kept for later.** When you open a screen, its frame appears at once and its content waits for the current answer from the server, which includes a fresh Jira permission check. The app never shows you a screen from memory. Content already on screen is marked **Updating** while it refreshes, and is removed as soon as the server refuses it or reports that your access changed. If a refresh fails because Jira or the network is briefly unavailable, the screen says so and shows when it was loaded; exports, evidence, administration and tokens are cleared instead.
- **Jira writes are made as you.** Defects, attachments, comments and Confluence pages are created as the signed-in user, so Jira and Confluence apply their own permissions on top of {{ quality }}'s.

### Jira issue security levels

Issues under a Jira issue security level are hidden from people outside that level everywhere in {{ quality }}: lists, counts, reports, Home, Insights, exports and the identifiers mentioned in free text. This has been tested in automated suites and checked on a development Jira site. Residual risks we know of:

- Jira itself can take a minute or more to reflect a permission or level change. {{ quality }} asks Jira about restricted issues on every request, so removing someone from a level takes effect as soon as Jira reflects it. Every read of project content also re-checks project access with Jira in the same request, and writes, exports, evidence, sign-off and decisions re-check at the moment of use. For an urgent removal an administrator can place an [access hold](admin-guide/permissions.md#access-holds).
- A person outside a level can tell that their view of a project is incomplete (reports are marked partial), but not what is hidden.
- Free text that describes a restricted story without naming it cannot be detected.

## Evidence

- Files are saved as Jira attachments on the story, so they follow your site's permissions and retention.
- Only allowed types are accepted: PNG, JPEG, GIF, WebP, MP4, WebM, PDF, plain text, JSON and CSV.
- The declared type is never trusted. Binary files must match their file signature, and text files must be valid UTF-8.
- File names are cleaned and shortened. There are no public links to evidence; every read goes through a permission check.
- Video segments are notes stored beside the file. The file itself is never changed.

## Tamper-evident records

{{ quality }} never edits or deletes saved report revisions, recorded run outcomes, policy versions or release decisions. Corrections are new records, and the storage layer refuses changes to these records.

Saved revisions and signed release decisions carry a SHA-256 seal. If a record is changed outside {{ quality }}, for example directly in the database, the seal check fails and {{ quality }} shows it. This makes the records **tamper-evident, not tamper-proof**: a change can be detected, not prevented by the seal itself.

Every significant action is written to an audit log, and every administration change is recorded with its before and after values.

## Automation uploads

- Upload tokens are random, shown once, stored only as SHA-256 hashes, and expire (90 days by default, at most 365).
- A token can only upload for its own project and repository.
- The upload address gives fixed replies only. It accepts results; it cannot return data.
- Results files are parsed with protections against oversized and malicious input. For example, XML documents with entity declarations are refused outright.
- The client tools redact likely secrets (keys, tokens, passwords and credentials in URLs) from failure messages before sending. This is a safety net, not a guarantee, so keep secrets out of test output.
- Which branch can change a test's official steps is set on the server by a project admin. A batch cannot choose its own trusted branch.

## Other credentials

- **Runner tokens** for Automation Composer are separate from upload tokens, stored only as hashes, and grant no read access. Jobs reach runners as signed definitions; a runner refuses anything altered or already used.
- **Agent keys** for the command line and AI assistants are scoped, expire after at most 90 days, are stored only as hashes, and every use is audited. See [agent API](api/agent.md).

## Exports

Exports (HTML, PDF, CSV and text) are generated from the permission-filtered report, so they never contain more than the person can see on screen. Exported HTML contains no script.

## Personal data

{{ quality }} stores Atlassian account IDs and display names only. It never stores email addresses or other profile details. A weekly job uses Atlassian's personal data reporting so that closed accounts are anonymised to "Former user".

Anything people type into tests, runs or notes is stored as typed. Please do not put sensitive personal data in test content.

## Logs

Production logs record counts, outcomes and error types only. They contain no customer content, names, account IDs or issue keys. Logs stay in Atlassian's developer console.

## Retention and deletion

- Older runs move to an archive in Atlassian's Forge key-value store, verified before anything leaves the database, and keep counting in every report. Nothing is removed unless an administrator sets a removal window, and governance records (saved reports, sign-offs, decisions, concessions, evidence and failure records, the audit log) are never removed. See [data retention and capacity](admin-guide/data-retention.md).
- When a usage or storage limit is reached, nothing is deleted to make room. If the subscription is not active, data stays readable and exportable and nothing is deleted.
- On uninstall, the app's stored data is handled under Atlassian's data lifecycle for Forge hosted storage. {{ company }} keeps no copy. Evidence attachments and bugs created from {{ quality }} are ordinary Jira content and stay in Jira.

## Reporting a security issue

Please report suspected vulnerabilities privately. See [how to report a security issue](../security/index.md#reporting-a-security-issue). Do not post details in public issues or discussions.
