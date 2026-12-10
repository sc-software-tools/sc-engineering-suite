---
title: Native plugins
description: "{{ quality }}'s native integrations for cucumber-js, Cypress, Postman Newman, pytest with Selenium, and JUnit 5 with Selenium."
---

# Native plugins

Native plugins understand the framework's structure and publish directly, without a separate import step. Each has the same configuration, spool and retry behaviour as the command line.

| Framework | Package | Checked with |
| --- | --- | --- |
| cucumber-js | `@sc-quality/cucumber-formatter` | cucumber-js 11.3.0 |
| Cypress | `@sc-quality/cypress-plugin` | The documented `after:run` results shape; the Cypress binary was not run |
| Postman (Newman) | `@sc-quality/newman-reporter-scq` | newman 6.2.1 |
| pytest, with optional Selenium | `pytest-scq` (Python) | pytest 8.3.4 on Python 3.10 |
| JUnit 5, with optional Selenium | `scq-junit5` (Java) | JUnit Platform 1.11.4 on Java 17 |

## cucumber-js

```sh
npm install --save-dev @sc-quality/cli @sc-quality/cucumber-formatter
npx cucumber-js --format @sc-quality/cucumber-formatter
```

Publishes each scenario with its full step list (Background included), per-step outcomes, retries as attempts, and `@WEB-101` tags as link suggestions. For Cucumber-JVM or Reqnroll, write Messages NDJSON and use `npx scq import cucumber-messages`.

## Cypress

```ts
// cypress.config.ts
import { defineConfig } from 'cypress';
import { scqCypress } from '@sc-quality/cypress-plugin';

export default defineConfig({
  e2e: { setupNodeEvents(on, config) { scqCypress(on, config); return config; } },
});
```

Publishes every `cypress run` from the `after:run` event: spec file and title path identity, each retry as an attempt, screenshots and videos as references. Cypress does not expose command-level steps, so none are invented.

## Postman (Newman)

```sh
npm install --save-dev @sc-quality/newman-reporter-scq
newman run collection.json -r cli,@sc-quality/scq
```

Each request becomes a test: the request (method and path, never the query string) followed by every `pm.test` assertion with its own outcome. Data-driven iterations are kept apart.

## pytest

```sh
pip install pytest-scq
pytest --scq-out scq-results.json
npx scq import scq-tests scq-results.json
```

```python
import pytest

@pytest.mark.issue("WEB-101")
def test_guest_pays_by_card(scq, driver):
    with scq.step("Open the checkout page"):
        driver.get("https://shop.example.test/checkout")
    with scq.step("Pay by card", expected="The confirmation shows an order number"):
        ...
```

Steps are only the ones your test declares with the `scq` fixture. `scq.attach(path)` records an evidence reference; for Selenium, `from pytest_scq.selenium import screenshot`. pytest-rerunfailures reruns become attempts.

## JUnit 5 and Selenium (Java)

1. Add the extension with `@ExtendWith(ScqExtension.class)`, or enable JUnit's extension auto-detection.
2. Run tests as usual. `target/scq-results.json` is written at the end of the run.
3. Publish: `npx scq import scq-tests target/scq-results.json`.

Records class and method identity (parameterised invocations keep their display name), outcome, duration, redacted failure messages, `@Issue("WEB-101")` link suggestions, steps declared with `Scq.step(...)`, and evidence references from `Scq.attach(path, type)` or `Scq.screenshot(driver, name)`. JUnit 5 has no built-in retries.
