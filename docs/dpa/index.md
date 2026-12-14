---
title: Data processing agreement
description: "Data processing agreement for {{ company }}'s apps for Jira Cloud: roles, the data each app processes, sub-processors, security, breaches, audits, deletion and transfers. Meets Article 28 of the UK GDPR and the EU GDPR."
---

# Data processing agreement

**Effective:** 14 December 2026. This agreement forms part of the terms under which your organisation uses {{ company }}'s apps for Jira Cloud. It applies automatically: there is nothing to sign. If your organisation needs a signed copy, email **{{ support_email }}** and we will send one with the same wording.

## 1. Parties and roles

This agreement is between the organisation that installs one or more of the apps below on its Atlassian Cloud site ("you", the **controller**) and Martin Wright, trading as {{ company }} ("we", the **processor**). It covers personal data that we process on your behalf when your site uses the apps, and it is intended to meet Article 28 of the UK GDPR and the EU GDPR.

It covers:

- **{{ quality }}** (test management);
- **{{ flow }}** (delivery insight);
- **{{ releaseready }}** (release readiness);
- **{{ auditpack }}** (audit evidence);

together "the apps".

<!-- TODO ICO: when the real registration number is set in mkdocs.yml, put back the ICO line here (see git commit ad1ec63) -->

## 2. What is processed and why

| Item | Detail |
|---|---|
| Subject matter and purpose | Providing the app features your users choose to use, as described in the documentation for each app |
| Nature of the processing | Storing, organising, displaying and reporting on information in your Atlassian Cloud site, inside Atlassian's Forge platform |
| Data subjects | People who use Jira or Confluence on your site, and anyone your users name in the content they add to an app |
| Special category data | None is required. Please do not enter it |
| Duration | For as long as an app is installed on your site, then as described in section 8 |

Personal data each app processes:

| App | Personal data |
|---|---|
| {{ quality }} | Atlassian account IDs, display names and app roles; anything your users type into tests, results, comments or notes; test results your CI sends in; names recorded by another test tool in migrated run history |
| {{ flow }} | None about people. Assignee changes are reduced to anonymous per-issue markers, and no account IDs or names are stored. Issue text may name people if your users wrote their names into it |
| {{ releaseready }} | Atlassian account IDs and display names of people who act in the app; anything they type into criteria, waivers and decision notes |
| {{ auditpack }} | Atlassian account IDs and display names of people in the evidence history; anything they type into exceptions |

None of the apps collects email addresses. The data model, storage and retention of each app are set out in the [privacy policy](../privacy/index.md#6-app-specific-information).

## 3. Our commitments

We will:

- process personal data only on your documented instructions, which are your use of the apps and their settings, unless the law requires otherwise, in which case we will tell you first where the law allows;
- tell you if we believe an instruction breaks data protection law;
- make sure anyone authorised to process the data is bound by confidentiality. Today that is one person, the owner of {{ company }};
- keep the security measures in section 5 in place;
- help you, as far as the apps allow, to respond to requests from people exercising their data protection rights;
- help you meet your duties on security, breach notification, data protection impact assessments and prior consultation with a regulator, taking into account what the apps do and the information we have;
- make available the information you reasonably need to show that these commitments are met, and allow and contribute to audits as set out in section 7.

## 4. Sub-processors

You give us general permission to use sub-processors on these terms. Today there is one:

| Sub-processor | What it does | Where |
|---|---|---|
| Atlassian | Hosts the apps' code and storage on its Forge platform, inside your Atlassian Cloud environment | As set by Atlassian for your site, including its data residency options |

The apps send no data to any other service. Atlassian processes app data under its Forge terms and data processing addendum, which protect your data at least as well as this agreement.

Before we add or replace a sub-processor, we will update the [sub-processors](../subprocessors/index.md) page and the release notes at least 30 days in advance. You may object by email within that time. If we cannot address your objection, you may stop using and uninstall the affected app. We remain responsible to you for how our sub-processors handle your data.

## 5. Security measures

- The apps run only on Atlassian Forge. We operate no servers that hold your data and have no standing access to your site.
- Data is stored in Atlassian's Forge hosted storage, with a separate database for each installation. Atlassian encrypts it at rest, and all traffic uses HTTPS.
- Access follows Jira and Confluence permissions and is checked on the server for every request. The apps read your site as the signed-in user.
- Each app asks only for the Atlassian permissions (scopes) its features need, and none collects API tokens or passwords.
- Recorded results and decisions are tamper-evident, and changes are kept in an audit trail.
- Logs contain no names, account IDs, issue keys or content.
- Usage limits and rate limits protect the service from overload.
- Code changes and their dependencies are scanned for known vulnerabilities, and we fix vulnerabilities within the times in our [security overview](../security/index.md#how-we-fix-vulnerabilities).

More detail is in the [security overview](../security/index.md).

## 6. Personal data breaches

If we become aware of a personal data breach affecting your data, we will tell you without undue delay, and we aim to do so {{ breach_notice }}. We will give you the information we have about what happened, the data and people affected, the likely consequences and the steps taken, and update you as we learn more. As the controller, you decide whether to notify a regulator or the people affected; we will help you do so. Our [incident response](../security/index.md#incident-response) process is described in the security overview.

## 7. Information and audits

We will answer reasonable written questions about how we meet this agreement, including security questionnaires, within 10 working days. If those answers are not enough to show that we comply, you or an independent auditor you appoint may audit our compliance, once a year or after a personal data breach, on 30 days' written notice, under a duty of confidentiality, and at your own cost. Because {{ company }} has no access to your app data and runs no servers for the apps, an audit covers our processes and records, not Atlassian's platform. Atlassian's own reports cover the platform.

## 8. Deletion and return

- While an app is installed, your administrators control its retention and can export reports and data from it.
- Closed Atlassian accounts are anonymised to "Former user" through Atlassian's personal data reporting, in the apps that store names.
- When an app is uninstalled, its Forge storage for your site is deleted under [Atlassian's data lifecycle for Forge hosted storage](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/). {{ company }} keeps no copy. Jira or Confluence content created through an app, such as evidence attachments, bugs and published pages, is ordinary content on your site and stays there until you delete it.
- To keep a copy before uninstalling, export it from the app first.

## 9. International transfers

Your data is stored by Atlassian as part of your Atlassian Cloud site, in the locations Atlassian applies to your site, under Atlassian's own transfer safeguards. We do not move your data anywhere else.

## 10. General

If this agreement conflicts with other terms between us about personal data, this agreement applies. Each party's liability under this agreement is subject to the limits in the terms under which your organisation uses the apps. We may update this agreement to reflect changes in the law or in the apps; we will change the date at the top, and a change that reduces your protection takes effect only after 30 days' notice on this page. This agreement is governed by the law of England and Wales.

## Contact

Questions about this agreement: email **{{ support_email }}**. Our business address is {{ business_address }}.
