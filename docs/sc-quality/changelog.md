---
title: "{{ quality }} release notes"
description: "{{ quality }} release notes. No public release yet; these notes summarise development so far, newest first."
---

# Release notes

!!! note "No public release yet"
    {{ quality }} has not been released. These notes summarise development so far, newest first. Numbered releases will be listed here once the app is on the Atlassian Marketplace.

## December 2026: access checks, speed and the first release build

- **Access checks**: opening a screen always waits for the current answer from the server, which includes a fresh Jira permission check. Content is never shown from memory first. An **Updating** mark shows when content on screen is being refreshed.
- **Speed**: the app downloads less than half as much before its first screen; other screens load when you open them.
- **Library**: move tests and folders by drag and drop or from the keyboard, create a folder while moving, undo a move, select across pages, and resize or hide the panes.
- **Installation**: the first set-up finishes in the background, and the page says how long is left.
- **Agent access** (agent keys, the read commands of the command line, and the MCP server) is not in the first release.

## December 2026: archive, licensing, startup and security

- **Archive and retention**: older runs move to an archive as verified, compressed bundles, and every report, trend and flaky figure stays exactly the same. Data classes with administrator windows, removal only after a preview and confirmation, and verify, export and restore for the archive. Storage levels at 95, 97.5 and 99.5% that always keep governance records and reading.
- **Licence states**: an evaluation banner, and a read-only state when a subscription is not active: everything stays readable and exportable, CI batches wait in the client spool.
- **Startup**: the app opens with fewer calls and shows Home's content first. Updates no longer show "updating" after a passing read error, and adding an index never takes the app offline.
- **Security**: restricted issues are checked with Jira on every request; sensitive answers are never cached in the browser, and the browser cache is cleared when the person changes or access is refused.

## December 2026: scale and enterprise readiness

- **Work items** replaces Stories as the item-by-item list, with testing-status filters, saved views, paging and configurable work item types. **Home** now gives a scope summary, what needs attention and the most urgent items. **My dashboard** holds personal widgets.
- **Library workspace** for large libraries: collections, folders per project, server-side search and paging, saved filters, bulk moves and suggested organisation.
- **Regression** split into Packs, Active runs and History, with folders, favourites, archive, and curated or dynamic packs. Closed run plans are frozen.
- **Storage capacity**: estimated storage use against Atlassian's limit, warnings at 50, 75 and 90%, bulk uploads refused at 95% with nothing deleted, compressed large reports, and an administrator archive export.
- **Performance**: screens no longer slow down as history grows; large libraries, release reports and regression lists stay quick.
- **Upgrades**: storage changes after an update run once, in the background, with an "updating" state that retries on its own.
- **Security**: Jira issue security levels applied to every read; point-of-use permission checks for writes and exports; access holds for urgent removals; identifiers of hidden items removed from free text; upload token expiry and revocation.

## Migration, agents and Composer

- **Migration** from Xray, Zephyr Scale, Zephyr Essential and TestRail exports and APIs, with a dry run, resumable batches, a reconciliation report and reversal.
- **Automation Composer**: scenarios composed from registered components, run by runners on your own machines.
- **Command line and MCP**: read commands, metrics for dashboards, change proposals and an MCP server for AI assistants (the agent API they use is not yet enabled).
- More integrations: NUnit, xUnit, Cucumber Messages, Cypress results, Newman, Bruno, native plugins for cucumber-js, Cypress, Newman, pytest and JUnit 5, and BrowserStack and LambdaTest session references.

## Release decisions and team workflow

- Release decisions: Go, Go with conditions or No go against a versioned release policy, with sealed records, a printable record and a JSON download.
- Regression packs that stay current, and run plans that count only results from the plan's environment and build.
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
