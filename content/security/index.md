---
title: Security overview
description: Security principles across the SC Engineering Suite: built on Atlassian Forge, data kept in Atlassian, permissions that follow Jira, honest records, and how to report a security issue.
toc: true
---
# Security overview

<p class="lead">How SC Software approaches security across the SC Engineering Suite, and how to report a problem.</p>

:::note No certification claims
SC Software holds no security certification, and none of the apps has been externally audited. This page describes design principles and, for SC Quality, controls that are built and tested today. It does not claim compliance with any standard.
:::

## Principles

These principles are built into SC Quality today. The delivery insight, release readiness and audit evidence apps are in development and are being designed to the same principles.

- **Runs on Atlassian.** The apps are Atlassian Forge apps. Screens, logic and storage run on Atlassian's platform. SC Software runs no servers that hold your data.
- **Data stays in Atlassian.** App data is kept in Atlassian's Forge storage for your site, and files are kept as Jira attachments. The apps make no calls outside Atlassian.
- **Permissions follow Jira.** People see what Jira lets them see. Reads and writes to Jira and Confluence are made as the signed-in user, and every request is checked on the server.
- **Least data.** The apps store what their features need. SC Quality stores Atlassian account IDs and display names, never email addresses.
- **Honest, tamper-evident records.** Recorded results and decisions are not edited after the fact; corrections are new records. Where records are sealed, a change made outside the app is detected. Sealed records are tamper-evident, not tamper-proof.
- **No tracking.** No analytics, advertising or third-party processors in the apps, and none on this website.

## SC Quality

SC Quality is the first app in the suite. Its controls are described in detail on [SC Quality security and data handling](/sc-quality/security/), including a known limitation that is planned to be closed before listing.

## This website

This site is static documentation hosted on GitHub Pages. It has no sign-in, no forms, no cookies, no analytics and no third-party scripts or fonts. It contains documentation only, and no source code for the apps.

## Reporting a security issue

If you believe you have found a security vulnerability in an SC Engineering Suite app or on this site, please report it privately.

- **How:** use GitHub's private vulnerability reporting for this documentation repository: open the repository on GitHub, choose **Security**, then **Report a vulnerability**. Only SC Software can read the report.
- **Please include:** what you found, the steps to reproduce it, and the impact you think it has. Do not include other people's personal data.
- **Please do not** open public issues or discussions about a vulnerability, access data that is not yours, or disrupt anyone's service.

A dedicated security contact will also be listed with each app's Atlassian Marketplace listing. We will acknowledge reports and keep you informed while we investigate.
