---
title: Insights and journeys
description: "{{ quality }} Insights (pass rate, run rate, flaky tests, workflow analytics and an indicative forecast) and Journeys across teams."
---

# Insights and journeys

## Insights

Insights shows how testing is trending for a scope, calculated from recorded runs and Jira status history. It measures activity, not people.

<figure markdown>
![The Insights page with pass rate and run rate over the period, flaky tests and workflow figures. Synthetic demo data.](../../assets/img/sc-quality/insights.png)
<figcaption>Insights for a scope. Synthetic data.</figcaption>
</figure>

Pick a scope, a period (for example the last 28 days) and optionally an environment. You get:

- **Pass rate** over time: passed divided by executed runs (passed, failed and blocked). Skipped and not-run results are left out, and days with nothing executed have no value rather than zero.
- **Run rate**: runs per day across the period.
- **Flaky tests**: tests whose results flip on the same version and environment. A test that starts failing and stays failing is shown as a regression instead.
- **Workflow**: time in status, items returned to In Progress after review, and defects reopened, from Jira's own history. How your statuses map to stages is set by an administrator in **Administration, Workflow statuses**.
- **Forecast**: an indicative estimate of how many working days the outstanding required tests need, based on the recent run rate. It always shows its method and a range, and is labelled indicative.

Every chart has a text summary and a table view. Items from projects you cannot see are counted but not shown.

## Journeys

**Journeys** shows how stories across teams connect: the Jira issue links between them and the end-to-end tests that prove several stories at once. Switch between the graph and a list. Projects you cannot see are counted but never shown.

<figure markdown>
![The Journeys page showing stories in different projects connected by issue links and shared end-to-end tests. Synthetic demo data.](../../assets/img/sc-quality/journeys.png)
<figcaption>Journeys across teams. Synthetic data.</figcaption>
</figure>

One automated end-to-end test can prove parts of several stories. See [evidence anchors](../automation/playwright.md#one-test-several-stories).
