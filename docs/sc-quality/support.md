---
title: "{{ quality }} support"
description: "How to get help with {{ quality }}, what to include, and how to report a security issue privately."
---

# Support

Email **{{ support_email }}** with `[{{ quality }}]` at the start of the subject. Support hours are {{ support_hours }}. First response targets by severity are in the [support policy](sla.md).

## Before you write

These pages answer most questions:

- [Troubleshooting](troubleshooting.md)
- [User guide](user-guide/index.md) and [administrator guide](admin-guide/index.md)
- [Connecting automated tests](automation/index.md) and [uploads, spool and retries](automation/uploads.md)
- [Security and data handling](security.md) and the draft [privacy policy](../privacy/index.md)

## What to include

- What you were doing, what you expected and what happened.
- The page in {{ quality }} and the exact message shown, if any.
- For CI uploads: the HTTP status the client reported and the client's output, with tokens removed.

Please never send upload tokens, agent keys, passwords or other secrets, and do not share content from your site that you are not allowed to share. {{ company }} has no access to your site, so we cannot look up your data.

## Reporting a security issue

Please report suspected vulnerabilities privately and do not post details publicly. See [reporting a security issue](../security/index.md#reporting-a-security-issue).
