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

**Failures** groups open failures as known failures, quarantined and retest pending, with the test, the stories it affects, the last failing run and any defect or concession. It opens on the project you are in; choose **All projects** to see the rest. Testers look into failures, raise bugs and retest. Leads quarantine. Approvers decide concessions.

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

A test lead can set a known failure aside for a while, so it does not distract from new ones. It needs a linked bug, a reason, an end date (up to the longest an administrator allows, 30 days by default) and what would end it sooner. It still shows and still counts as a failure, and it comes back by itself on the end date.

A failure has one quarantine at a time. **Change quarantine** edits or ends it, and the **History** button shows every change, with who made it and when.

## Concessions

A concession says "we know this fails, and we accept it for now". Choose **Concession** beside a failure and give:

- the reason, the risk and the impact;
- anything that limits the risk;
- an end date and the scope it covers.

A failure can have one open concession at a time. You can change yours while it waits; what it said before is kept in its history.

It then waits under **My work, To sign off**. Only an approver on every project in that scope can decide, and never the person who asked. The list names who can. **Decided** keeps every earlier decision, with the note.

An approved concession shows the report as **Complete with concessions**; the failure still counts as a failure. Concessions end on their date and are flagged if a new failure appears on a different build.
