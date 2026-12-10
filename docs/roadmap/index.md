---
title: Roadmap
description: "Where each {{ suite }} app stands today, and what happens before each is listed on the Atlassian Marketplace. No dates are published."
---

# Roadmap

All four apps are built and tested, and none is on the Atlassian Marketplace yet. This page gives the picture at a high level. We do not publish dates.

| App | What it is for | Status |
| --- | --- | --- |
| [{{ quality }}](../sc-quality/index.md) | Test management and quality engineering | Built and tested inside Jira on a development site. Preparing for the Marketplace |
| [{{ flow }}](../delivery-insight/index.md) | Engineering delivery intelligence | Built and tested inside Jira on a development site. Preparing for the Marketplace |
| [{{ releaseready }}](../release-readiness/index.md) | Production release readiness | Built and tested inside Jira on a development site. Preparing for the Marketplace |
| [{{ auditpack }}](../audit-evidence/index.md) | Engineering evidence and audit preparation | Built and tested inside Jira on a development site. Preparing for the Marketplace |

## Before {{ quality }} is listed

- Publishing the client tools (the `scq` command line, the Playwright reporter and the other integrations) to public package registries.
- Turning on Atlassian licensing for the production app. The read-only behaviour for a lapsed subscription is built and tested.
- Room for very high CI volumes: the archive keeps small and medium sites well inside the storage limit; the heaviest CI users still reach it in months.
- A dedicated support and security email address, and the final privacy policy and data processing agreement.
- The Marketplace listing itself.

## Before the other three apps are listed

- Turning on Atlassian licensing for the production apps, as for {{ quality }}; the read-only behaviour is built.
- Marketplace listings and screenshots taken inside Jira.

## How we will announce availability

When an app is listed on the Atlassian Marketplace, its page on this site will link to the listing and its status will change. Until then every app on this site is described as not yet available.
