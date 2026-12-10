---
title: Usage limits and licence states
description: "{{ quality }} usage limits, what happens when one is reached, pausing automation uploads, tightening limits, and how the app behaves during an evaluation and when a subscription is not active."
---

# Usage limits and licence states

## Usage limits

{{ quality }} applies volume limits per installation, for example automation results and manual runs a month, evidence size per file, result uploads an hour, report calculations a minute and reads a minute. Every installation has the complete product; limits only control volume and keep the shared platform fair.

| Limit, per installation | Active subscription | Evaluation |
| --- | --- | --- |
| Automated test results a month | 200,000 | 20,000 |
| Manual and exploratory runs a month | 100,000 | 10,000 |
| Result uploads an hour | 240 | 60 |
| Evidence files, in total | 2 GB | 1 GB |
| Largest evidence file | 25 MB | 25 MB |

Each attempt of an automated test counts as one result, so a test retried twice counts three times. Monthly limits start again on the first of the month (UTC). If you expect more than 200,000 automated results a month, [contact us](../../support/index.md) before you buy.

Administrators see the current figures in **Administration, Usage and limits**.

**When a limit is reached:**

- the new request is refused with a plain message, and everything already stored is kept. Nothing is deleted to make room;
- CI clients keep a refused batch in their spool and send it later (HTTP 429);
- reads over a per-person or per-installation rate are answered again a moment later.

**What administrators can do:**

- **Pause automation uploads** at any time, for example during a runaway pipeline. Uploads are refused with HTTP 503 and kept in the clients' spools.
- **Tighten** any limit. Limits can be lowered but never raised above what the installation allows.

## Storage

Storage use is shown on the same page. See [data retention and capacity](data-retention.md#storage-capacity).

## Licence states

{{ quality }} takes the licence from Atlassian on every request and enforces it on the server; the screens only explain it.

| State | What you see | What works |
| --- | --- | --- |
| Active subscription | Nothing extra | Everything |
| Evaluation | A blue banner, "You are evaluating {{ quality }} until" the end date when Atlassian supplies it | Everything |
| Subscription not active (ended, cancelled or the evaluation finished) | A read-only banner on every screen, with **What still works** | Reading and exporting everything; protective admin actions. New edits and new data are paused |

![{{ quality }} Home with the read-only banner: the subscription is not active, everything already saved can be viewed and exported, and a site admin can subscribe again in Atlassian Administration](../../assets/img/sc-quality/licence-read-only.png)

### When the subscription is not active

Nothing is deleted or hidden, and {{ quality }} sets no time limit of its own.

- **Still works:** every screen and report, report and decision exports, downloads, personal preferences and cost controls, and admin actions that remove or protect data: revoking upload tokens, agent keys and runners, access holds and **Apply retention now**.
- **Paused:** every other change, with the read-only message. CI uploads are refused (HTTP 402) and the clients keep the batch in their spool, so it is sent once the subscription is active again. Composer runners do not start new jobs; a job already running may finish and record its result. Agent API writes and Confluence publishing are refused.
- **Background work:** retention, recovery of interrupted writes, clean-up of migration uploads and the personal-data jobs keep running. Copying new Jira status history pauses.

Atlassian keeps an app available for 60 days after the end of the billing or evaluation period unless a site administrator removes it sooner. Export anything you need within that time. If the app is uninstalled, reinstalling it within 21 days brings the data back.

A site administrator subscribes again in Atlassian Administration; editing resumes on the next request.
