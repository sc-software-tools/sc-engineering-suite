---
title: Playwright
description: "Connect Playwright tests to {{ quality }} with the native reporter. Steps from test.step, assertions from expect messages, retries as attempts, issue tags and evidence anchors."
---

# Playwright

The native Playwright reporter registers each test with human-readable steps and assertions, and publishes the run at the end.

## Install and configure

```sh
npm install --save-dev @sc-quality/cli @sc-quality/reporter-playwright
```

Add the reporter next to the ones you already use:

```ts
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  // ...your existing settings
  reporter: [
    ['list'],
    ['@sc-quality/reporter-playwright'],   // reads sc-quality.json
  ],
});
```

Run your tests as usual. At the end of the run the console shows a line such as:

```text
{{ quality }}: published <batch id>: 4 new, 0 updated, 0 unchanged definitions; 5 runs; 5 links
```

Publishing problems never change Playwright's exit code. To make them fail the run, use `['@sc-quality/reporter-playwright', { failOnPublishError: true }]`. For a check that stores nothing, use `{ dryRun: true }` or `SCQ_DRY_RUN=1`.

Supported: `@playwright/test` 1.45 or later.

## What is recorded

| {{ quality }} | From Playwright |
| --- | --- |
| Test identity | File, describe path, title and Playwright project (browser and parameters) |
| Steps | Every `test.step` title |
| Assertions | Every `expect`, titled by its custom message, for example `expect(total, 'Total shows 22.50')` |
| Step outcomes | Per attempt. Steps that were never reached are not run, never passed |
| Retries | Each retry is an attempt in one run group |
| Outcomes | Passed; failed (including timed out); skipped; interrupted as not run. `test.fail()` stays failed |
| Failure messages | Yes, redacted |
| Attachments | Screenshots and traces as references only (name, type, relative path) |
| Issue links | Tags (`@WEB-101`), annotations (`issue`, `jira`, `story`, `requirement`), and `[WEB-101]` or `@WEB-101` markers in titles |

Give your assertions a message: an expected value inside an assertion is not visible to reporters, so a changed expectation only shows as a changed step when its message changes with it.

## Linking tests to stories

```ts
test('guest checks out on one page', { tag: ['@WEB-101'] }, async ({ page }) => {
  // ...
});

test('banner honours a stored rejection', { annotation: { type: 'issue', description: 'WEB-104' } }, async ({ page }) => {
  // ...
});
```

To link a test to an acceptance criterion, tag it as `@WEB-101:AC2`.

## One test, several stories

An end-to-end journey can prove parts of several stories. Mark the steps, not copies of the test:

```ts
test('guest checks out on one page', { tag: ['@WEB-101'] }, async ({ page }) => {
  await test.step('Open the checkout page [WEB-101]', async () => { /* ... */ });
  await test.step('Pay and authorise the card [PLAT-201]', async () => {
    await expect(page.getByRole('status'), 'Card is authorised').toHaveText('Card authorised');
  });
});
```

Or use an `anchor` annotation that names the step:

```ts
test('declined test card is reported', {
  annotation: [{ type: 'anchor', description: 'PLAT-201: Pay with the decline test card' }],
}, async ({ page }) => { /* ... */ });
```

The markers are removed from the readable step titles. A story counts as proven by the run only if the run reached its steps.
