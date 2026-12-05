---
title: SC Quality user guide
description: How to use SC Quality in Jira: testing a story, exploratory sessions, the test library, reports, release decisions, regression packs, failures, insights, import and export, and keyboard shortcuts.
section: sc-quality
status: In development
toc: true
ogimage: assets/img/sc-quality/icon-512.png
updated: 5 December 2026
---
# SC Quality user guide

<p class="lead">SC Quality is test management inside Jira: you test in the story, and the reports work themselves out from what you record. This guide is for testers, test leads, approvers and delivery managers.</p>

:::note In development
SC Quality is not yet available on the Atlassian Marketplace. This guide describes the app as it is built and tested today.
:::

## Getting started

SC Quality appears in two places in Jira: a testing panel on every story, and a full app on each project's SC Quality tab.

**On a story.** Open any story, bug or task. The first time, click the apps button under the summary and choose **SC Quality**; Jira then keeps the panel on that issue. The panel shows the story's acceptance criteria, its tests, the latest results and the story's own completion report.

**On a project.** Open a Jira project and click the **SC Quality** tab in the project navigation. This is the full app:

| Page | What it is for |
| --- | --- |
| Home | Every story in scope with its results, coverage, defects and the next thing to do |
| Stories | All work items with their testing state |
| Reports | Test completion reports for any scope, with revisions and sign-off |
| Insights | Trends, flaky tests and workflow analytics |
| Journeys | How stories across teams connect, and the tests they share |
| Library | Every test, its versions, health flags and history |
| Regression packs | Saved selections of tests, run as a plan |
| Reviews | Reviews you have been asked for, or asked others for |
| Failures | Known failures, quarantine, defects, concessions and retests |
| Integrations | How automation results reach SC Quality, and recent uploads |
| Import and export | Bring test cases in from Excel, Word or CSV; export everything |
| Achievements | Optional and private quality achievements |
| Settings | Your look and start page; administration for admins |

**What you can see.** SC Quality follows Jira permissions. You see the projects you can see in Jira, and your role comes from your Jira permissions: viewers can read, people who can create or edit issues can test, and project or site administrators are admins. Lead and approver roles are granted by an SC Quality administrator.

**First use on a new site.** The first time anyone opens SC Quality after it is installed, it sets up its storage. This takes about a minute; the screen shows a loading state and retries on its own.

## Testing a story

Everything for one story happens in its panel: criteria, tests, runs and evidence.

### Acceptance criteria

SC Quality reads acceptance criteria from the story description. Write them as a bulleted or numbered list under a line such as "Acceptance criteria:". Each one appears in the panel as AC1, AC2 and so on, with its coverage: **Passed**, **Failed**, **Not run** or **Not covered**.

- Add a criterion by typing it into **Add an acceptance criterion** and pressing Enter.
- Remove one with the bin icon. Removing or rewording a criterion is recorded, and any result proving the old wording is marked **stale** until it is run again.

### Writing a test

1. Click **Add test** (or press **N**).
2. Give it a title that says what it proves.
3. Optionally choose the acceptance criterion it covers. Leave it on **Whole story** if it proves the story in general.
4. Type steps: an action and, where useful, an expected result. Enter adds a step; pasting several lines or a table from Excel or Word creates several steps at once.
5. Press **Ctrl+Enter** or click **Save test**.

Steps can use simple formatting: bold, italic, code, links, lists and tables. Gherkin (Given, When, Then) is recognised automatically. Drafts save as you type.

Made a mistake? **Ctrl+Z** straight after removing, moving or adding a step puts it back, and the **Undo** button under the steps does the same for earlier step changes. Inside a field, Ctrl+Z undoes your typing as normal.

### Running a test

1. Click **Run** on the test.
2. Check the environment and build. Results only count for the build and environment you record.
3. Mark each step with a key: **P** passed, **F** failed, **B** blocked, **S** skipped. Add what actually happened in **Actual result** when a step fails.
4. Click **Save run** (or **Ctrl+Enter**). The overall outcome is worked out from the steps.

### Evidence

Paste a screenshot, drag files onto the run, or use the file picker. Files are saved as attachments on the story, so they follow your Jira permissions and retention. Images show as thumbnails and open full size. Accepted types are images, video, PDF, text logs, JSON and CSV.

**Marking moments in a video.** On a video you can mark segments: a start, an end, a label and, if you like, the step or criterion it shows. In the evidence viewer, click a segment to jump straight to it. Segments are notes on the video; the file itself is never changed.

### What the panel tells you

The top of the panel shows the story's status (for example **Complete** or **Not met**), how many tests and runs count, and how many criteria are covered. **Test Completion Report** opens the full report for just this story.

## Exploratory sessions and the test library

Exploratory testing stays a one-off until you decide it is worth keeping.

**Recording a session.** Click **Exploratory session** (or press **E**) on a story. Write notes as you go and record the outcome. The session counts as a result for that story but does not add a test to the library.

**Promoting to the library.** If a session is worth repeating, choose **Promote to library**. SC Quality suggests steps from your notes: bullets, Gherkin and "Expected:" lines become actions and expected results. Lines that record what happened ("Actual:", "Observed:") stay as observations and never become expected results, and nothing is guessed: an expected result is left empty unless your notes state it. Check the steps, then save. SC Quality checks for similar tests first and warns you about duplicates; you can link the existing test instead.

**The library.** The Library page lists every test with its kind (manual, exploratory or automated), its linked stories, its last result and health flags:

| Flag | Meaning |
| --- | --- |
| Duplicate | Very similar to another test |
| Never run | Has no results yet |
| Changed | Its steps changed since the last run |
| Unlinked | Not linked to any story |
| Flaky | Results flip between passed and failed on the same version and environment |

Open a test to see every version with a word-by-word diff of what changed, and the runs grouped by the version they ran against. Editing a manual test creates a new version; earlier results stay attached to the version they proved. Retiring a test needs a reason and keeps its history.

**Tags.** Add tags to a test (for example `smoke` or `checkout`) and filter the library by them. Tags are what regression packs usually select on.

**Reviews.** On a test, **Ask for a review** sends it to a named colleague who can see that project. They approve it or ask for changes, with a note. Reviews are advice: they never block running, editing or reporting. Your inbox is the **Reviews** page.

**Automated tests** are read-only here: they follow the source code, so change them in the repository. To suggest a change, choose **Propose a change**: SC Quality writes the step changes as a patch file with a suggested commit message, for a developer to apply. The test and the repository are never changed from here.

## Reports

A test completion report answers "is this done?" for any scope, worked out from recorded results. Nobody types it.

**Choosing a scope.** On the Reports page pick a scope type and the item: a ticket, a group of tickets, an epic, an initiative, a sprint, a release (fix version) or a whole project. Epics and initiatives include everything beneath them, without counting shared tests twice. You can also scope a report by a **JQL query** or a **saved filter**; Jira runs it as you, and up to 200 issues are included (the report says so if more matched).

**The status.** Every report has one overall status, with the reasons listed underneath:

| Status | Meaning |
| --- | --- |
| Complete | Every required test passed on the right build, and criteria are covered as your policy requires |
| Complete with concessions | Complete except for failures an approver has accepted in writing |
| In progress | Tests are still to run, blocked, or waiting for a retest |
| Not met | A required test is failing with no approved concession |
| Unknown | Part of the scope is hidden from you or has nothing to judge |

A story marked Done in Jira is not treated as tested. A fixed defect only counts once it is retested on a build that contains the fix.

**Two views.** The executive view shows the status, a plain summary, the key numbers and a breakdown by team. The detailed view lists every story with each test link's result, the reason, the build, the environment and the evidence.

**Saving and signing off.** **Save revision** freezes the report as it is now; saved revisions can never be edited. An approver can **Sign off** a revision with a rationale. Later, compare the frozen revision with the live report to see what changed. Reports with hidden items cannot be saved or signed off, so a partial view is never presented as complete.

**Sharing.** Copy a short summary for chat, or export HTML or CSV. Exports carry the same numbers as the screen.

**Publishing to Confluence.** **Publish to Confluence** creates a page with the report in a space and under a parent page you choose. It is created as you, so Confluence applies your permissions. Publishing again updates the same page with a version note.

**On a dashboard.** Add the **SC Quality test completion** gadget to any Jira dashboard and choose a project, epic, release or saved filter. It shows the status and the key numbers, kept current from recorded results.

### Release decisions

**Release decision** (on any report) turns the report into a recommendation against your release policy: **Go**, **Go with conditions** or **No go**, with every reason and a link to the evidence behind it. Anything that cannot be judged counts against the release, never for it.

- An administrator sets the policy: for example, the environment results must come from, minimum criteria coverage, no stale results, limits on tests not run and open defects, whether concessions are conditions or blockers, and whether a signed report is required. Saving creates a new policy version; SC Quality never edits earlier versions.
- An approver records the decision. It stores the recommendation, the report as it was, and a seal: SC Quality never edits the record, and any change made outside it shows as a failed seal check.
- An approver can decide differently from the recommendation, with a written justification of at least 30 characters. Both the recommendation and the decision stay on record.
- Each signed decision has a **Printable record** (a standalone page to print, save as PDF or attach to a change ticket) and a **JSON** download for audit tools. Both show the decision exactly as signed and say whether its seal still checks out.

### Journeys

**Journeys** shows how stories across teams connect: the Jira issue links between them and the end-to-end tests that prove several stories at once. Switch between the graph and a list. Projects you cannot see are counted but never shown.

## Regression packs and run plans

A regression pack is a saved selection of tests that stays current: new tests that match it join automatically.

**Creating a pack.** On **Regression packs**, choose **New pack** and say which tests it selects: tags, kind, library state, a linked story, epic, sprint or release, the last outcome (including "never run"), flaky or not, and words in the title. The number of matching tests updates as you go. When a filter cannot express what you want, pin tests in or leave them out by hand. Packs can be grouped into folders.

**Running a pack.** **Run this pack** creates a run plan: the tests the pack selects right now, at their current versions. Run them as usual from the plan; progress counts every result recorded for those tests since the plan started, and the same results feed every report. If you give the plan an environment or a build, only results recorded on that environment and build count towards it, so a run on production does not tick off a staging plan. Nothing is copied, so there is no second set of results to keep in step. Close the plan when you are done.

## Failures, defects, quarantine, concessions and retests

A failed test opens a failure record that stays until a retest on the right build proves it fixed.

**The Failures page** groups open failures as known failures, quarantined and retest pending, with the test, the stories it affects, the last failing run and any defect or concession.

**Defects.** From a failed run, choose **Raise defect**. This creates a real Jira bug, as you, in the run's project. SC Quality fills in the steps, expected and actual results, environment, build, commit, browser and the evidence, and links the bug to the affected stories as **Relates to** or **Is blocked by**. If the same failure already has an open bug, it suggests linking that one instead of creating a duplicate. Bugs it creates carry the label `sc-quality`.

**Fixes and retests.** When a defect is fixed, choose **Record fix** and enter the build that contains the fix. This is accepted only once Jira shows the bug as done; a bug that is still open is refused with its Jira status. The failure moves to **retest pending**. It closes only when the test passes on that build or a later one. Passing on an earlier build does not count.

**Quarantine.** A test lead can quarantine a known flaky failure for up to 30 days, with a reason, a linked defect and what would end it. Quarantine never turns a failure into a pass.

**Concessions.** When a release needs to go ahead with a known failure, request a concession: the reason, the risk and impact, any compensating controls, an expiry and the scope it covers. Only an approver on every project in that scope can approve it, and never the person who asked. An approved concession shows the report as **Complete with concessions**; the failure is still shown and is never counted as a pass. Concessions expire, can be rejected, and are flagged for review if a new failure appears on a different build.

## Insights

Insights shows how testing is trending for a scope, calculated from recorded runs and Jira status history. It measures activity, not people.

Pick a scope, a period (for example the last 28 days) and optionally an environment. You get:

- **Pass rate** over time: passed divided by executed runs (passed, failed and blocked). Skipped and not-run results are left out, and days with nothing executed have no value rather than zero.
- **Run rate**: runs per day across the period.
- **Flaky tests**: tests whose results flip on the same version and environment. A test that starts failing and stays failing is shown as a regression instead.
- **Workflow**: time in status, items returned to In Progress after review, and defects reopened, from Jira's own history.
- **Forecast**: an indicative estimate of how many working days the outstanding required tests need, based on the recent run rate. It always shows its method and a range, and is labelled indicative.

Every chart has a text summary and a table view. Items from projects you cannot see are counted but not shown.

## Import and export

Bring existing test cases in from spreadsheets and documents, and take everything out whenever you want.

**Importing.**

1. Open **Import and export** and drop an Excel (.xlsx), Word (.docx) or CSV file.
2. Choose the sheet and header row if needed. SC Quality guesses which column is the title, step, action, expected result, issue key or tags; correct any it got wrong.
3. Check the preview of the first rows. Problems are listed with their row number.
4. Run a **dry run** to see exactly what would be created, then **Import**.

Re-importing the same file creates nothing new; changed rows become a new version of the test. Issue keys link the tests to stories you can see. Word files are read from their tables. Formulas in Excel are never run: the stored values are imported. Files up to 300 KB can be imported in Jira.

**Exporting.** Administrators can export the whole installation in one documented format (scq.export/1): tests with every version, links, runs, step results, evidence details, failures, defects, concessions, report revisions and the audit log. A CSV of tests is also available and imports straight back in. Your data is never locked in.

## Automation results

Automated tests from CI appear in SC Quality on their own; nobody types them in.

When your pipeline uploads results (Playwright, JUnit XML, .NET TRX, pytest JSON reports, Cucumber JSON and Cypress mochawesome), each automated test appears in the Library with readable steps taken from the test code, its source file and its history. Results show on the stories the test is linked to, through issue keys in the test name or tags (for example `@WEB-101`). A key that only appears in the branch name (such as `feature/WEB-104-gift-cards`) is shown as a suggestion and never linked: a branch name is not evidence.

What testers should know:

- **One journey can prove several stories.** An end-to-end test can carry anchors, so its steps prove parts of different stories. A story only counts as proven if the run actually reached its steps; an unreached step counts as not run.
- **Only the main branch changes a test.** Results from feature branches are recorded, but the test's official steps only change from the branch your admin marks as trusted, and only when the full step list is reported.
- **Retries are attempts.** A test that fails then passes on retry shows both attempts and is a candidate for the flaky list.
- **Nothing is lost.** If uploads are paused or over a limit, the CI side keeps results and sends them later.

Setting this up is covered in the [administrator guide](/sc-quality/admin-guide/#connecting-ci).

## Settings and administration

**Your settings** apply only to you and follow you between devices:

- **Theme**: system, light, dark or OLED dark.
- **Accent colour**: six built in, or your own, checked for readable contrast.
- **Presets**: Calm, Focus, Review and Night shift set several options at once.
- **Density** and **motion**, including a setting that respects reduced motion.
- **Start page** and an optional, private **achievements** view.

**Leaderboards** are off unless an administrator turns them on for a team or the organisation, and even then you appear only if you opt in on the Achievements page. They count meaningful quality work (for example a written review or a confirmed defect), with daily caps, never raw test counts or pass rates. Challenges and seasons are set by administrators; completing a challenge earns a badge that never appears in any report.

**Administration** is for SC Quality administrators only, meaning people who are admins of every project they can see (in practice, Jira site administrators). Every change is recorded in the change log.

| Section | What you set |
| --- | --- |
| Report policy | How acceptance criteria and negative coverage affect reports: off, advisory or gate. Which environment's results count by default |
| Environments | Names, aliases and which are trusted |
| Lead and approver roles | Who can quarantine and who can approve concessions and sign off |
| Usage and limits | Current usage against your site's limits, a switch to pause automation uploads, and limits you can tighten |
| Retention | How long detailed step results are kept. Outcomes, failures, evidence and saved revisions are always kept |
| Achievements | Off or on, private by default, points and daily caps |
| Workflow statuses | How your Jira statuses map to stages for workflow analytics |
| Jira automation | Optional rules that comment on or move a story when its tests pass or fail. Off by default, with a dry-run mode |
| Change log | Every administration change, with before and after |

**Workflow settings** (Settings, Workflow) let an administrator switch review requests off (history stays, and open requests can still be answered) and set leaderboard seasons and challenges.

## Keyboard shortcuts and tips

Most things can be done without the mouse. Press **?** anywhere to see the full list.

| Keys | Action |
| --- | --- |
| Ctrl+K | Command palette: jump to any page, story, report or test |
| ? | Show keyboard shortcuts |
| G then H, S, R, T, L, F, I, X, A | Go to Home, Stories, Reports, Insights, Library, Failures, Integrations, Import and export, Achievements |
| G then J, P, V | Go to Journeys, Regression packs, Reviews |
| N | Add a test to the current story |
| E | Start an exploratory session |
| P, F, B, S | Mark the current step passed, failed, blocked or skipped while running |
| Enter | Add a step while writing a test |
| Ctrl+Enter | Save the test or the run |
| Ctrl+B, Ctrl+I, Ctrl+E, Ctrl+K | Bold, italic, code and link inside a step |
| Esc | Close a drawer or dialog |

**Tips**

- Paste a table from Excel or Word into a step to create one step per row.
- Star a story or report to pin it to your favourites in the sidebar.
- Save a filtered view on Home to come back to the same slice later.
- A story with no tests is never shown as complete; it always counts as untested.
