---
title: Migrated data and uninstalling
description: "Where data migrated into {{ quality }} is kept, how long the uploaded export is kept, how to delete or reverse a migration, and what happens on uninstall."
---

# Migrated data and uninstalling

| What | Where | Kept |
| --- | --- | --- |
| The uploaded export or API dump | {{ quality }}'s storage on your site | Deleted by daily maintenance 30 days after the migration finished, was reversed or stopped, or was uploaded and never run. Never while a migration is running |
| Tests, steps, folders, plans and links | {{ quality }}'s storage, like any other test | Tagged `migration:<id>` |
| Historical results | {{ quality }}'s storage, as runs | The installation's step detail [retention](../admin-guide/data-retention.md) applies, as for any run |
| Attachments from the source tool | Not copied | References only; files stay in the source tool |
| Migration record, report and errors | {{ quality }}'s storage | Kept with the audit history |
| Anything in Jira | A migration writes no Jira attachments | |

## Deleting

- **The uploaded export, now:** open the completed migration and choose **Delete the uploaded export**. The person who uploaded it or an administrator of the target project can do this. The record, report and everything migrated stay.
- **What a migration created:** choose **Reverse this migration** (or `npx scq migrate reverse <id> --confirm`). Tests are retired, results stop counting in reports, links are retired, and packs and plans are removed. Anything changed since the import is kept and listed.
- **Names from the source tool.** Run notes can contain the names of people who ran tests in the source tool, as the export gave them. They are not Jira accounts, so the weekly closed-account process does not change them, and reversal does not remove them. To avoid storing them, remove the executor column from the export before uploading it.

## Uninstalling

Export what you want to keep first, from **Import and export, Export everything**. On uninstall, Atlassian handles {{ quality }}'s storage under its [data lifecycle for Forge hosted storage](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/). The source tool is never changed by a migration.
