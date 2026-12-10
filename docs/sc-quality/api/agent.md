---
title: Agent API
description: "Reference for the {{ quality }} agent API. Agent keys and scopes, Atlassian OAuth 2.0 sign-in, every operation and its scope, and what agents can never do."
---

# Agent API

!!! warning "Not yet enabled"
    The agent API is built and tested, including the command line and MCP clients, but it is not yet enabled in the released app. Inside Jira it will be offered as a Forge app REST API, which a site administrator must switch on. This page describes it so you can plan; it will be updated when it is available.

The agent API lets the `scq` command line, the MCP server and your own scripts act for **one person**, with that person's Jira permissions, re-checked with Jira on every call.

## Credentials

Two things are needed inside Jira:

1. **An agent key.** A person creates one in **Settings, Agent access**, choosing a label, scopes and an expiry (at most 90 days). It is shown once and stored only as a SHA-256 hash. The owner or an administrator can revoke it, and an administrator can pause all agent access at once. Agent keys and upload tokens are different credentials; each endpoint refuses the other.
2. **Atlassian sign-in.** Requests reach {{ quality }} through Atlassian's own OAuth 2.0 (three-legged) gateway with the app's scopes `read:scq-agent:custom` and, for writes, `write:scq-agent:custom`. `scq auth login` handles this with an OAuth integration you create in Atlassian's developer console.

Send the key in the `X-SCQ-Agent-Key` header. Every call is written to the audit log with the key, the operation and the result.

## Key scopes

| Scope | Allows |
| --- | --- |
| `read` | Every read operation below |
| `draft-tests` | Coverage and automation-mapping suggestions, and draft tests that a person reviews and confirms |
| `draft-defects` | Draft defects that a person reviews and confirms |
| `propose-changes` | Change proposals for automated tests, and marking an approved proposal as applied in the repository |
| `submit-results` | Automated results, through the same rules as the [results upload API](ingest.md) |

## Operations

Generated from the agent API's route table. Paths are relative to the app's REST API base.

| Method and path | Operation | Key scope |
| --- | --- | --- |
| `GET /agent/v1/me` | `me` | `read` |
| `GET /agent/v1/scopes` | `scopes` | `read` |
| `GET /agent/v1/stories/:key` | `story` | `read` |
| `GET /agent/v1/tests/:id` | `test` | `read` |
| `GET /agent/v1/tests` | `library` | `read` |
| `GET /agent/v1/library-health` | `library-health` | `read` |
| `GET /agent/v1/tcr` | `tcr` | `read` |
| `GET /agent/v1/coverage-gaps` | `coverage-gaps` | `read` |
| `GET /agent/v1/metrics` | `metrics` | `read` |
| `GET /agent/v1/failures` | `failures` | `read` |
| `GET /agent/v1/defects` | `defects` | `read` |
| `GET /agent/v1/readiness` | `readiness` | `read` |
| `GET /agent/v1/release-decisions` | `release-decisions` | `read` |
| `GET /agent/v1/environments` | `environments` | `read` |
| `GET /agent/v1/proposals` | `proposals` | `read` |
| `GET /agent/v1/drafts` | `drafts` | `read` |
| `POST /agent/v1/suggestions/coverage` | `suggest-coverage` | `draft-tests` |
| `POST /agent/v1/suggestions/automation-mappings` | `suggest-automation-mappings` | `draft-tests` |
| `POST /agent/v1/drafts/tests` | `draft-test` | `draft-tests` |
| `POST /agent/v1/drafts/defects` | `draft-defect` | `draft-defects` |
| `POST /agent/v1/proposals` | `propose-change` | `propose-changes` |
| `POST /agent/v1/proposals/:id/applied` | `proposal-applied` | `propose-changes` |
| `POST /agent/v1/results` | `submit-results` | `submit-results` |

Scope parameters (`/tcr`, `/coverage-gaps`, `/metrics`, `/readiness`) take `type` (`ticket`, `group`, `epic`, `initiative`, `sprint`, `release` or `project`), `ids` and, where useful, `env`. The [command line](cli.md) accepts readable scopes such as `release:2.4` and resolves them for you.

## Errors

Errors are JSON: `{ "error": { "code": "...", "message": "..." } }`. For example, a key without the needed scope gets 403 with code `scope_missing`. Items the person cannot see answer 404, the same as items that do not exist.

## What agents can never do

Record a manual result, change a pass or fail, approve or sign anything, record a release decision, or see secrets. Drafts and proposals do nothing until a person confirms them in {{ quality }}.
