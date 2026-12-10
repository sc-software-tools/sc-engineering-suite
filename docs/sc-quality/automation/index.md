---
title: Connecting automated tests
description: "How automated test results reach {{ quality }}. Upload tokens, sc-quality.json, the reporters and importers, and what testers see."
---

# Connecting automated tests

Automated tests from CI appear in {{ quality }} on their own: nobody types them in. Your pipeline sends results to your site's upload address with an upload token, and each automated test appears in the **Library** with readable steps (where the framework provides them), its source file and its history.

!!! note "Client tools not yet on public registries"
    The `scq` command line, the reporters and the plugins are built and tested, and will be published to npm (and PyPI and Maven Central for the Python and Java plugins) before {{ quality }} is listed. The names shown here, such as `@sc-quality/cli`, are the planned package names. Every command on these pages was run against a local {{ quality }} build on 8 December 2026.

## Set up in four steps

### 1. Create an upload token

A project administrator opens **Integrations** in {{ quality }}, chooses the project, enters the repository exactly as CI reports it (for example `git:github.com/acme/web-shop`) and creates a token.

<figure markdown>
![The Integrations page with three steps: choose the project and integration type, create an upload token for one project and repository, and copy the reporter configuration. Synthetic demo data.](../../assets/img/sc-quality/integrations.png)
<figcaption>Integrations: upload tokens and ready-to-copy configuration. Synthetic data.</figcaption>
</figure>

- Copy the token at once: it is shown once, and {{ quality }} keeps only a SHA-256 fingerprint.
- Store it as a masked CI secret named `SCQ_TOKEN`.
- A token can only upload results for its own project and repository. It grants no read access.
- Tokens expire (90 days by default, at most 365) and can be revoked from the same card.

The same page shows your site's **upload address**.

### 2. Install the command line

```sh
npm install --save-dev @sc-quality/cli
```

Install it in the project, then run it with `npx scq`. An unrelated npm package is called `scq`, so `npx scq` without a local install would fetch the wrong one. The tools need Node.js 22 or later.

### 3. Add `sc-quality.json` to the repository root

```sh
npx scq init --project WEB --repo git:github.com/acme/web-shop --server "<upload address>"
```

This writes the file and prints ready-to-paste Playwright, GitHub Actions and Azure Pipelines snippets:

```json
{
  "projectKey": "WEB",
  "serverUrl": "<upload address from the Integrations page>",
  "repo": "git:github.com/acme/web-shop",
  "trustedBranch": "main",
  "spoolDir": ".scq/spool",
  "auth": { "tokenEnv": "SCQ_TOKEN" }
}
```

The file holds no credentials, and the client refuses any key that looks like one. Add `.scq/` to `.gitignore`. All settings are in the [configuration reference](configuration.md).

### 4. Hook into the test run you already have

| You use | Do this | Guide |
| --- | --- | --- |
| Playwright | Add the reporter to `playwright.config.ts` | [Playwright](playwright.md) |
| Anything that writes JUnit XML (Maven Surefire, pytest `--junitxml`, jest-junit, most CI tools) | `npx scq import junit "reports/**/*.xml"` after the tests | [JUnit XML](junit-xml.md) |
| .NET (TRX, NUnit, xUnit), pytest JSON, Cucumber, Cypress, Newman, Bruno | `npx scq import <format> <files>` | [Other formats](other-formats.md) |
| cucumber-js, Cypress, Newman, pytest, JUnit 5 with Selenium | A native plugin | [Native plugins](native-plugins.md) |

Then add it to your pipeline: [CI/CD pipelines](ci-cd.md).

Check a setup at any time, without storing anything:

```sh
npx scq dry-run
```

It validates the configuration, shows the branch, commit, build and environment that would be sent, says whether the branch is trusted, and validates any kept-back batches on the server.

## What testers see

- **Issue keys link results to stories.** Keys in test names or tags (for example `@WEB-101`) are link suggestions: the server checks each key exists and is visible to the uploader, and reports the rest back as notes. A key that only appears in a branch name (such as `feature/WEB-104-gift-cards`) is never linked: a branch name is not evidence.
- **One test can prove several stories.** End-to-end tests can mark the steps that prove each story. A story counts as proven only if the run reached its steps; an unreached step counts as not run.
- **Only the trusted branch changes a test.** Results from every branch are recorded, but a test's official steps change only from the branch a project administrator marks as trusted, and only when the full step list is reported. Pull requests count as their source branch, never as the trusted branch.
- **Retries are attempts.** A test that fails then passes on retry shows both attempts, and is a candidate for the flaky list.
- **Nothing is invented.** Formats without steps record steps as "not provided".
- **Nothing is lost.** If uploads are paused, rate limited or unreachable, the client keeps results and sends them later. See [uploads, spool and retries](uploads.md).
