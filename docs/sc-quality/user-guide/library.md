---
title: Library and reviews
description: "The {{ quality }} test library. Collections, folders, search, health flags, versions with a word-by-word diff, tags, retiring tests, automated tests and test reviews."
---

# Library and reviews

The **Library** holds maintained tests: manual tests, automated tests registered by your CI, and exploratory sessions that were promoted. One-off exploratory records stay out of it unless you promote them.

<figure markdown>
![The Library with collections on the left (All library tests, Automated, Manual, Recently updated, Recently failed, Needs maintenance, Possible duplicates, Unfiled, One-off records, Retired), folders per project, and the tests as a full-width table with their project, folder, kind, version, last result, runs and health. Synthetic demo data.](../../assets/img/sc-quality/library.png)
<figcaption>The Library: collections, folders and the test table. Synthetic data.</figcaption>
</figure>

## Finding tests

- **Collections** on the left are ready-made views: all tests, automated, manual, recently updated, recently failed, needs maintenance, possible duplicates, unfiled, one-off records and retired.
- **Folders** are per project. Testers organise folders; viewers can browse them.
- **Search and filters** cover title or test id, kind, library state, health, tag and sort order. Search runs on the server, so it stays quick in large libraries. **Save filter** keeps a filter for later.
- **Suggested organisation** proposes folders for unfiled tests. Nothing moves until you apply the suggestions you want.

## Organising tests

**Select** tests with their checkboxes. Shift-click selects a range, and the selection is kept from page to page. **Select all matching** takes every test the current filter finds, up to a limit the screen shows.

**Move** tests in any of these ways:

- Drag a test onto a folder, with a mouse, a pen or by touch from its handle. Dragging a selected test moves the whole selection.
- Press ++m++, or choose **Move to folder**. The dialog lists the folders of the test's project and can create a new one in place.
- Right-click a folder to rename, move or add to it.

A test can only go into a folder of its own project. When a target is not allowed, the screen says why. **Unfiled** takes a test out of its folder. ++esc++ cancels a drag, and **Undo** reverses a move.

Drag a folder to put it inside another, or to change its order. The folder's menu does the same from the keyboard.

**Tag** several tests at once, with undo. **Retire** several at once if you are a lead; it asks for a reason.

With no test open, the list uses the whole width. Opening a test shows it beside the list. You can resize or hide the panes, and your choice is remembered.

## Health flags

| Flag | Meaning |
| --- | --- |
| Duplicate | Very similar to another test |
| Never run | Has no results yet |
| Changed | Its steps changed since the last run |
| Unlinked | Not linked to any story |
| Flaky | Results flip between passed and failed on the same version and environment |

**Library health** gives the counts for each flag across the projects you can see.

## A test and its versions

Open a test to see its steps, every version with a word-by-word diff of what changed, the runs grouped by the version they ran against, and the stories it proves.

- Editing a manual test creates a new version. Earlier results stay attached to the version they proved, so a pass on an older version is shown as stale, never as current proof.
- **Tags** (for example `smoke` or `checkout`) filter the library and are what regression packs usually select on.
- **Retire** needs a reason and keeps the test's history. A retired test can be reinstated, also with a reason.

## Automated tests

Automated tests are registered by your CI (see [automation](../automation/index.md)). They follow the source code, so they are read-only here. Their official steps only change from the branch your administrator marks as trusted, and only when the full step list is reported.

To suggest a change, choose **Propose a change**. {{ quality }} writes the step changes as a patch with a suggested commit message, for a developer to apply. The test and the repository are never changed from {{ quality }}.

## Reviews

On a test, **Ask for a review** sends it to a named colleague who can see that project. They approve it or ask for changes, with a note. Reviews are advice: they never block running, editing or reporting. Your inbox is the **Reviews** page. An administrator can switch review requests off; history stays, and open requests can still be answered.
