---
title: "{{ releaseready }} user guide"
description: "Using {{ releaseready }}. Releases, checklists, automatic checks, evidence, waivers, approvals, signed go or no-go decisions and governance."
---

# User guide

## Releases

**Releases** lists the project's Jira releases with their readiness, required criteria satisfied, blockers, the last decision and the template. Show unreleased, released or all releases, and search by name.

<figure markdown>
![The Releases page for a synthetic Storefront project, with releases 3.2 and 3.1 Not ready, their required criteria, blockers, last decision and template, and release 3.3 with no checklist yet. Synthetic demo data.](../assets/img/release-readiness/home.png)
<figcaption>Releases and their readiness. Synthetic data.</figcaption>
</figure>

Jira information is read when a release is opened and kept for 10 minutes. **Refresh from Jira** reads it again.

## The release page

The top of the page answers "Ready to deploy to production?" with the verdict, the number of required criteria satisfied, blockers, waivers and decisions. **Why it is not ready** lists every blocker.

The tabs:

| Tab | What it shows |
| --- | --- |
| Checklist | Every criterion, grouped, with its owner role, whether it is required, its status, automatic check results, evidence and approvals |
| Jira signals | What the app read from Jira: issues and their status, blocking links, testing summaries and deployments |
| Go/no-go | Record a decision, and the decisions so far |
| Activity | Everything that happened to this checklist |

## Automatic checks

| Check | Passes when |
| --- | --- |
| All issues in the release are done | Every issue with this fix version is in a done status category |
| Testing complete | {{ quality }}'s testing summary on the release's issues shows no failures or blocked tests over the limits, and enough issues are covered. Otherwise a quality approval is needed |
| Cross-team dependencies resolved | No issue in another project that blocks this release's issues is still open |
| Deployments | Deployments recorded in Jira's development information, where your tools send them. When nothing can be read, the app reports nothing rather than guess |

The testing summary is a hint: any app or person who can edit an issue can write it, so the app shows its source and time, and a quality approval still applies.

## Evidence

**Add evidence** to a criterion: a link, a Jira issue, or a Confluence page. Confluence pages on the same site are checked as you, and show **Verified** with the page title when they exist. A Jira issue given as a change record must be done.

## Waivers and approvals

- **Waive** a criterion that cannot be met, with a reason and, optionally, an expiry date. Waivers are listed in the governance report.
- Criteria that need **approval** can be approved only by a holder of the criterion's role, or a project administrator. Where a template asks for a **second person**, someone other than the person who marked the criterion met must approve it.

## Recording a decision

On **Go/no-go**, choose **Go**, **Go with exceptions** or **No go**, write a justification, and **Sign decision**.

<figure markdown>
![The Go/no-go tab of release 3.2, listing seven blockers and the decision form, where Go is unavailable because the release is not ready. Synthetic demo data.](../assets/img/release-readiness/gonogo.png)
<figcaption>Go is unavailable while the release is not ready. Synthetic data.</figcaption>
</figure>

- **Go** is unavailable while the release is not ready.
- Signing always reads Jira again first, so a decision never rests on stale information.
- Each decision is sealed with SHA-256 over its content and chained to the previous decision for the release. The page shows **Seal verified** or a failed check.
- **HTML record** downloads a printable record that shows whether the seal still checks out.

## Governance

**Governance** summarises releases in a period: how many were ready, ready with waivers or not ready; go, go with exceptions and no go decisions; seal problems; active waivers; and the median days to decision. Seals are checked each time the page loads. Download it as a **printable report** or **CSV**.

<figure markdown>
![The Governance page for the last 12 months with counts of releases, readiness and decisions, seal problems, active waivers, median days to decision, and a table of releases. Synthetic demo data.](../assets/img/release-readiness/governance.png)
<figcaption>Release governance. Synthetic data.</figcaption>
</figure>

## Appearance

The palette button at the foot of the menu changes how the app looks for you, and nobody else: ready-made presets, a theme that matches your Jira (or light, dark or OLED dark), an accent colour, spacing, motion, and themes you make yourself. Every colour is checked for contrast before you can use it. Colours that carry meaning, such as passed and failed, never change.

Your choice is remembered in your browser. **Back to the standard look** undoes it.
