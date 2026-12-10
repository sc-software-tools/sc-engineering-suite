---
title: Failures, defects and concessions
description: "How {{ quality }} keeps failures honest. The failure register, raising Jira defects from failed runs, recording fixes and retests, quarantine and concessions."
---

# Failures, defects and concessions

A failed test opens a failure record that stays open until a retest on the right build proves it fixed.

<figure markdown>
![The Failures page grouping open failures as known failures, quarantined and retest pending, with the affected stories, last failing build, defects and concessions. Synthetic demo data.](../../assets/img/sc-quality/failures.png)
<figcaption>The failure register. Synthetic data.</figcaption>
</figure>

## The Failures page

**Failures** groups open failures as known failures, quarantined and retest pending, with the test, the stories it affects, the last failing run and any defect or concession. It covers every project you can see.

## Defects

From a failed run, choose **Raise defect**. Inside Jira this creates a real Jira bug, as you, in the run's project:

- {{ quality }} fills in the steps, expected and actual results, environment, build, commit, browser and the evidence;
- it links the bug to the affected stories as **Relates to** or **Is blocked by**;
- if the same failure already has an open bug, it suggests linking that one instead of creating a duplicate;
- bugs it creates carry the label `sc-quality`.

Administrators can also switch on automatic defects for failures from CI. This is off by default; see [administration settings](../admin-guide/administration.md#defects-and-quarantine).

## Fixes and retests

When a defect is fixed, choose **Record fix** and enter the build that contains the fix. Inside Jira this is accepted only once Jira shows the bug as done; a bug that is still open is refused with its Jira status.

The failure then moves to **retest pending**. It closes only when the test passes on that build or a later one. A pass on an earlier build does not count.

## Quarantine

A test lead can quarantine a known flaky failure for up to the maximum an administrator sets (30 days by default), with a reason, a linked defect and what would end it. Quarantine never turns a failure into a pass.

## Concessions

When a release needs to go ahead with a known failure, request a concession with:

- the reason, the risk and the impact;
- any compensating controls;
- an expiry date and the scope it covers.

Only an approver on every project in that scope can approve it, and never the person who asked. An approved concession shows the report as **Complete with concessions**; the failure is still shown and is never counted as a pass. Concessions expire, can be rejected, and are flagged for review if a new failure appears on a different build.
