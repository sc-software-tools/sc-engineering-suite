---
title: SC Quality privacy policy
description: Draft privacy policy for the SC Quality app for Jira Cloud: what the app stores in Atlassian's Forge storage, who can see it, no tracking, retention and deletion.
section: sc-quality
status: Draft
ogimage: assets/img/sc-quality/icon-512.png
updated: 5 December 2026
---
# SC Quality privacy policy

:::draft Draft, effective on Marketplace listing
This is a draft. It describes how SC Quality handles data as the app is built today. It takes effect when SC Quality is listed on the Atlassian Marketplace, and it may change before then. The date of the final version will be shown at the top of this page.
:::

## Who we are

SC Quality is made by SC Software ("we", "us"), a UK sole trader business based in Wales. For privacy questions, email [sc-developer@outlook.com](mailto:sc-developer@outlook.com?subject=%5BSC%20Quality%5D%20Privacy) with "[SC Quality]" in the subject. Our postal address is available on request.

## Our role under data protection law

For the data your team puts into the app, your organisation is the **controller** and SC Software is a **processor** acting on your instructions. Atlassian hosts the app's storage on its Forge platform as part of your Atlassian Cloud site. Organisations that need written processing terms can use our [data processing agreement](/sc-quality/dpa/).

## What this policy covers

This policy covers the SC Quality app for Jira Cloud and its Confluence publishing feature ("the app"). It does not cover Jira, Confluence or other Atlassian products; Atlassian's own privacy policy covers those. A short note about this documentation website is at the end.

## The short version

- The app runs entirely on Atlassian's Forge platform. Your data stays in Atlassian.
- We do not run servers for the app, and we cannot see your data.
- The app sends nothing outside Atlassian. There is no tracking, analytics or advertising in the app.
- We do not sell or share your data, and the app has no third-party processors.

## What the app stores

When people on your Jira site use the app, it stores the following in Atlassian's Forge storage for your site:

- **What your team creates in the app:** tests, steps, acceptance criteria, test runs and results, defect links, failures, concessions, report revisions, release decisions and an audit trail of changes.
- **A working copy of Jira information the user can already see,** such as issue keys, summaries, statuses, sprints, releases and issue links.
- **Each user's Atlassian account ID and display name,** and their role in the app, worked out from their Jira permissions. The app never collects email addresses or other profile details.
- **Display preferences,** such as theme, density and favourites.

Files added as evidence are saved as attachments on the Jira story, under your Jira permissions and retention. The app keeps only the file name, type, size, a checksum and a reference to the attachment.

Anything people type into tests, runs or notes is stored as they typed it. Please do not put sensitive personal data in test content.

## Why it is stored

Only to provide the app's features to your site: showing tests on stories, recording runs and evidence, and calculating reports and release recommendations.

## Where it is stored

In Atlassian's cloud, in the storage Forge provides for your site. Forge hosted storage follows your site's data residency setting. Atlassian runs the infrastructure; see Atlassian's own security and privacy documentation for how it is protected.

## Who can see it

People on your Jira site, according to their Jira permissions. The app checks those permissions on every request. SC Software staff have no access to your site's data. If you contact us for help and choose to share details, we use them only to answer you.

## How long it is kept

- Your data stays in your site's Forge storage while the app is installed.
- Detailed step results older than the retention period are trimmed by a daily job. A site administrator can see and shorten that period in the app. Run outcomes, failure records, evidence records and saved report revisions are kept.
- When the app is uninstalled, the app's stored data is removed under Atlassian's data lifecycle for Forge hosted storage. SC Software keeps no copy.
- Evidence attachments and bugs created from the app are ordinary Jira content and stay in Jira until someone deletes them there.

## Closed accounts

The app uses Atlassian's personal data reporting process every week. When an Atlassian account is closed, the app anonymises the personal data it holds for that account to "Former user". Display names are refreshed when they change in Atlassian.

## Logs

The app writes short technical logs to Atlassian's developer console. They contain no names, account IDs, issue keys or content.

## Your rights

You can ask to access, correct or delete personal data. Most requests are best handled by your Jira site administrator, who controls the data in your site. You can also contact us at [sc-developer@outlook.com](mailto:sc-developer@outlook.com?subject=%5BSC%20Quality%5D%20Privacy). You have the right to complain to your data protection regulator (in the UK, the Information Commissioner's Office).

## This website

This documentation site is hosted on GitHub Pages. It sets no cookies and uses no analytics, trackers or third-party scripts. GitHub, as the host, may log technical information such as IP addresses to run and secure the service; see GitHub's privacy statement.

## Changes

We will update this page when the app changes how it handles data, and change the date shown on it.
