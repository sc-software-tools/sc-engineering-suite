---
title: Getting help
description: "How to get help with {{ company }}'s apps for Jira Cloud, what to include, support hours and first response targets, and how to report a security issue."
---

# Getting help

Support for all four apps works the same way, so one person can answer every request properly.

## Before you write

Most questions are answered in the documentation. Search from the box at the top of the page, or start here:

- {{ quality }}: [troubleshooting](../sc-quality/troubleshooting.md), [user guide](../sc-quality/user-guide/index.md), [administrator guide](../sc-quality/admin-guide/index.md).
- [{{ flow }}](../delivery-insight/admin-guide.md#troubleshooting), [{{ releaseready }}](../release-readiness/admin-guide.md#troubleshooting) and [{{ auditpack }}](../audit-evidence/admin-guide.md#troubleshooting) troubleshooting.

## Contact support

Email **{{ support_email }}** and start the subject with the app name in square brackets, for example `[{{ quality }}]`. Email is the only support channel.

**Hours:** {{ support_hours_detail }}.

**First response targets**, in working hours from when we receive your email:

--8<-- "support-targets.md"

These are targets, not guaranteed resolution times. Our first reply tells you the severity we have given your request; you can ask us to change it. The full terms are in the [support policy](../sc-quality/sla.md).

## What to include

- The app, what you were doing, what you expected and what happened.
- The screen and the exact message shown, if any. A screenshot helps.
- For {{ quality }} CI uploads: the HTTP status the client reported and the client's output, with tokens removed.

Please never send upload tokens, agent keys, passwords or other secrets, and do not send content from your site that you are not allowed to share. {{ company }} has no access to your Jira site or the apps' stored data, so we cannot look anything up for you. If you send a secret by mistake, revoke it, and we will delete the message.

## What support covers

- **Covered:** installing, configuring and using the apps; behaviour that does not match this documentation; security and privacy questions.
- **Not covered:** problems in Jira, Confluence or other Atlassian products (Atlassian Support handles those), custom development, and your own CI pipelines and test frameworks.

## Report a security issue

Please report suspected vulnerabilities privately. See [reporting a security issue](../security/index.md#reporting-a-security-issue).

## Absence

{{ company }} is a one-person business. If we are away for more than two working days, this page and the automatic email reply say when we are back and how security reports are covered.
