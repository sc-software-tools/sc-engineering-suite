---
title: SC Quality security and data handling
description: Where SC Quality keeps data, how access follows Jira permissions, evidence as Jira attachments, tamper-evident records, uploads, logging, personal data and retention.
section: sc-quality
status: In development
toc: true
ogimage: assets/img/sc-quality/icon-512.png
updated: 5 December 2026
---
# Security and data handling

<p class="lead">SC Quality runs on Atlassian, keeps its data in Atlassian, and lets Jira decide who sees what. This page describes the controls as they are built and tested today.</p>

:::note No certification claims
SC Quality is in development. It holds no security certification, and SC Software holds none. Nothing on this page claims compliance with any standard. It describes what the app does.
:::

## Runs on Atlassian

- SC Quality is an Atlassian Forge app. Its screens, logic and storage run on Atlassian's platform.
- The app declares no external network access and no remote servers. It makes no calls outside Atlassian. The only network calls are to your own Jira and Confluence.
- Atlassian's tooling reports the app as eligible for the **Runs on Atlassian** programme. This is an eligibility check by Atlassian's tooling, not a certification.
- SC Software runs no servers for the app and has no access to your site's data.

## Where data lives

| Data | Where |
| --- | --- |
| Tests, steps, versions, acceptance criteria, runs, step results, failures, concessions, report revisions, release decisions, audit log, settings, usage counters | Forge SQL, one database per installation |
| A working copy of Jira information the user can already see (issue keys, summaries, types, statuses, sprints, releases, links) | Forge SQL, refreshed from Jira as the signed-in user |
| Atlassian account IDs and display names | Forge SQL. Email addresses are never requested or stored |
| Each user's role per project, worked out from Jira permissions | Forge SQL, re-checked from Jira |
| Evidence files (screenshots, logs, videos) | Jira attachments on the story, created as the signed-in user. SC Quality keeps only the file name, type, size, checksum and attachment reference |
| Display preferences (theme, density, favourites) | Forge SQL, per user |

Forge SQL storage follows your site's data residency setting, as Atlassian provides it for Forge hosted storage.

## Permissions follow Jira

- **Identity comes from Atlassian.** The signed-in user is taken from the Forge context, never from anything the browser sends. Anonymous and unlicensed callers are refused.
- **Roles come from Jira.** Browse projects gives viewer, create or edit issues gives tester, and administer projects or Jira administrator gives admin. An SC Quality administrator can raise someone who can already browse a project to lead or approver; nothing in SC Quality can grant access that Jira refuses.
- **Every call is checked on the server.** Hiding a button is never the only control. Every read and write checks the user's role for that project.
- **Hidden means not found.** Items in projects you cannot see answer "not found", the same as items that do not exist, so their existence is not revealed.
- **Shared tests are reduced.** A test owned by one project and linked to a story in another shows only the steps that prove your story. The other project's steps, notes and details stay hidden.
- **Partial reports are labelled.** Items you cannot see are counted, never listed. A report with hidden items has the status Unknown and cannot be saved, signed off or published.
- **Separation of duties.** Concessions need an approver on every project in scope, and nobody can approve their own request.
- **Jira writes are made as you.** Defects, attachments, comments and Confluence pages are created as the signed-in user, so Jira and Confluence apply their own permissions on top of SC Quality's.

:::warn Known limitation
Jira issue security levels are not yet applied to project-wide reports and navigation. A person who can browse a project could see the summary and testing state of an issue in that project that sits under an issue security level they are not in. The story panel and JQL or saved-filter reports do respect issue security, because Jira runs those reads as the user. This is planned to be closed before SC Quality is listed.
:::

## Evidence

- Files are saved as Jira attachments on the story, so they follow your site's permissions and retention.
- Only allowed types are accepted: PNG, JPEG, GIF, WebP, MP4, WebM, PDF, plain text, JSON and CSV.
- The declared type is never trusted. Binary files must match their file signature, and text files must be valid UTF-8.
- File names are cleaned and shortened. There are no public links to evidence; every read goes through a permission check.
- Video segments are notes stored beside the file. The file itself is never changed.

## Tamper-evident records

SC Quality never edits or deletes saved report revisions, recorded run outcomes, policy versions or release decisions. Corrections are new records, and the storage layer refuses changes to these records.

Saved revisions and signed release decisions carry a SHA-256 seal. If a record is changed outside SC Quality, for example directly in the database, the seal check fails and SC Quality shows it. This makes the records **tamper-evident, not tamper-proof**: a change can be detected, not prevented by the seal itself.

Every significant action is written to an audit log, and every administration change is recorded with its before and after values.

## Automation uploads

- Upload tokens are random, shown once and stored only as SHA-256 hashes.
- A token can only upload for its own project and repository.
- The upload address gives fixed replies only. It accepts results; it cannot return data.
- Results files are parsed with protections against oversized and malicious input. For example, XML documents with entity declarations are refused outright.
- The client tools redact likely secrets (keys, tokens, passwords and credentials in URLs) from failure messages before sending. This is a safety net, not a guarantee, so keep secrets out of test output.
- Which branch can change a test's official steps is set on the server by a project admin. A batch cannot choose its own trusted branch.

## Exports

Exports (HTML, CSV and text) are generated from the permission-filtered report, so they never contain more than the person can see on screen. Exported HTML contains no script.

## Personal data

SC Quality stores Atlassian account IDs and display names only. It never stores email addresses or other profile details. A weekly job uses Atlassian's personal data reporting so that closed accounts are anonymised to "Former user".

Anything people type into tests, runs or notes is stored as typed. Please do not put sensitive personal data in test content.

## Logs

Production logs record counts, outcomes and error types only. They contain no customer content, names, account IDs or issue keys. Logs stay in Atlassian's developer console.

## Retention and deletion

- A daily job trims detailed step results after the retention period set in **Administration, Retention**. Run outcomes, latest runs, failure records, evidence records and saved revisions are always kept.
- When a usage limit is reached, nothing is deleted to make room. If a licence lapses, data stays readable and nothing is deleted.
- On uninstall, the app's stored data is handled under Atlassian's data lifecycle for Forge hosted storage. SC Software keeps no copy. Evidence attachments and bugs created from SC Quality are ordinary Jira content and stay in Jira.

## Reporting a security issue

Please report suspected vulnerabilities privately. See [how to report a security issue](/security/#reporting-a-security-issue). Do not post details in public issues or discussions.
