---
title: JUnit XML
description: "Import JUnit XML from Maven Surefire, pytest --junitxml, jest-junit and other tools into {{ quality }} with scq import junit."
---

# JUnit XML

Almost every test tool can write JUnit XML: Maven Surefire, Gradle, pytest (`--junitxml`), jest-junit and most CI systems. After your tests run, import the files:

```sh
npx scq import junit "reports/**/*.xml"
```

Example output:

```text
Read 3 test cases from junit/pytest.xml (pytest)
Read 4 test cases from junit/surefire.xml (surefire)
Publishing 9 tests, 10 attempts in 1 batch to https://... (branch main). Steps: not provided by JUnit XML.
{{ quality }}: published <batch id>: 9 new, 0 updated, 0 unchanged definitions; 10 runs; 5 links
```

Run the import in an always-run CI step, so failing tests are still reported. Re-importing the same CI attempt never duplicates runs.

## What is recorded

| {{ quality }} | From JUnit XML |
| --- | --- |
| Test identity | `classname > name`, including parameter suffixes such as `[25.00-22.50]` |
| Steps and assertions | **Not provided.** JUnit XML has no steps, so none are invented |
| Outcomes | Passed; `failure` and `error` as failed; skipped |
| Retries | One attempt per test case; Surefire `flakyFailure` and `rerunFailure` become extra attempts |
| Duration and start time | `time` and the suite `timestamp` |
| Failure messages | Yes, redacted |
| Issue links | Test case properties named `issue`, `jira`, `requirements` and similar, and `[WEB-101]` or `@WEB-101` markers in names |

Surefire suite-level `<properties>` (JVM system properties, which can include passwords) are ignored.

For readable steps, use a native integration instead: the [Playwright reporter](playwright.md), the [Cucumber formatter](native-plugins.md#cucumber-js), or the [pytest and JUnit 5 plugins](native-plugins.md).

## Safety

The XML parser refuses any DOCTYPE or ENTITY declaration (so XML entity attacks cannot work), and limits file size (50 MB), nesting depth and element count.

## Options

| Option | Effect |
| --- | --- |
| `--dry-run` | Validate on the server without storing anything |
| `--strict` | Exit with code 3 when results were kept for a later retry |
| `--framework <name>` | Override the detected framework name |
| `--sessions browserstack:<file>` or `lambdatest:<file>` | Add BrowserStack or LambdaTest session references (video, logs) to tests whose names match exactly. Sessions never change outcomes |
