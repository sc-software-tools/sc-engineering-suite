---
title: Uploads, spool and retries
description: "How {{ quality }} client tools batch, keep and retry uploads, the HTTP replies from the upload address, exit codes and dry runs."
---

# Uploads, spool and retries

## Batches

- Tests are sorted by their stable key and split into batches under `maxTestsPerBatch` and `maxBatchBytes`. Parts of a split run are never treated as a complete inventory.
- Each batch has an id built from the CI run id and attempt plus the job, operating system, shard and environment. Re-sending the same CI attempt is de-duplicated, while parallel jobs never collide. If a matrix build differs only in something the tools cannot see, set `SCQ_RUN_ID`.

## The spool

Every batch is written to the spool (`.scq/spool` by default) before it is sent, and removed only after the server accepts it.

| Reply | What the client does |
| --- | --- |
| Accepted | Removes the batch from the spool |
| Rate or volume limit (429), uploads paused (503), storage full (507), timeouts, 5xx, network failures | Retries with backoff during the run, then keeps the batch with the reason and the next retry time |
| Invalid, refused or too large | Moves the batch to `.scq/spool/rejected/` with the server's reason, for you to review. Never deleted silently |

Send kept batches later with:

```sh
npx scq publish
```

Run it as an always-run CI step, and keep `.scq/spool` as a build artefact so kept results survive the CI runner. Batches are sent in order.

## Replies from the upload address

The upload address only accepts batches. It gives fixed replies and can never return data.

| Status | Meaning |
| --- | --- |
| 200 | Accepted |
| 400 | Invalid batch or malformed JSON |
| 401 | Missing, mistyped, expired or revoked token |
| 403 | The token belongs to another project or repository, or the licence is not active |
| 404, 405, 415 | Wrong path, method or content type. Send JSON with `POST` |
| 413 | Batch too large. The client splits large runs automatically |
| 429 | Upload or volume limit reached. Kept and retried |
| 503 | Uploads paused by an administrator, or {{ quality }} not yet set up on the site (open it in Jira once) |
| 507 | Storage full. Kept and retried; see [capacity](../admin-guide/data-retention.md#storage-capacity) |

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | Done |
| 1 | Error or a rejected batch |
| 2 | Usage error |
| 3 | With `--strict`: results were kept for a later retry |

The Playwright reporter never changes Playwright's own exit code unless you set `failOnPublishError: true`.

## Dry runs

`--dry-run`, `SCQ_DRY_RUN=1` or the reporter option `dryRun: true` asks the server to validate the batch and store nothing. Nothing is kept in the spool.

## Switching publishing off

Set `"enabled": false` in `sc-quality.json`, or `SCQ_DISABLED=1`, for runs that must not publish. Nothing is sent or kept.
