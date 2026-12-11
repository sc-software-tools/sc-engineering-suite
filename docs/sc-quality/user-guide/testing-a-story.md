---
title: Testing a story
description: "Acceptance criteria, writing and running tests, evidence, exploratory sessions and correcting a run, all in the {{ quality }} panel on a Jira story."
---

# Testing a story

Everything for one story happens in its panel: acceptance criteria, tests, runs and evidence.

## On the Jira ticket

**On the right**, under the ticket's details, **Testing** shows how far testing has got: a ring of results, what needs attention, and a button to open the testing. It is there on every ticket. When it is folded, a coloured label still says, for example, "2 to run" or "1 failed".

**In the middle**, the {{ quality }} panel shows the same card with the first tests, each with a **Run** button. Choose **Show details** for everything below. To see the panel on every ticket, a Jira administrator opens its **•••** menu and chooses **Show for all work items**, once in each project. **Administration**, then **Jira tickets**, shows how. Otherwise people add it to a ticket with the {{ quality }} button under the ticket's title.

<figure markdown>
![The {{ quality }} panel on story WEB-101 in the dark theme, with the Complete status, three passed acceptance criteria and the story's tests. Synthetic demo data.](../../assets/img/sc-quality/story-panel-dark.png)
<figcaption>The testing panel on a story, in the dark theme. Synthetic data.</figcaption>
</figure>

## Acceptance criteria

{{ quality }} reads acceptance criteria from the story description. Write them as a bulleted or numbered list under a line such as "Acceptance criteria:". Each appears in the panel as AC1, AC2 and so on, with its coverage: **Passed**, **Failed**, **Not run** or **Not covered**.

{{ quality }} shows the criteria it found and waits for you to accept them:

- **Add and create a test** accepts the criterion and writes a first test for it, ready to run. Open the test to make its steps more exact.
- **Add only** accepts it without a test. **Create a test** then appears beside it.
- **Run test** appears beside each criterion that has a manual test.

**Add a test**, at the top of the panel, offers the same suggested tests all at once, and also lets you write a new test, link an existing one or explore freely.

- Add a criterion by typing it into **Add an acceptance criterion** and pressing ++enter++.
- Remove one with the bin icon. Removing or rewording a criterion is recorded, and any result that proved the old wording is marked **stale** until it is run again.
- A criterion that cannot be tested here can be marked not applicable, with a reason. The reason is kept and shown in reports.

How uncovered criteria affect reports is set by an administrator in the [report policy](../admin-guide/administration.md#report-policy): off, advisory (the default) or gate.

## Writing a test

1. Click **Add test** (or press ++n++).
2. Give it a title that says what it proves.
3. Choose the acceptance criterion it covers, or leave it on **Whole story**.
4. Type steps: an action and, where useful, an expected result. ++enter++ adds a step; pasting several lines or a table from Excel or Word creates several steps at once.
5. Press ++ctrl+enter++ or click **Save test**.

Steps can use simple formatting: bold, italic, code, links, lists and tables. Gherkin (Given, When, Then) is recognised automatically. Drafts save as you type.

Made a mistake? ++ctrl+z++ straight after removing, moving or adding a step puts it back, and **Undo** under the steps does the same for earlier step changes. Inside a field, ++ctrl+z++ undoes your typing as normal.

**Link existing** links a test that already exists in the library to this story, instead of writing a copy.

## Running a test

1. Click **Run** on the test.
2. Check the environment and build. Results only count for the build and environment you record.
3. Mark each step: ++p++ passed, ++f++ failed, ++b++ blocked, ++s++ skipped. Add what actually happened in **What happened**.
4. Click **Save result** (or press ++ctrl+enter++). The overall outcome is worked out from the steps.

Recorded runs are never edited. If you recorded the wrong build or environment, correct the run: {{ quality }} records a correction that replaces the original in reports, and keeps both in the history.

## Evidence

Paste a screenshot, drag files onto the run, or use the file picker. Inside Jira, files are saved as attachments on the story, so they follow your Jira permissions and retention. Images show as thumbnails and open full size.

Accepted types are PNG, JPEG, GIF and WebP images, MP4 and WebM video, PDF, plain text, JSON and CSV. The declared type is never trusted: files must match their content.

**Marking moments in a video.** On a video you can mark segments: a start, an end, a label and, if you like, the step or criterion it shows. In the evidence viewer, click a segment to jump to it. Segments are notes on the video; the file itself is never changed.

## Exploratory sessions

Exploratory testing stays a one-off until you decide it is worth keeping.

- Click **Exploratory session** (or press ++e++). Write notes as you go and record the outcome. The session counts as a result for that story but does not add a test to the library.
- If the session is worth repeating, choose **Promote to library**. {{ quality }} suggests steps from your notes: bullets, Gherkin and "Expected:" lines become actions and expected results. Lines that record what happened ("Actual:", "Observed:") stay as observations and never become expected results. Nothing is guessed: an expected result is left empty unless your notes state it.
- Before saving, {{ quality }} checks for similar tests and warns you about likely duplicates, so you can link the existing test instead.

## What the panel tells you

The top of the panel shows the story's status (for example **Complete** or **Not met**), a plain summary of how many tests and runs count, and how many criteria are covered. **Test Completion Report** opens the full [report](reports.md) for just this story.
