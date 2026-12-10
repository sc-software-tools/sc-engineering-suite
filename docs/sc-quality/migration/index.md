---
title: "Migrating to {{ quality }}"
description: "Move test cases, folders, plans and execution history from Xray, Zephyr Scale, Zephyr Essential and TestRail to {{ quality }}, with a dry run, resumable batches, a reconciliation report and reversal."
---

# Migrating to {{ quality }}

{{ quality }} can take test cases, folders, plans and execution history from **Xray**, **Zephyr Scale**, **Zephyr Essential** (formerly Zephyr Squad) and **TestRail**, from export files or from those tools' APIs.

!!! note "Verification status"
    Every format is tested with synthetic files written from each tool's public documentation, end to end through {{ quality }}. None has yet been checked against a live Xray, Zephyr or TestRail instance. Please run a dry run first and tell us if anything in your export is not recognised. See [sources and formats](sources.md).

Xray, Zephyr and TestRail are trademarks of their owners. {{ company }} is not affiliated with them.

## Two ways in

1. **Upload an export file in the app.** Open **Import and export, Migrate**, upload the file and follow the steps. Inside Jira the upload limit is 300 KB, so use this for small exports.
2. **Use the command line on your own machine,** for API access and large exports. `scq migrate` reads the other tool's API with **your own** credentials from environment variables, converts locally, and sends the result to {{ quality }} in parts. {{ quality }} never calls the other tool and never sees those credentials.

<figure markdown>
![The Migrate page listing the supported source formats with their verification status. Synthetic demo data.](../../assets/img/sc-quality/migrate.png)
<figcaption>Migrate: supported formats. Synthetic data.</figcaption>
</figure>

## Command line walk-through

Only an administrator of the target project can upload, plan, run or reverse a migration.

```sh
# Credentials only in environment variables, never in a file or on the command line
export TESTRAIL_USER=qa@example.test TESTRAIL_API_KEY=...

# 1. Read from the other tool's API (or skip this and use an export file)
npx scq migrate pull testrail --url https://acme.testrail.io --project 3 --out testrail.json

# 2. Offline: see what the file contains. Nothing is sent
npx scq migrate convert testrail.json

# 3. Dry run on {{ quality }}: nothing is written
npx scq migrate push testrail.json --project WEB --plan

# 4. Migrate, in resumable batches
npx scq migrate push testrail.json --project WEB --options options.json --run

# 5. Check the reconciliation report
npx scq migrate report <migration id>
```

Example dry run output:

```text
testrail (testrail-xml): 4 tests, 7 steps, 5 Jira links, 3 folders, 0 plans or cycles, 0 executions, ...
Dry run (nothing written): testsCreated 4, testsReused 0, testsWithoutSteps 0, links 4, packs 3, libraryFolders 3, ...
error: C1003: WEB-999 was not found, or you cannot see it (the test is migrated without this link)
```

`options.json` holds the same choices as the in-app mapping step, for example:

```json
{ "statusMap": { "Passed with issues": "passed", "Retest": "failed" }, "foldersAsPacks": false }
```

Other commands: `npx scq migrate status <id>`, `npx scq migrate resume <id>` (continue an interrupted migration) and `npx scq migrate reverse <id> --confirm`.

## What is carried over

| Source | In {{ quality }} |
| --- | --- |
| Test definition and title | A manual library test in the chosen project, version 1 |
| Steps and expected results | Steps. Test data is kept in the step text. Gherkin and unstructured definitions become one step |
| Preconditions | A first step "Preconditions: ...", or left out, as you choose |
| Earlier versions, when the source has them | Version history, oldest first |
| Folders and sections | Library folders, a `folder:<path>` tag, and a regression pack per folder |
| Labels, priority | Tags, for example `priority:High` |
| Jira issue associations | Links to work items the migrating user can see and may link to. Anything else is listed, never guessed |
| Plans, runs, cycles and test executions | Closed run plans, with environment and version |
| Executions and outcomes | Runs with the original date, duration, environment and version; status mapped per your status map |
| Step results | Step results on the matching step |
| Defect links | Kept on the run. No failure records are opened |
| Attachments | References only. Files stay in the source tool |
| Source ids and keys | External references, and the tag `migration:<id>` on every test |
| Executor names | Text on the run. Never mapped to Jira users |
| Custom fields without an equivalent | Not migrated |

Unknown or custom statuses become **inconclusive** until you map them. Nothing becomes "passed" unless the source clearly says passed.

## Safety

- **Dry run first.** The plan step only reads. It reports totals, problems (unknown or hidden issue keys, tests without steps), likely duplicates and unmapped statuses, with a preview.
- **Resumable.** The run works in bounded batches and saves a checkpoint after every created test. An interrupted run resumes where it stopped; nothing is created twice.
- **No duplicates across batches.** A test migrated by an earlier batch is reused, not copied.
- **Reconciliation.** The report compares what exists in {{ quality }} with the source totals, line by line, with the reasons for any difference. Errors download as CSV.
- **Reversal.** Reversing retires the tests the migration created, withdraws its runs from every report, and removes its links, tags, packs and plans. Anything changed since the import is kept and listed.
- **Audit.** Upload, start, completion and reversal are audit events.

## Limits

- Up to 50,000 tests, 500,000 executions and 20,000 cycles per migration. Split larger exports.
- 300 KB per uploaded file inside Jira; the command line sends any size in 500 KB parts.
- Very large migrations are better run as several exports.
