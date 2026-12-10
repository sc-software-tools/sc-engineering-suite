---
title: Automation Composer
description: "Compose automated test scenarios in {{ quality }} from components your automation engineers register, with manual checkpoints, run by a runner on your own machines."
---

# Automation Composer

Automation Composer lets testers build scenarios from reusable automated components, with manual checkpoints where a person must look, and have them run by a runner your organisation operates.

## How it works

1. **Automation engineers register components.** Reusable Playwright functions (for example "create a test customer", "log in", "delete the test customer") are described in a `scq.components.json` file in the test repository and published with the same upload token and trusted-branch rule as results:

    ```sh
    npx scq components validate
    npx scq components publish
    ```

2. **Testers compose scenarios** on the **Composer** page: setup, actions, assertions, manual checkpoints and cleanup, each step a registered component with its inputs.
3. **A runner on your own machine runs them.** `npx scq runner` polls for jobs, checks each signed job against the registered components, runs it, and reports the results and evidence. The results appear on the linked stories like any other run.

## Safety

- {{ quality }} never executes code itself. Steps can only reference registered components; there is no script or shell field.
- Jobs reach the runner as signed definitions on a Jira work item your team chooses as the queue. The runner reads them with its own Jira account and refuses anything altered, expired, already used or meant for another runner.
- Runner tokens are separate from upload tokens, are stored only as hashes and grant no read access.
- Secret inputs are references to environment variables on the runner (for example `env:SCQ_SECRET_PASSWORD`), never values. They are resolved and redacted on the runner.
- Destructive components need approval by a lead or administrator other than the last editor, and a runner environment that allows them.
