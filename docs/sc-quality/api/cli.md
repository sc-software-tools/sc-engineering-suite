---
title: Command line (scq)
description: Reference for the scq command line. Publishing results, migration, Automation Composer, read commands, metrics for dashboards, change proposals and sign-in.
---

# Command line (`scq`)

`scq` is the {{ quality }} command line. Install it in your project and run it with `npx`:

```sh
npm install --save-dev @sc-quality/cli
npx scq --help
```

It needs Node.js 22 or later. See [connecting automated tests](../automation/index.md) about package availability.

## Publishing results

| Command | What it does |
| --- | --- |
| `scq init [--project WEB] [--server URL] [--repo ID] [--trusted-branch main]` | Write `sc-quality.json` (no credentials) and print Playwright, GitHub Actions and Azure Pipelines snippets |
| `scq import <format> <files or globs...>` | Convert reports and publish them. Formats: `junit`, `trx`, `nunit`, `xunit`, `pytest-json`, `cucumber`, `cucumber-messages`, `mochawesome` (alias `cypress`), `cypress-results`, `newman` (alias `postman`), `bruno`, `scq-tests`. Options: `--dry-run`, `--strict`, `--framework`, `--sessions` |
| `scq publish [--strict]` | Send every batch kept in the spool |
| `scq dry-run` | Check the configuration, show the build context, and validate kept batches on the server without storing anything |

## Migration

| Command | What it does |
| --- | --- |
| `scq migrate pull <source> --url <base URL> --project <KEY> [--out dump.json]` | Read from Xray, Zephyr or TestRail with your own credentials from environment variables |
| `scq migrate convert <file> [--format <id>]` | Convert on this machine and show what the file contains. Nothing is sent |
| `scq migrate push <file> --project <KEY> [--options options.json] --plan` or `--run` | Dry run, or migrate in resumable batches |
| `scq migrate status`, `report`, `resume <id>` | Progress, reconciliation report, or continue |
| `scq migrate reverse <id> --confirm` | Reverse a migration |

See [migration](../migration/index.md).

## Automation Composer

| Command | What it does |
| --- | --- |
| `scq components validate [scq.components.json]` | Check a component manifest without sending anything |
| `scq components publish [scq.components.json] [--dry-run]` | Register components (upload token, trusted branch) |
| `scq runner [--config scq-runner.json] [--once] [--max-jobs N]` | Run Composer jobs on this machine |

See [Automation Composer](../user-guide/composer.md).

## Reading (needs the agent API)

!!! note
    Read commands use the [agent API](agent.md), which is not yet enabled in the released app.

| Command | What it shows |
| --- | --- |
| `scq whoami` | The person and scopes the agent key acts with |
| `scq report <scope> [--env staging] [--json] [--full]` | The live test completion report |
| `scq gaps <scope>` | Untested items, uncovered criteria, missing negative coverage, stale results |
| `scq failures [--json]` | Open failures you can see |
| `scq defects` | Outstanding defects linked to failing tests |
| `scq tests --search <text> [--limit 20] [--json]` | Search the library |
| `scq test <id>` | One test with versions, runs and evidence references |
| `scq story <KEY> [--json]` | A story's criteria, tests, results, defects and evidence |
| `scq health [--project WEB]` | Library health |
| `scq envs` | Environments and recent builds |
| `scq release <scope> [--policy <id>] [--json]` | The release recommendation under a policy |

A **scope** is a key such as `WEB-101`, or `type:value`: `release:2.4`, `sprint:"Web Sprint 23"`, `project:WEB`, `epic:WEB-100`, `initiative:UAT-1`, `group:WEB-101,WEB-102`. Names are matched against what you can see, so a hidden release is reported as "Nothing called ... is visible to you".

Example:

```text
$ npx scq report WEB-101
Items:
  WEB-101    has failures         passed 10, failed 2, skipped 1, not run 1  -> Fix, link a defect or request a concession

Why:
  - 1 failed test result on 1 item without an approved concession for this scope
```

## Metrics for your own dashboards

```sh
npx scq metrics release:2.4 --format prometheus --out scq.prom
```

Execution counts, pass rates, completion, criteria coverage, outstanding retests, known failures, flaky tests, trend and report status for a scope, with the same definitions and permissions as the app. Formats: `table`, `json` (the versioned `scq.metrics/1` document), `csv`, `prometheus` (text exposition, for example for a node exporter text file collector) and `junit` (a CI summary). `--out` writes the file atomically. Nothing is sent anywhere else.

## Change proposals

| Command | What it does |
| --- | --- |
| `scq proposals list [--status approved] [--json]` | Proposals for automated tests in this repository |
| `scq proposals apply [--id <id>] [--dry-run] [--pr]` | Apply approved proposals on a new branch per proposal, committed with your own git identity. `--pr` opens a pull request with your own `gh` or `glab` command line if installed |

{{ quality }} never stores repository credentials.

## Signing in (agent API)

| Command | What it does |
| --- | --- |
| `scq auth login --authorize-url "<URL from your developer console OAuth integration>"` | Atlassian sign-in. Needs `SCQ_OAUTH_CLIENT_SECRET`. Tokens are stored in your user configuration folder, never in the repository |
| `scq auth status` | Where the sign-in comes from and when it expires. Never prints a token |
| `scq auth logout` | Delete the stored tokens |

The agent key is read from `SCQ_AGENT_KEY`.

## Exit codes

0 done, 1 error, 2 usage error, 3 with `--strict` when results were kept for a later retry.
