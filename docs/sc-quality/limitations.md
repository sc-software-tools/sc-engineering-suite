---
title: "{{ quality }} known limitations"
description: "What {{ quality }} does not do today, the limits of size and volume, and what to use instead."
---

# Known limitations

What to know before you choose {{ quality }}. Each item is how the app works today, not a fault we are hiding.

## Size and volume

| Area | Limit |
| --- | --- |
| Automated results | 200,000 a month for each installation, 20,000 during an evaluation. More are refused and wait in your CI spool; see [usage limits](admin-guide/usage-and-licence.md#usage-limits) |
| Very large libraries | Atlassian gives each installation 1 GiB of database storage. Most teams stay far below it for over ten years. A library of 40,000 tests growing by thousands a month is estimated to reach the 95% level in about two years; new bulk uploads are then refused and nothing is deleted. See [data retention and capacity](admin-guide/data-retention.md) |
| Run plans | A plan holds at most 2,000 tests |
| Evidence files | Types and sizes are limited; files are Jira attachments and count towards your Jira storage |
| One report scope | Up to 50,000 issues; larger scopes say they are cut short |

## Jira

- Jira Cloud only. There is no Data Center or Server version.
- Jira can take a minute or more to reflect a permission or security level change. Access in {{ quality }} changes as soon as Jira does.
- Text that describes a restricted story without naming it cannot be detected and hidden.

## Automation

- Agent keys, the read commands of `scq` and the MCP server are not in the first release. Uploading results from CI is.
- Composer scenarios run on runners on your own machines. {{ company }} does not run browsers for you.

## Migration

- Migrations from Zephyr and Xray keep attachments as references. Files are not copied.
- People arrive as Jira account IDs. A person who has left your site shows as a former user.
- Zephyr Essential migrates through CSV. See [sources and formats](migration/sources.md).

## Records

- Saved reports and decisions are tamper-evident, not tamper-proof: a change made outside the app is detected, not prevented.
- Storage use is an estimate. Atlassian does not publish an installation's exact use.
