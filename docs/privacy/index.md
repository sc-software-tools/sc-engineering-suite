---
title: Privacy policy
description: "Privacy policy for {{ company }}'s apps for Jira Cloud. What each app stores in your Atlassian site, who can see it, retention, uninstalling, and what {{ company }} receives directly."
---

# Privacy policy for {{ company }}'s apps for Jira Cloud

**Effective:** 14 December 2026

## 1. Who we are

The apps are made by {{ company }} ("we", "us"), a UK sole trader business.

- Legal entity: Martin Wright, trading as {{ company }}
- Contact for privacy questions: **{{ support_email }}**
- Business address: {{ business_address }}
<!-- TODO ICO: add the registration line with the ico_number variable here when the real number is set -->

## 2. What this policy covers

This policy covers {{ company }}'s apps for Atlassian Jira Cloud (and, where an app uses it, Confluence Cloud):

- **{{ quality }}** (test management);
- **{{ flow }}** (delivery insight);
- **{{ releaseready }}** (release readiness);
- **{{ auditpack }}** (audit evidence);

together "the apps". It also covers what you send us when you ask for support, and our websites: scsoftwarehq.com, apps.scsoftwarehq.com, games.scsoftwarehq.com, suite.scsoftwarehq.com and this documentation site, docs.scsoftwarehq.com. It does not cover Jira, Confluence or any other Atlassian product; Atlassian's privacy policy covers those.

## 3. The short version

- The apps are Atlassian Forge apps. Their code runs on Atlassian's platform and their data is kept in the storage Atlassian provides for your site. We run no servers for the apps.
- The apps make no calls to any service outside Atlassian, and contain no tracking, analytics or advertising.
- We, {{ company }}, cannot open your site's app data. People on your site see it according to their Jira permissions.
- The only sub-processor for app data is Atlassian, which hosts it. The full list is on the [sub-processors](../subprocessors/index.md) page.
- We do receive some information directly: what you send us for support, and the licensing and contact details Atlassian shares with app vendors (section 9).

## 4. Our role

For data your organisation puts into or creates with the apps, your organisation is the **controller** and {{ company }} is a **processor** acting on your instructions. Atlassian hosts the apps' storage as part of your Atlassian Cloud site. Our [data processing agreement](../dpa/index.md) covers all four apps and applies automatically when your organisation uses them.

For support messages and the licensing and contact details Atlassian shares with us (section 9), {{ company }} is the **controller**.

## 5. What all the apps have in common

- **Where data is stored.** In Forge SQL, Atlassian's hosted database for Forge apps, with a separate database for each installation. Some apps also create ordinary Jira or Confluence content as the signed-in user (listed per app below); that content belongs to your site and follows its permissions and retention.
- **Who can see it.** People on your site, according to their Jira (and Confluence) permissions, which the apps check on the server for every request. Jira is always read as the signed-in user.
- **Personal data.** At most the Atlassian account ID and display name of people who use an app or appear in the Jira records it reads, and anything people type into the app. The apps never request or store email addresses. Please do not put sensitive personal data in free text.
- **Closed accounts.** Apps that store account IDs use Atlassian's personal data reporting every week. When Atlassian reports an account as closed, the app replaces the stored name with "Former user". Names are refreshed when they change in Atlassian.
- **No outbound calls.** None of the apps declares external network access or remote servers. They talk only to your own Jira and Confluence through Atlassian.
- **Logs.** The apps write short technical logs to Atlassian's developer console. They are designed to contain no names, account IDs, issue keys or content.
- **Data residency.** Forge hosted storage follows your site's data residency setting, in the locations Atlassian supports for Forge. Atlassian may run app code in another location to support some capabilities and reliability. See [Forge data residency](https://developer.atlassian.com/platform/forge/data-residency/).
- **Uninstalling.** When an app is uninstalled, Atlassian soft-deletes its stored data and then deletes it under [Atlassian's data lifecycle for Forge hosted storage](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/). A reinstall can be relinked to the old data if requested within 21 days. {{ company }} keeps no copy. Jira or Confluence content created through an app stays on your site until someone deletes it there.
- **If a subscription ends.** Nothing is deleted because a subscription lapsed ({{ quality }} becomes read-only; see its section).

## 6. App-specific information

### 6.1 {{ quality }}

**Stores in Forge SQL:**

- what your team creates: tests, steps and versions, acceptance criteria, test runs and step results, notes, defect links, failures, concessions and approvals, report revisions and sign-offs, Automation Composer scenarios and jobs, settings, usage counters and an audit log of changes;
- a working copy of Jira information the user can already see: issue keys, summaries, descriptions, types, statuses, hierarchy, sprints, releases and links, refreshed from Jira as the signed-in user;
- account IDs and display names of people who use the app or are assignees on tested issues, and each person's role, worked out from their Jira permissions;
- display preferences such as theme, density and favourites;
- for automated results sent from your CI: test names, outcomes, failure messages and build details (such as branch and commit) that your pipeline sends. The client tools remove likely secrets from failure messages before sending, as a safety net;
- upload tokens, runner tokens and agent keys, stored only as SHA-256 hashes; agent API calls are recorded in the audit log by key, operation and result;
- for migrations from another test tool: the uploaded export file, deleted automatically 30 days after the migration finishes (or sooner on request). Names of people that the other tool recorded in run history are kept as text in migrated run notes; they are not Atlassian accounts, so the weekly closed-account process does not change them.

**Creates on your site, as the signed-in user:** evidence files as attachments on the Jira story (the app keeps only the file name, type, size, a SHA-256 checksum and the attachment reference); bugs and issue links when someone raises a defect; comments; Confluence pages when someone publishes a report. It also writes a small issue property (`scq-quality-summary`, test counts only, no names) on tested issues, which other apps and people who can read the issue can see. For Automation Composer, signed job definitions are stored as issue properties on a work item your team chooses, and your runner reads them with your own Jira credentials on your own machine.

**Data that leaves your site at your request:** exports you download; results your CI sends in; data read by the `scq` command line or AI agents through the app's REST API (an Atlassian feature a site administrator must switch on, with Atlassian sign-in and an agent key); and Composer runners you operate. These run on your own infrastructure under your control. {{ company }} receives none of it.

**Archive (Forge key-value store):** test runs older than a live window (90 days by default) move, with their step results, from Forge SQL to Atlassian's Forge key-value store for the same installation, as verified compressed bundles. They hold the same kinds of data as above and stay on Atlassian's platform.

**Retention:** nothing is removed unless a site administrator sets a window. Administrators can choose windows after which archived step detail, earlier attempts of retried runs and upload logs are removed, each shown before it is saved and recorded in the audit log. Saved reports, sign-offs, decisions, concessions, evidence records, failure records and the audit log are always kept. An optional administrator setting removes evidence files after a chosen number of days (off by default).

**If the subscription ends:** everything stays visible and exportable; new changes and new data are refused until a site administrator subscribes again. Nothing is deleted. Atlassian keeps the app available for 60 days after the end of the billing or evaluation period unless a site administrator removes it.

### 6.2 {{ flow }}

**Stores in Forge SQL:** for the projects, boards and saved filters your team adds: issue keys, summaries (first 255 characters), types, status changes and their times, flag changes, sprint membership, sprint names and goals, links, and settings, saved report copies and usage counters.

**Does not store people.** Assignee changes are reduced to anonymous per-issue markers (person 1, person 2) and no account IDs or names are kept, so the app has no closed-account processing to do. Figures are team-level only. Issues with a Jira issue security level are never stored.

**Creates nothing in Jira** (read-only scopes).

**Retention:** finished work older than 365 days is dropped first, and there is a per-project cap on stored issues; an administrator can remove a project's data at any time from Settings.

### 6.3 {{ releaseready }}

**Stores in Forge SQL:** release checklists and criteria, templates, evidence references (links, Confluence page references with their title), waivers and their reasons, approvals and roles, signed go or no-go decisions with their justification and seal, a governance history and an audit log; account IDs and display names of people who act in the app.

**Reads, as the signed-in user:** releases, issues, links and the `scq-quality-summary` property from Jira, and whether a Confluence page given as evidence exists. **Creates nothing in Jira or Confluence.**

**Signed decisions** are sealed so that later changes are detected. They are kept while the app is installed.

### 6.4 {{ auditpack }}

**Stores in Forge SQL (compressed):** evidence packs: issue keys and titles, a one-line detail per evidence item, history entries (what changed, when, and the account ID of who changed it), links, development information, Jira Service Management approval states, Confluence page existence and version, and the {{ quality }} testing hint; recorded exceptions and their approvers; an activity log; account IDs and display names in a separate people table. Issue descriptions are read only to check that one exists; their text is not stored.

**Seals and personal data.** Each pack is sealed over account IDs only. Names are kept outside the seal, so when an account is closed its name becomes "Former user" while the seal stays valid. The account ID itself stays inside sealed packs, because removing it would break the evidence record.

**Creates nothing in Jira or Confluence** (read-only scopes).

**Retention:** packs are not deleted automatically. Packs older than 24 months are listed as due for archive; archiving (Jira administrators only) downloads the pack, then removes its content and keeps the seal.

## 7. Why we process it

Only to provide the features your users choose to use. We do not sell personal data, use it for advertising, build profiles or use it to train AI models.

## 8. Your rights

You can ask to access, correct or delete personal data. Because your organisation controls the app data and we cannot open it, most requests are best handled by your site administrator, who can see and remove the data in the apps or uninstall them. You can also contact us. You have the right to complain to your data protection regulator; in the UK that is the Information Commissioner's Office ([ico.org.uk](https://ico.org.uk/make-a-complaint/)).

<!-- TODO ICO: when the real registration number is set in mkdocs.yml, put back the ICO line here (see git commit ad1ec63) -->

## 9. Information {{ company }} receives directly

- **Support.** When you email us, we receive your name, email address, company and what you send. We use it only to answer you. We delete attachments when the request is closed and keep the email thread for 24 months for follow-up and records. Email is handled by Resend, which receives, stores and sends it on our behalf. To tell us that a message has arrived, the sender's name and address and the subject line also pass through Cloudflare to our Microsoft Outlook account. These companies may process this information outside the UK.
- **From Atlassian.** For apps sold through the Atlassian Marketplace, Atlassian shares licensing details with us, which can include the customer's organisation and the names and email addresses of its technical and billing contacts. We use them only to manage licences, provide support and meet legal and tax duties.
- We do not run marketing email lists.

## 10. Our websites

This section covers scsoftwarehq.com, apps.scsoftwarehq.com, games.scsoftwarehq.com, suite.scsoftwarehq.com and docs.scsoftwarehq.com. An overview of all of {{ company }}'s websites and products is at [scsoftwarehq.com/privacy](https://scsoftwarehq.com/privacy/).

- **Visitor statistics.** We count visits with Cloudflare Web Analytics so we know which pages are read (apps.scsoftwarehq.com also uses GoatCounter, which works the same way). It sets no cookies, does not use your device's local storage, does not fingerprint your browser and does not follow you across sites. For each page view it records the page address, the referring page, the browser and operating system type, the country worked out from your connection, and page loading times. Cloudflare does not keep your IP address for this. We see only totals, never individual visitors. You can block it with any content blocker and the sites work the same.
- **Videos.** Trailers and demos on our sites play in YouTube's privacy-enhanced player (youtube-nocookie.com), which loads only when you press play. Google then processes the viewing under its own privacy policy.
- **Hosting.** Our hosting provider, GitHub, Inc., serves the sites and, like any web host, records technical connection details such as IP addresses to deliver and protect them. Our domain's address records are run by Cloudflare, Inc.
- **No cookies, no advertising.** None of our websites sets cookies, shows advertising or loads tracking from advertising networks, so there is no cookie banner.
- **Links out.** Links to Google Play, the Microsoft Store, the Snap Store, Gumroad, Atlassian, YouTube and other services take you to sites with their own privacy policies.
- **Why.** We count visits to understand which pages are useful and to keep the sites working well. This is our legitimate interest, and because no individual is identified there is nothing to opt out of.

## 11. Security

See the [security overview](../security/index.md). We hold no security certification, and we say so rather than imply otherwise.

## 12. Changes

We will update this policy when the apps change how they handle data, and change the date at the top. For changes to sub-processors we will give notice as set out in the [data processing agreement](../dpa/index.md#4-sub-processors) and on the [sub-processors](../subprocessors/index.md) page.

## 13. Contact

**{{ support_email }}**
