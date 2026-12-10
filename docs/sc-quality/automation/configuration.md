---
title: Configuration reference
description: "Every setting in sc-quality.json, the environment variables the {{ quality }} client tools read, and how build context is detected in GitHub Actions, Azure Pipelines, GitLab CI and Jenkins."
---

# Configuration reference

The client tools read `sc-quality.json`, found from the current folder upwards (or `--config <file>`), and a fixed list of environment variables. The file must never hold credentials.

## `sc-quality.json`

| Key | Default | Meaning |
| --- | --- | --- |
| `projectKey` | (required) | Jira project that owns the registered tests, for example `WEB`. Environment: `SCQ_PROJECT_KEY` |
| `serverUrl` | | The upload address from **Integrations**. Must be `https` (plain `http` only to your own machine), with no credentials, query or fragment. Environment: `SCQ_SERVER_URL` |
| `repo` | (required) | Repository identity, part of every test's stable identity, for example `git:github.com/acme/web-shop`. `scq init` reads it from the `origin` remote with credentials removed |
| `trustedBranch` | `main` | Informational only. A project administrator sets the trusted branch per repository in {{ quality }}; a different value sent by the client is ignored and reported as a warning |
| `environment` | none | Default environment name when CI does not provide one. Environment: `SCQ_ENVIRONMENT` |
| `enabled` | `true` | Set `false` (or `SCQ_DISABLED=1`) to switch publishing off. Nothing is sent or kept |
| `inventory` | `partial` | Declare `complete` only when every test always runs. Partial runs never retire tests; split uploads are always partial |
| `spoolDir` | `.scq/spool` | Where batches are kept until accepted, relative to the file. Environment: `SCQ_SPOOL_DIR` |
| `maxTestsPerBatch` | `1000` | Split size (the server accepts up to 5,000 tests a batch) |
| `maxBatchBytes` | `1500000` | Split size in bytes |
| `timeoutMs` | `15000` | HTTP timeout per request |
| `retry` | `{ "attempts": 3, "baseDelayMs": 1000, "maxDelayMs": 30000 }` | In-run retries with exponential backoff and jitter. Environment: `SCQ_RETRY_ATTEMPTS` |
| `useGit` | `true` | Read branch and commit with `git rev-parse` when CI variables are absent. A detached checkout is reported as `unknown`, never guessed |
| `auth.tokenEnv` | `SCQ_TOKEN` | The **name** of the environment variable that holds the upload token. Never the token itself |

Any key that looks like a credential (`token`, `password`, `secret`, `apiKey` and similar) makes the file invalid.

## Environment variables

The tools read only these names, never `.env` files or the whole environment:

| Group | Names |
| --- | --- |
| {{ quality }} | `SCQ_TOKEN` (or the name in `auth.tokenEnv`), `SCQ_PROJECT_KEY`, `SCQ_SERVER_URL`, `SCQ_REPO`, `SCQ_SPOOL_DIR`, `SCQ_DISABLED`, `SCQ_DRY_RUN`, `SCQ_RETRY_ATTEMPTS`, `SCQ_BRANCH`, `SCQ_COMMIT`, `SCQ_BUILD`, `SCQ_ENVIRONMENT`, `SCQ_RUN_ID`, `SCQ_RUN_ATTEMPT`, `SCQ_CI` |
| GitHub Actions | `GITHUB_ACTIONS`, `GITHUB_RUN_ID`, `GITHUB_RUN_ATTEMPT`, `GITHUB_RUN_NUMBER`, `GITHUB_JOB`, `GITHUB_REF_NAME`, `GITHUB_HEAD_REF`, `GITHUB_SHA`, `RUNNER_OS` |
| Azure Pipelines | `TF_BUILD`, `BUILD_BUILDID`, `BUILD_BUILDNUMBER`, `SYSTEM_JOBATTEMPT`, `SYSTEM_JOBID`, `BUILD_SOURCEBRANCH`, `BUILD_SOURCEBRANCHNAME`, `SYSTEM_PULLREQUEST_SOURCEBRANCH`, `BUILD_SOURCEVERSION`, `AGENT_OS` |
| GitLab CI | `GITLAB_CI`, `CI_PIPELINE_ID`, `CI_JOB_ID`, `CI_COMMIT_REF_NAME`, `CI_MERGE_REQUEST_SOURCE_BRANCH_NAME`, `CI_COMMIT_SHA`, `CI_ENVIRONMENT_NAME` |
| Jenkins | `JENKINS_URL`, `BUILD_NUMBER`, `BUILD_TAG`, `BRANCH_NAME`, `CHANGE_BRANCH`, `GIT_BRANCH`, `GIT_COMMIT` |

`SCQ_*` values override what CI provides. Pull request runs use the source branch, so a pull request never counts as the trusted branch.

## Security of the client tools

- The token is sent only as `Authorization: Bearer`, only over HTTPS (or to your own machine), and is never printed.
- Failure messages, step messages and kept-back errors are redacted for obvious secrets (bearer and basic credentials, `Authorization` headers, `password=` and `token:` pairs, credentials in URLs, JWTs, common cloud and package registry token shapes, private keys). This is a safety net, not a guarantee: keep secrets out of test output.
- Attachments are sent as references (name, type and path relative to the repository). File contents are never uploaded.
- Network calls go only to `serverUrl`. The only other process started is a read-only `git rev-parse` or `git remote get-url`.
