---
title: SC Quality changelog
description: High-level changelog for SC Quality while it is in development. No public release yet.
section: sc-quality
status: In development
ogimage: assets/img/sc-quality/icon-512.png
updated: 5 December 2026
---
# Changelog

:::note No public release yet
SC Quality has not been released. These notes summarise development so far, newest first. Numbered releases will be listed here once the app is on the Atlassian Marketplace.
:::

## Release decisions and team workflow

- Release decisions: Go, Go with conditions or No go against a versioned release policy, with sealed, signed records, a printable record and a JSON download.
- Regression packs that stay current, with folders, and run plans that count only results from the plan's environment and build.
- Optional test reviews, step suggestions when promoting an exploratory session, and video segments on evidence.
- Opt-in leaderboards, seasons and challenges, private by default.
- Undo for step changes in the test editor.
- Automated accessibility checks with axe on every main screen, in light and dark themes.

## Native to Jira and Confluence

- Raise real Jira bugs from failed runs, filled in from the run and linked to the affected stories.
- Record a fix only once Jira shows the bug as done; failures close only on a passing retest on the fix build or later.
- Report scopes from JQL queries and saved filters, run as the user.
- Test completion gadget for Jira dashboards.
- Publish and update test completion reports as Confluence pages.
- Journeys: how stories across teams connect, and the tests they share.

## Product depth

- Import test cases from Excel, Word and CSV with a mapping preview and a dry run; full export in a documented format.
- Insights: pass rate, run rate, flaky tests, workflow analytics and an indicative forecast.
- Administration: report policy, environments, lead and approver roles, usage and limits, retention, optional Jira automation rules and a change log.
- Importers for .NET TRX, pytest JSON reports, Cucumber JSON and Cypress mochawesome.

## Running inside Jira

- The app runs on Atlassian Forge, with its own Forge SQL database per site.
- Roles worked out from Jira permissions, with every read and write checked on the server.
- Evidence saved as Jira attachments on the story.
- Upload tokens and a per-site upload address for CI results.
- Weekly personal data reporting and daily retention jobs.

## Foundations

- Testing panel on the story: acceptance criteria from the description, tests, step-by-step runs and evidence.
- Exploratory sessions that stay out of the library until promoted.
- A versioned test library with health flags.
- Automatic test completion reports for tickets, epics, initiatives, sprints, releases and projects, with saved revisions and sign-off.
- Failures, quarantine, concessions and retests on the right build.
- Playwright reporter and JUnit XML import, with a local spool and retry.
- Themes, accent colours, presets, density, keyboard shortcuts and a command palette.
