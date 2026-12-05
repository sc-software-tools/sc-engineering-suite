---
title: SC Quality data processing agreement
description: Draft data processing agreement for SC Quality for Jira Cloud: roles, the data processed, Atlassian as the hosting sub-processor, security, breaches, deletion and transfers.
section: sc-quality
status: Draft
ogimage: assets/img/sc-quality/icon-512.png
updated: 5 December 2026
---
# Data processing agreement

:::draft Draft, effective on Marketplace listing
This is a draft. It takes effect when SC Quality is listed on the Atlassian Marketplace and forms part of the terms under which your organisation uses the app. It may change before then. The date of the final version will be shown at the top of this page.
:::

## 1. Parties and roles

This agreement is between the organisation that installs SC Quality on its Atlassian Cloud site ("you", the **controller**) and SC Software, the maker of SC Quality ("we", the **processor**). It applies to personal data that we process on your behalf when your site uses the app, and it is intended to meet Article 28 of the UK GDPR and the EU GDPR.

## 2. What is processed and why

| Item | Detail |
|---|---|
| Purpose | Providing the SC Quality features your users choose to use: test management, test runs and evidence, reports and release decisions in Jira, and publishing reports to Confluence |
| Data subjects | People who use Jira on your site, and anyone your users name in test content |
| Personal data | Atlassian account IDs, display names and app roles; personal data your users choose to type into tests, results or comments. Email addresses are never collected |
| Special category data | None is required. Please do not enter it |
| Duration | For as long as the app is installed on your site, then as described in section 7 |

The app's data model, storage and retention are described in [Security and data handling](/sc-quality/security/) and the [privacy policy](/sc-quality/privacy/).

## 3. Our commitments

We will:

- process personal data only on your documented instructions, which are your use of the app and its settings, unless the law requires otherwise, in which case we will tell you first where the law allows;
- make sure anyone authorised to process the data is bound by confidentiality;
- keep the technical and organisational measures in section 5 in place;
- help you, as far as the app allows, to respond to requests from data subjects and to meet your security, breach notification and impact assessment duties;
- make available the information you reasonably need to show that these commitments are met, and answer reasonable written questions about them.

## 4. Sub-processors

| Sub-processor | What it does | Where |
|---|---|---|
| Atlassian | Hosts the app's code and storage on its Forge platform, inside your Atlassian Cloud environment | As set by Atlassian for your site, including its data residency options |

The app sends no data to any other service. We will tell you before adding a sub-processor, by updating this page and the changelog at least 30 days in advance, and you may object or uninstall the app.

## 5. Security measures

- The app runs only on Atlassian Forge. We operate no servers that hold your data and have no standing access to your site.
- Access follows Jira permissions and is checked on the server for every request.
- Evidence files stay as Jira attachments under your site's permissions.
- Recorded results and decisions are tamper-evident, and changes are kept in an audit trail.
- Logs contain no names, account IDs, issue keys or content.
- Usage limits and rate limits protect the service from overload.

More detail is in [Security and data handling](/sc-quality/security/).

## 6. Personal data breaches

If we become aware of a personal data breach affecting your data, we will tell you without undue delay, and we aim to do so within 72 hours. We will give you the information we have about what happened, the data affected and the steps taken, and update you as we learn more.

## 7. Deletion and return

- While the app is installed, your administrators control retention in the app and can export reports.
- Closed Atlassian accounts are anonymised to "Former user" through Atlassian's personal data reporting.
- When the app is uninstalled, its Forge storage for your site is removed under Atlassian's Forge data deletion rules. Evidence attachments and bugs created from the app are ordinary Jira content and stay in Jira until you delete them there.

## 8. International transfers

Your data is stored by Atlassian as part of your Atlassian Cloud site, in the locations Atlassian applies to your site, under Atlassian's own transfer safeguards. We do not move your data anywhere else.

## 9. General

If this agreement conflicts with other terms between us about personal data, this agreement applies. It is governed by the law of England and Wales.

## Contact

Questions about this agreement: email [sc-developer@outlook.com](mailto:sc-developer@outlook.com?subject=%5BSC%20Quality%5D%20DPA) with "[SC Quality]" in the subject. Our postal address is available on request.
