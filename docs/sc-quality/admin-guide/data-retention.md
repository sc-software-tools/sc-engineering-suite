---
title: Data retention and capacity
description: "How {{ quality }} keeps every figure while older runs move to an archive, the data classes and their windows, storage capacity levels, and how to verify, export and restore the archive."
---

# Data retention and capacity

{{ quality }} never deletes records to make room, and never deletes them silently. Older execution results move from the app database to an archive store as verified, compressed bundles. Reports, trends, flaky detection and history keep exactly the same figures after the move, and archived runs stay searchable and openable with the same permissions.

![Administration, Usage and limits, Retention and archive: a table of the data classes with where each is kept, the current window and what happens, then the windows an administrator can set and the switch to move runs sooner when storage is high](../../assets/img/sc-quality/retention-archive.png)

Open **Administration, Usage and limits, Retention and archive**. Only {{ quality }} administrators can change anything here, and every change is written to the audit log with the values before and after.

## Data classes

| Data | Where it is kept | Default | What can change it |
| --- | --- | --- | --- |
| Execution outcomes | The app database for a live window, then the archive store | Live for 90 days | An administrator sets the live window (7 to 3,650 days). When storage is high and **Move runs sooner** is on, runs move after 60 days at 75%, 30 at 90% and 14 at 95%, never fewer than 7. Moving is not removing |
| Governance and audit evidence: saved reports and revisions, sign-offs, release decisions, concessions, evidence records, failure records, the audit trail and every test version that was executed | The app database | Always kept | Nothing. These are never archived away and never deleted by {{ quality }} |
| Detailed step results | With their run (live, then archived) | Kept | An administrator can set a window after which archived step detail is removed |
| Intermediate retries | With their run | Kept | An administrator can set a window after which archived earlier attempts are removed. The final attempt and the retry counts stay |
| Diagnostic logs (upload summaries and warnings) | The app database | Kept | An administrator can set a window after which they are removed |
| Temporary data (write journal, per-minute meters, job leases) | The app database | Cleaned by the system | Not customer records |
| Statistical summaries | The app database | Per-run detail for 400 days, then yearly totals per test | An administrator sets the detail window (190 to 3,650 days). Counts are always kept, and the detail can be rebuilt from the archive |

**Removal needs confirmation.** A new or shorter removal window first shows what it would remove now; it is saved only after you confirm. Removals run only for windows an administrator saved, and each run is audited.

The panel suggests windows (step detail 1,095 days, retries 365, upload logs 90) but leaves them blank, which keeps everything.

## How the archive works

- An hourly job moves runs older than the live window. One job runs per installation at a time.
- Each bundle is written, read back and every hash checked before anything leaves the app database. An interrupted job resumes where it stopped, and running it twice changes nothing.
- The latest run of each test and environment, and every run a failure, evidence file, concession or correction points at, stays live.
- Archived runs keep their place in every count, so reports, Insights, flaky detection and history show the same numbers before and after.
- The archive uses Atlassian's Forge key-value store. It has a soft limit (20 GB by default). At the limit the job pauses with a warning and nothing is removed.

**Run the archive job now** starts a run at once. **Verify** reads every bundle back against the index. A bundle can be **exported** as a self-contained file after it passes that check, and **restored** from an export whose hashes match; a changed file is refused. Exports and restores are audited.

## Other retention

| What | Default | Who can change it |
| --- | --- | --- |
| Evidence files (Jira attachments added in {{ quality }}) | Kept | An administrator can choose to remove files after 30 to 3,650 days in **Administration, Retention**. The evidence record and its checksum stay, so sealed records stay checkable |
| Uploaded migration exports | Deleted 30 days after the migration finishes | Can be deleted sooner from the migration's page |
| Jira data mirrored for screens | Refreshed from Jira as people use the app | Not applicable |

## Storage capacity

Atlassian gives each production installation of a Forge app 1 GiB of Forge SQL storage, and limits each request to 1 MiB ([Forge SQL limits](https://developer.atlassian.com/platform/forge/limits-sql/)). Evidence files do not count: they are Jira attachments. Archived runs do not count either: they are in the key-value store.

**Usage and limits, Storage** shows the installation's estimated use against that limit, its growth and the months left at the current rate. Atlassian does not publish an API for an installation's exact use, so {{ quality }} estimates it from its own tables: at most once a day, when an administrator chooses **Measure now**, and more often when storage is high.

| Level | What happens |
| --- | --- |
| 50% | A notice for administrators |
| 75% | A warning; runs move to the archive sooner if that switch is on |
| 90% | A critical warning |
| 95% | New bulk data (CI uploads, imports, new packs) is refused with HTTP 507 and a message that nothing stored was removed. CI clients keep the batch and retry. Everything people do by hand is still accepted |
| 97.5% | Ordinary records (manual results, test changes, evidence records) are also refused. Saved reports, sign-offs, release decisions, concessions and audit entries are still accepted |
| 99.5% | Every new record is refused, with what an administrator can do. Reading, exporting, the archive job and retention still work, because they only free space |

Every refusal happens before anything is written, so nothing is half saved.

### Making room and getting uploads going again

1. Open **Usage and limits, Storage** and look at the largest tables.
2. In **Retention and archive**, shorten the live window, for all projects or only for the projects with the most automation. Nothing is removed: archived runs stay searchable, and every figure stays the same.
3. If your records policy allows it, set a window for upload logs.
4. Choose **Run the archive job now**, wait for it to finish, then choose **Measure now**.
5. Uploads are accepted again once use is below 95%. Your CI sends the batches it kept on its next run if you [keep the spool](../automation/ci-cd.md).

Tests, their versions, evidence records and signed records are never moved or removed. If they are what fills the database, [contact us](../../support/index.md) early, at the 75% warning.

## How much room you have

Measured on synthetic data, with the archive moving runs after 90 days:

| Organisation | Assumed monthly activity | Estimated time to the 95% level |
| --- | --- | --- |
| Small (about 50 users) | 20,000 automated results, 1,500 manual runs | Over 10 years |
| Medium (100 to 250 users) | 150,000 automated results, 6,000 manual runs | Over 10 years |
| Large (200,000 automated results, the monthly limit, with 6,000 tests) | 200,000 automated results, 6,000 manual runs | Over 10 years |
| Very large library (40,000 tests, 4,000 new a month) | 200,000 automated results, 40,000 manual runs | About 23 months |

These are estimates, not promises. Watch **Usage and limits, Storage**. Monthly volume has its own [usage limits](usage-and-licence.md#usage-limits).

## Archive export of cold run history

Separately from the archive, an administrator can export runs older than a chosen date, with their step results and evidence records, as a compressed JSON file with a SHA-256 manifest, from **Usage and limits, Storage, Archive cold run history**. The export is recorded in a ledger and the audit log. **Nothing is removed by exporting.**
