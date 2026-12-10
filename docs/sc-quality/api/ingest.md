---
title: Results upload API
description: "Reference for {{ quality }}'s results upload address. Authentication with an upload token, the scq.results/1 batch format, limits, dry runs and replies."
---

# Results upload API

Each Jira site has its own **upload address**, shown on **Integrations** in {{ quality }}. CI pipelines send batches of automated results to it. The client tools do this for you; use this reference only if you write your own client.

## Request

```http
POST <upload address>
Authorization: Bearer <upload token>
Content-Type: application/json
```

- The body is one batch in the `scq.results/1` format (below), at most 5,000 tests. Keep each request under about 1.5 MB (the client tools split runs at that size); an oversized body is refused with 413.
- Add `?dryRun=1` to validate the batch without storing anything.
- A token is for one project and one repository. The batch's `projectKey` and `source.repo` must match it, or the batch is refused with 403.
- The same body sent again (same `batchId`) is recognised and does not create duplicate runs.

## Batch format: `scq.results/1`

```json
{
  "schema": "scq.results/1",
  "batchId": "example-build-123-1",
  "projectKey": "WEB",
  "source": {
    "repo": "git:github.com/acme/web-shop",
    "branch": "main",
    "commit": "4f2c9e1",
    "framework": "custom",
    "build": "123",
    "environment": "staging"
  },
  "inventory": "partial",
  "tests": [
    {
      "stableKey": "checkout/guest-pays-by-card",
      "title": "Guest pays by card",
      "path": "tests/checkout.spec.ts",
      "issueKeys": ["WEB-101"],
      "steps": [
        { "key": "open", "title": "Open the checkout page" },
        { "key": "pay", "title": "Pay by card", "expected": "The order is confirmed" }
      ],
      "stepsStatus": "complete",
      "attempts": [
        {
          "outcome": "passed",
          "startedAt": "2026-12-08T10:00:00Z",
          "durationMs": 4200,
          "steps": [
            { "key": "open", "outcome": "passed" },
            { "key": "pay", "outcome": "passed" }
          ]
        }
      ]
    }
  ]
}
```

### Batch

| Field | Required | Meaning |
| --- | --- | --- |
| `schema` | Yes | Always `scq.results/1` |
| `batchId` | Yes | Unique per CI attempt; re-sending the same id is de-duplicated |
| `projectKey` | Yes | Jira project key that owns the tests |
| `source.repo` | Yes | Repository identity, as on the upload token |
| `source.branch` | Yes | Branch the tests ran on. Only the trusted branch can change official test steps |
| `source.framework` | Yes | Framework name, for example `playwright` or `junit` |
| `source.commit`, `source.build`, `source.environment`, `source.ci` | No | Build context. Results count for the build and environment recorded |
| `inventory` | No | `complete` only if every test always runs; otherwise `partial` (the default). Partial runs never retire tests |
| `tests` | Yes | The tests, below |

### Test

| Field | Required | Meaning |
| --- | --- | --- |
| `stableKey` | Yes | Stable identity of the test within the repository |
| `title`, `path` | Yes | Readable title and source file |
| `steps` | No | Steps (`key`, `title`, optional `expected`, optional `kind`: `step` or `assertion`) |
| `stepsStatus` | No | `complete`, `partial` or `not_provided`. Only a complete list can create a new version of the test |
| `issueKeys` | No | Jira keys to link. Suggestions: keys that do not exist or are not visible are reported back, not linked |
| `anchors` | No | Issue key to the step keys that prove it, for tests that prove several stories |
| `criteria` | No | Issue key to the acceptance criterion number the test proves |
| `attempts` | Yes | One per attempt, in order |

### Attempt

| Field | Required | Meaning |
| --- | --- | --- |
| `outcome` | Yes | `passed`, `failed`, `blocked`, `skipped`, `not_run` or `inconclusive` |
| `startedAt` | Yes | ISO 8601 time |
| `durationMs`, `message` | No | Duration and failure message. Remove secrets from messages before sending |
| `steps` | No | Step results: `key`, `outcome`, optional `message`. A step reached by hand can be marked `"mode": "manual"` |

## Replies

Replies are fixed messages, one per status. The upload address never returns data. See [uploads, spool and retries](../automation/uploads.md#replies-from-the-upload-address) for every status and what to do.

## Composer components

The same address accepts a `scq.components/1` manifest from `npx scq components publish`, with the same token and trusted-branch rule. See [Automation Composer](../user-guide/composer.md).
