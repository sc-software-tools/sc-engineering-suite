---
title: Library and reviews
description: "The {{ quality }} test library. Folders, ready-made lists, search, health flags, versions with a word-by-word diff, tags, retiring tests, automated tests and test reviews."
---

# Library and reviews

The **Library** holds maintained tests: manual tests, automated tests registered by your CI, and exploratory sessions that were promoted. One-off exploratory records stay out of it unless you promote them.

<figure markdown>
![The Library with ready-made lists and folders per project on the left, and the tests as a full-width table with their project, folder, kind, version, last result, runs and health. Synthetic demo data.](../../assets/img/sc-quality/library.png)
<figcaption>The Library: folders and the test table. Synthetic data.</figcaption>
</figure>

## Finding tests

- **The library belongs to the project.** Every board in a Jira project shares it. Inside a project you see that project's tests; choose another project, or **All my projects**, at the top of the left pane.
- **Folders** usually follow the areas or components of your product. Testers organise folders; viewers can browse them.
- **Ready-made lists** open under All library tests: automated, manual, recently updated, recently failed, needs maintenance, possible duplicates, unfiled, one-off records and retired.
- **Search and filters** cover title or test id, test type, library state, health, tag and sort order. Search ignores capitals and finds part words in any order: `card exp` finds "Expired card is rejected". **Save filter** keeps a filter for later.
- **Suggest folders** groups tests that are not in a folder yet: by the epic of the stories they are linked to, by titles that start the same way ("Checkout: pay by card"), by an area tag such as `area:checkout`, or by the suite or folder they came from. A group needs at least two tests. Nothing moves until you accept it.

## Organising tests

**Select** tests with their checkboxes. Shift-click selects a range, and the selection is kept from page to page. **Select all matching** takes every test the current filter finds, up to a limit the screen shows.

**Move** tests in any of these ways:

- Drag a test onto a folder, with a mouse, a pen or by touch from its handle. Dragging a selected test moves the whole selection.
- Press ++m++, or choose **Move to folder**. The dialog lists the folders of the test's project and can create a new one in place.
- Right-click a folder to rename, move or add to it.

A test and its results belong to one project, so it can only go into a folder there. To use it somewhere else, choose **Move to folder**, then **Copy to another project**: up to 25 manual tests at a time, with their steps and tags. The originals stay, with their results. **Unfiled** takes a test out of its folder. ++esc++ cancels a drag, and **Undo** reverses a move.

Drag a folder to put it inside another, or to change its order. The folder's menu does the same from the keyboard.

**Tag** several tests at once, with undo. Pick from the tags in use, or create a new one. If it looks like a slip for an existing tag, {{ quality }} asks whether you meant that one. **Retire** several at once if you are a lead; it asks for a reason.

With no test open, the list uses the whole width. Opening a test shows it beside the list. You can resize or hide the panes, and your choice is remembered.

## Health flags

| Flag | Meaning |
| --- | --- |
| Duplicate | Very similar to another test |
| Never run | Has no results yet |
| Changed | Its steps changed since the last run |
| Unlinked | Not linked to any story |
| Flaky | Results flip between passed and failed on the same version and environment |

**Library health** suggests things to tidy up: duplicates, tests nobody has run or updated, and tests worth automating. It opens on your project and only ever looks at projects you can see.

## A test and its versions

Open a test to see its steps, every version with a word-by-word diff of what changed, the runs grouped by the version they ran against, and the stories it proves.

- Editing a manual test creates a new version. Earlier results stay attached to the version they proved, so a pass on an older version is shown as stale, never as current proof.
- **Tags** (for example `smoke` or `checkout`) filter the library and are what regression packs usually select on.
- **Retire** needs a reason and keeps the test's history. A retired test can be reinstated, also with a reason.

## Automated tests

Automated tests are registered by your CI (see [automation](../automation/index.md)). They follow the source code, so they are read-only here. Their official steps only change from the branch your administrator marks as trusted, and only when the full step list is reported.

To suggest a change, choose **Propose a change**. {{ quality }} writes the step changes as a patch with a suggested commit message, for a developer to apply. The test and the repository are never changed from {{ quality }}.

## Reviews

On a test, **Ask for a review** sends it to a colleague who can see that project. To ask about many at once, tick them in the Library, then choose **Change selected**, **Ask for a review**.

The reviewer finds them under **My work, To review**. They approve, or ask for changes with a note, one at a time or several together. If they open the test itself, the button there says **Answer the review**.

The test's **Reviews** tab keeps the whole conversation: who asked, who answered, and every note. The Library and reports show where each test stands: not reviewed, in review, reviewed, changes asked for, or changed since review.

Reviews are advice. They never stop a test being run, and never change a result or a report's status. An administrator can switch review requests off; history stays, and open requests can still be answered.

## Changing many tests at once

Tick tests in the Library and choose **Change selected**: move them to a folder, add or remove a tag, ask for a review, copy them to another project, or retire them (leads only). You see what will happen before anything is saved.
