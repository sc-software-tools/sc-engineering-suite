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

- tags, test type and library state;
- a linked story, epic, sprint or release;
- the last outcome (including "never run"), flaky or not;
- words in the title.

The number of matching tests updates as you go. A **dynamic** pack picks up new tests that match automatically. When a filter cannot express what you want, pin tests in or leave them out by hand, or keep a **curated** list. Packs can be grouped into folders, starred as favourites and archived.

## Running a pack

**Run this pack** creates a run plan: the tests the pack selects right now, at their current versions.

- Run the tests as usual from the plan. Progress counts every result recorded for those tests since the plan started, and the same results feed every report. Nothing is copied, so there is no second set of results to keep in step.
- If you give the plan an environment or a build, only results recorded on that environment and build count towards it, so a run on production does not tick off a staging plan.
- Open plans are listed under **Active runs**. Close the plan when you are done; it moves to **History**. A closed plan is frozen: later results do not change it.

## Sharing the work out

Open a plan's **Assignments** to say who should run which tests. It is optional: anyone can still record a result.

- Tick tests and choose a person. Hold ++shift++ and tick another to select everything between them. Choose a column heading to sort.
- **Share out** splits the tests nobody has yet, or the ones you ticked, between people: evenly, by percentage, or to level up whoever has least. It shows how many each person will get before you confirm.

People find their tests under **My work, To run**, grouped as still to do, failed, blocked and passed.

## Recording a result

Choose **Run** beside a test, in My work, a run plan, the Library or a story. It is the same screen everywhere, and **Execution** in the menu is its home: it offers the next test that is yours, finds any test by name, and lists the run plans in progress. **Save and run next** takes you straight through your own list. Mark each step (or press ++p++, ++f++, ++b++ or ++s++), say what happened, and attach screenshots, videos or files to a step or to the whole test. You can paste a screenshot straight in.

The worst step decides: if one step fails, the test counts as failed, even when others passed or were blocked. After a failed or blocked result you can **Raise a bug**. It is filled in from the steps and what happened, and you check it before it is created.
