---
title: Regression packs and run plans
description: "{{ quality }} regression packs that stay current, curated and dynamic packs, folders, run plans scoped to an environment and build, active runs and history."
---

# Regression packs and run plans

A regression pack is a saved selection of tests that stays current. **Regression** has three areas: **Packs**, **Active runs** and **History**.

<figure markdown>
![The Regression packs page with folders on the left, filters, and three packs with their folder, project and what they select. Synthetic demo data.](../../assets/img/sc-quality/regression-packs.png)
<figcaption>Regression packs. Synthetic data.</figcaption>
</figure>


## Creating a pack

On **Packs**, choose **New pack** and say which tests it selects:

- tags, kind and library state;
- a linked story, epic, sprint or release;
- the last outcome (including "never run"), flaky or not;
- words in the title.

The number of matching tests updates as you go. A **dynamic** pack picks up new tests that match automatically. When a filter cannot express what you want, pin tests in or leave them out by hand, or keep a **curated** list. Packs can be grouped into folders, starred as favourites and archived.

## Running a pack

**Run this pack** creates a run plan: the tests the pack selects right now, at their current versions.

- Run the tests as usual from the plan. Progress counts every result recorded for those tests since the plan started, and the same results feed every report. Nothing is copied, so there is no second set of results to keep in step.
- If you give the plan an environment or a build, only results recorded on that environment and build count towards it, so a run on production does not tick off a staging plan.
- Open plans are listed under **Active runs**. Close the plan when you are done; it moves to **History**. A closed plan is frozen: later results do not change it.
