---
title: .NET, pytest, Cucumber, Cypress and API tests
description: "Import TRX, NUnit, xUnit, pytest JSON, Cucumber JSON and NDJSON, mochawesome, Cypress results, Newman and Bruno reports into {{ quality }} with scq import."
---

# .NET, pytest, Cucumber, Cypress and API tests

Every importer turns a report your framework already writes into the same upload, with the same dry run, spool and retry behaviour as [JUnit XML](junit-xml.md). Steps are recorded only when the format carries them; otherwise they are "not provided".

| Framework | Write the report with | Import it with | Steps |
| --- | --- | --- | --- |
| .NET (MSTest, vstest) | `dotnet test --logger trx --results-directory TestResults` | `npx scq import trx "TestResults/*.trx"` | Not provided |
| NUnit 3 | `dotnet test --logger "nunit;LogFilePath=TestResults/nunit.xml"` | `npx scq import nunit TestResults/nunit.xml` | Not provided |
| xUnit.net v2 | `dotnet test --logger "xunit;LogFilePath=TestResults/xunit.xml"` | `npx scq import xunit TestResults/xunit.xml` | Not provided |
| pytest (pytest-json-report plugin) | `pytest --json-report` | `npx scq import pytest-json .report.json` | Not provided |
| Cucumber (cucumber-js, Cucumber-JVM, SpecFlow or Reqnroll JSON) | `--format json` or the `json:` plugin | `npx scq import cucumber cucumber.json` | **Yes**, every step including Background |
| Cucumber Messages (NDJSON) | The `message` formatter | `npx scq import cucumber-messages run.ndjson` | **Yes** |
| Cypress with mochawesome | The mochawesome reporter | `npx scq import mochawesome "cypress/reports/*.json"` | Not provided |
| Cypress `after:run` results | Saved from the `after:run` event | `npx scq import cypress-results results.json` | Not provided |
| Postman (Newman) | `newman run ... -r json` | `npx scq import newman newman.json` | The request and every `pm.test` |
| Bruno | `bru run --reporter-json results.json` | `npx scq import bruno results.json` | The request, its assertions and tests |
| pytest or JUnit 5 with the {{ quality }} plugins | See [native plugins](native-plugins.md) | `npx scq import scq-tests scq-results.json` | Steps the test declares |

## How each format maps

| | TRX | pytest JSON | Cucumber JSON | mochawesome |
| --- | --- | --- | --- | --- |
| Identity | `Namespace.Class > test name`; data rows keep their identity | pytest node id (file, class, function, parameters) | Feature file and scenario, including outline rows | Spec file and full title |
| Outcomes | Failed, Error, Timeout and Aborted as failed; NotExecuted as skipped; Inconclusive as inconclusive | failed and error as failed; xfail as skipped with a note; xpass as passed with a note | Failed if any step or hook failed; passed only if every step passed; undefined or pending as inconclusive | pending as skipped |
| Retries | Repeated results become attempts | pytest-rerunfailures entries become attempts | Repeated scenarios become attempts | Repeated tests become attempts |
| Issue links | Test categories such as `[TestCategory("PLAT-201")]`, properties, markers | Keywords that are keys, `record_property("issue", ...)`, markers | Tags such as `@WEB-103` | `@KEY` or `[KEY]` markers in titles |

In Cucumber, steps after a failure, and pending or undefined steps, are recorded as not run, never as passed.

## Limits

The JSON importers limit file size (50 MB), nesting depth (64) and test count (50,000). TRX, NUnit and xUnit use the same safe XML parser as JUnit XML.
