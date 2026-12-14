---
title: Security overview
description: "Security principles across the {{ suite }}, what {{ company }} does and does not claim, and how to report a security issue."
---

# Security overview

How {{ company }} approaches security across its apps for Jira Cloud, and how to report a problem.

!!! note "No certification claims"
    {{ company }} holds no security certification, and the apps have not had an external audit or penetration test. This page describes design principles and controls that are built and tested. It does not claim compliance with any standard. The apps run on Atlassian Forge; Atlassian is responsible for the security of the platform itself.

## Principles

- **Runs on Atlassian.** The apps are Atlassian Forge apps. Screens, logic and storage run on Atlassian's platform. {{ company }} runs no servers that hold your data.
- **Data stays in Atlassian.** App data is kept in Forge SQL, Atlassian's hosted database, with a separate database for each installation. None of the apps declares external network access or remote servers, so they cannot send data anywhere outside Atlassian.
- **Permissions follow Jira.** People see what Jira lets them see. Jira and Confluence are read as the signed-in user, and every request is checked on the server, not only hidden on the screen.
- **Encrypted.** App data sits in Atlassian's Forge hosted storage, which Atlassian encrypts at rest. All traffic uses HTTPS.
- **Least privilege.** Each app asks only for the Atlassian permissions (scopes) its features need. None asks for or stores API tokens or passwords.
- **Least data.** The apps store what their features need. They never request or store email addresses. {{ flow }} stores no people data at all.
- **Tamper-evident records.** Recorded results and decisions are not edited after the fact; corrections are new records. Where records are sealed ({{ quality }} report revisions and release decisions, release readiness decisions and audit evidence packs), a SHA-256 seal shows when a record was changed outside the app. Sealed records are tamper-evident, not tamper-proof.
- **No tracking.** No analytics, advertising or third-party processors in the apps, and none on this website.

## Per app

| App | Details |
| --- | --- |
| {{ quality }} | [Security and data handling](../sc-quality/security.md) |
| Delivery insight | [Administrator guide: data and permissions](../delivery-insight/admin-guide.md#data-and-permissions) |
| Release readiness | [Administrator guide: data and permissions](../release-readiness/admin-guide.md#data-and-permissions) |
| Audit evidence | [Administrator guide: data and permissions](../audit-evidence/admin-guide.md#data-and-permissions) |

## This website

This site has no sign-in, no forms and no cookies, and it is served only over HTTPS. Search runs in your browser from an index on this site. The only script from outside is Cloudflare Web Analytics, which counts page views without cookies or personal data (see the [privacy policy](../privacy/index.md#10-our-websites)). The site holds documentation only, and no source code for the apps.

## Reporting a security issue

If you think you have found a vulnerability in an {{ company }} app for Jira Cloud or on this documentation site, please report it privately:

- by email to **{{ support_email }}**, or
- through GitHub's private vulnerability reporting on this documentation repository: open the repository on GitHub, choose **Security**, then **Report a vulnerability**. Only {{ company }} can read the report.

Please include what you found, the steps to reproduce it and the impact you think it has. Do not include other people's personal data, do not access data that is not yours, and do not disrupt anyone's service. Please do not post details publicly until we have fixed the issue.

**What we do.** We acknowledge reports {{ security_acknowledge }}, confirm whether the issue is real, and keep you informed until it is fixed.

We do not run a paid bug bounty. We are happy to credit reporters who ask to be named.

## How we fix vulnerabilities

Code changes and their dependencies are scanned for known vulnerabilities on every change and every week, and Atlassian scans the apps as part of the Marketplace. We fix confirmed vulnerabilities within the times in Atlassian's [Marketplace security bug fix policy](https://developer.atlassian.com/platform/marketplace/security-bugfix-policy/), and aim to be faster:

| Severity | Fixed within |
|---|---|
| Critical | 10 days |
| High | 4 weeks |
| Medium | 12 weeks |
| Low | 25 weeks |

Severity follows the Common Vulnerability Scoring System (CVSS). Fixes reach every site through Atlassian's automatic app updates; where a fix needs an administrator to approve new permissions, we say so in the release notes.

## Incident response

If we learn of a security incident that could affect an app or customer data, we:

1. **Contain it.** Stop the cause, for example by shipping a fix or switching a feature off, as quickly as we can.
2. **Assess it.** Work out what happened, which sites and data were affected, and how serious it is.
3. **Tell the people who need to know.** We report it to Atlassian through its Marketplace support, as Atlassian requires of app vendors. If customer personal data was affected, we tell each affected customer without undue delay, and aim to do so {{ breach_notice }}, with what we know and what we have done. Customers, as controllers, decide whether to tell a regulator or the people affected, and we help them.
4. **Fix and follow up.** Ship the fix, confirm it works, update customers until the incident is closed, and record what we changed so it does not happen again.

Where an incident is in Atlassian's platform rather than in our apps, Atlassian leads the response and we pass on what we learn.

If {{ company }} is away for more than two working days, the support pages and the automatic email reply say how security reports are covered.

## Documents for security reviewers

- [Privacy policy](../privacy/index.md)
- [Data processing agreement](../dpa/index.md)
- [Sub-processors](../subprocessors/index.md)
- [{{ quality }} support policy](../sc-quality/sla.md)
- [{{ quality }} security and data handling](../sc-quality/security.md)

We complete vendor security questionnaires on request: email **{{ support_email }}**.

<!-- TODO ICO: when the real registration number is set in mkdocs.yml, put back the ICO line here (see git commit ad1ec63) -->
