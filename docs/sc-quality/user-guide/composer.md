---
title: Automation Composer
description: "Build tests in {{ quality }} that mix automated steps with checks a person makes, run by a runner on your own machines."
---

# Automation Composer

The Composer builds a test that mixes automated steps with things a person does or checks. The automated steps run on your own computer or server, never in Jira.

You can start without any of that. Choose **Add manual action** and **Add manual check**, write the steps and save. Automated steps and running from the page come later, when your team sets them up.

To start from a test you already have, open it in the [Library](library.md) and choose **Open in the Composer**. The original test stays as it is.

## How it works

1. **Automation engineers register components.** Reusable Playwright functions (for example "create a test customer", "log in", "delete the test customer") are described in a `scq.components.json` file in the test repository and published with the same upload token and trusted-branch rule as results:

    ```sh
    npx scq components validate
    npx scq components publish
    ```

2. **Testers build the test** on the **Composer** page. They add automated steps and manual ones, and fill in **What this step needs**: a value typed in, a result from an earlier step, or the web address of the environment.
3. **A runner on your own machine runs it.** It picks up each test you run, does the automated steps, waits while a person answers the manual checks, and sends back the results and evidence. The results appear on the linked stories like any other run.

## Setting up a runner

A runner is a small program that stays running on a computer or server in your own network. A project administrator sets it up once.

1. In Jira, choose a work item for the runner's jobs. Use one that few people can see.
2. On the **Composer** page, under **Runners**, open **Set up a runner**. Give it a name, the environments it can use (for example `staging`), the work item, and the automated steps it may run.
3. Copy the **token** and the **scq-runner.json** file. The token is shown once.
4. In your test repository, save the file as `scq-runner.json`. Fill in your Jira address, the email of the Jira account the runner uses, and the web address of each environment.
5. On that computer, set two environment variables: `SCQ_RUNNER_TOKEN` (the token) and `SCQ_JIRA_API_TOKEN` (an API token for that Jira account).
6. Start it, and leave it running:

    ```sh
    npx scq runner --config scq-runner.json
    ```

Back on the Composer page, the runner shows when it was last seen, and you can choose it and its environment.

## Keeping a test

- **Add to the Library** turns it into a library test, so it can go in regression packs and reports. Edit it in the Composer afterwards.
- **Copy for your code** copies the test as a file that engineers can keep in the repository and run from the pipeline.

## Safety

- {{ quality }} never executes code itself. Steps can only reference registered components; there is no script or shell field.
- Jobs reach the runner as signed definitions on a Jira work item your team chooses as the queue. The runner reads them with its own Jira account and refuses anything altered, expired, already used or meant for another runner.
- Runner tokens are separate from upload tokens, are stored only as hashes and grant no read access.
- Secret inputs are references to environment variables on the runner (for example `env:SCQ_SECRET_PASSWORD`), never values. They are resolved and redacted on the runner.
- Destructive components need approval by a lead or administrator other than the last editor, and a runner environment that allows them.
