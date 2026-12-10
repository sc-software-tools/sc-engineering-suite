---
title: "Troubleshooting {{ quality }}"
description: "Common {{ quality }} problems and how to fix them. Setting up, permissions, panels, CI uploads and HTTP statuses, reports, defects, imports and migrations."
---

# Troubleshooting

## Getting started

| Symptom | Likely cause and fix |
| --- | --- |
| "{{ quality }} is setting up storage for this site" | First use after install. Wait about a minute; the page retries on its own |
| {{ quality }} says it is updating | An update is applying a change to stored data, usually in a few seconds. Wait; the page carries on by itself. If it lasts more than a few minutes, contact support |
| A banner says {{ quality }} is read-only | The site's subscription is not active. Everything stays readable and exportable; a site administrator subscribes again in Atlassian Administration. See [licence states](admin-guide/usage-and-licence.md#licence-states) |
| A CI upload answers 402 | Same cause: the subscription is not active. The client keeps the batch in its spool and sends it later |
| A screen says "Not refreshed" with a time | The last refresh failed for a passing reason (busy, network). The screen shows what was loaded at that time and tries again; nothing is lost |
| The panel is missing on an issue | Add it once from the issue's apps menu; Jira then keeps it |
| A user sees no projects, or only a read-only view | Their Jira permissions: Browse projects to see a project, Create or Edit issues to test |
| Administration is not shown | Only people who are admins of every project in the installation (in practice Jira site administrators) get it |
| Someone still sees a project after their Jira access was removed | Jira can take a minute or more to reflect the change. {{ quality }} asks Jira on every request, so access ends with the first request after that; content already open on their screen goes at its next refresh. For an urgent removal, place an [access hold](admin-guide/permissions.md#access-holds) |

## CI uploads

Run `npx scq dry-run` first: it checks the configuration and shows what would be sent.

| Symptom | Likely cause and fix |
| --- | --- |
| 401 | Missing, mistyped, expired or revoked token. Check the `SCQ_TOKEN` secret, or create a new token |
| 403 | The token belongs to a different project or repository than the batch: check `projectKey` and `repo` in `sc-quality.json`. Or the licence is not active (the message says so) |
| 413 | A request was too large. Use the client tools, which split large runs, or lower `maxBatchBytes` |
| 429 | An upload or volume limit was reached. Results stay in the spool; `npx scq publish` sends them later |
| 503 | Uploads are paused by an administrator, or {{ quality }} has not been opened in Jira yet on this site. Results stay in the spool |
| 507 | Storage is full. Results stay in the spool. An administrator should look at [capacity](admin-guide/data-retention.md#storage-capacity) |
| A batch is in `.scq/spool/rejected/` | The server refused it permanently. The file holds the reason. Fix the cause and re-run the tests |
| An automated test's steps did not change | The run was not on the trusted branch, or the step list was incomplete (for example the test failed early or was skipped) |
| Results do not appear on a story | Check the issue key in the test name, tag or annotation. Keys that do not exist or that the upload cannot see are reported as notes in the output. Keys in branch names are never linked |
| `npx scq` runs something else | Install `@sc-quality/cli` in the project first; an unrelated package is called `scq` |
| "Invalid {{ quality }} configuration" | The message lists the problem, for example a credential-looking key in `sc-quality.json`, or a `serverUrl` with credentials or plain `http` |

## Reports and decisions

| Symptom | Likely cause and fix |
| --- | --- |
| A report says Unknown | Part of the scope is hidden from you, or there is nothing to judge yet |
| A report cannot be saved or signed | It has hidden items, or its JQL query matched more issues than a report can include. Ask someone who can see the whole scope, or narrow the query |
| A story is Done in Jira but not complete | Done in Jira is not tested. Record results, or record that no testing is required |
| A fixed defect still shows retest pending | The test must pass on the fix build or a later one. Record the fix build on the defect |
| Record fix is refused | The Jira bug is not done yet. Fixes are recorded only once Jira shows the bug as done |
| A result shows as stale | The test or its acceptance criterion changed since it ran. Run it again |
| Sign decision is not available | Only approvers can sign, and only against a saved policy version |
| A seal check failed | The record was changed outside {{ quality }}. Contact your site administrator; the original values cannot be recovered from {{ quality }} |
| Publish to Confluence is refused | {{ quality }} is not installed in Confluence on this site, or you cannot add pages in that space |

## Import and migration

| Symptom | Likely cause and fix |
| --- | --- |
| Import refused a file | Check the size (300 KB inside Jira), the format (.xlsx, .docx, .csv) and the errors listed by row in the preview |
| A migration link was skipped (code C1003) | The issue does not exist or the migrating user cannot see it. The test is migrated without the link |
| A migrated status became inconclusive | Map it in the status mapping (or `statusMap` in `options.json`) |
| A migration stopped | Resume it: `npx scq migrate resume <id>`. Nothing is created twice |

Still stuck? See [getting help](support.md).
