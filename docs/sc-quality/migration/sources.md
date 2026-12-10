---
title: Migration sources and formats
description: "The Xray, Zephyr Scale, Zephyr Essential and TestRail export formats and APIs that {{ quality }} migration reads, the credentials each needs, and verification status."
---

# Sources and formats

## Supported sources

| Source | `scq migrate pull` source | Credentials (environment variables) | Export file alternative |
| --- | --- | --- | --- |
| Xray Cloud | `xray-cloud` (`--url https://xray.cloud.getxray.app`) | `XRAY_CLIENT_ID`, `XRAY_CLIENT_SECRET` | Xray JSON results of a test execution |
| Xray Server or Data Center | `xray-server` (`--url https://jira.example.com`) | `JIRA_PAT` | Xray JSON results |
| Zephyr Scale Cloud | `zephyr-scale-cloud` (`--url https://api.zephyrscale.smartbear.com/v2`) | `ZEPHYR_SCALE_TOKEN` | None |
| Zephyr Scale Server or Data Center | `zephyr-scale-server` | `JIRA_PAT` | XML export of test cases |
| Zephyr Essential Cloud | Not available (the API needs request signing that is not implemented) | | Executions CSV export |
| Zephyr Squad Server or Data Center | `zephyr-essential-server` | `JIRA_PAT` | Executions CSV export |
| TestRail Cloud or Server | `testrail` | `TESTRAIL_USER`, `TESTRAIL_API_KEY` | XML or CSV export of cases |

## Format identifiers

The format is detected automatically; use `--format <id>` to choose one.

| Id | What it is |
| --- | --- |
| `xray-json` | Xray JSON execution results |
| `xray-cloud-graphql` | A dump of Xray Cloud's GraphQL API |
| `xray-server-rest` | A dump of Xray Server's REST API |
| `zephyr-scale-cloud-api` | A dump of Zephyr Scale Cloud's REST API v2 |
| `zephyr-scale-server-api` | A dump of Zephyr Scale Server's REST API |
| `zephyr-scale-xml` | Zephyr Scale Server XML export of test cases |
| `zephyr-essential-cloud-api` | A dump of Zephyr Essential Cloud's API, made separately |
| `zephyr-essential-server-api` | A dump of Zephyr Squad Server's ZAPI |
| `zephyr-essential-csv` | Executions CSV export, with steps on separate rows |
| `testrail-xml` | TestRail XML export of test cases |
| `testrail-csv` | TestRail CSV export of test cases |
| `testrail-api` | A dump of TestRail's API v2 |

## Known gaps

- Zephyr Scale Cloud's API does not return Jira fix version names, so they are left empty.
- TestRail administrators can rename the separated steps field; only the default field is read.
- Column names in CSV exports vary by product version; common variants are accepted.

## Verification status

Every format is tested against a synthetic file written from the tool's public documentation, end to end through {{ quality }} (upload, plan, run and reconcile), and `scq migrate pull` is tested against simulated APIs that answer in the documented shapes. **No format has yet been checked against a live instance of the source tool.** The in-app migration page shows the same status next to each format.

On 8 December 2026 these commands were also run against a local {{ quality }} build: `convert` and a dry run of a TestRail XML export, a full run, report and reversal of an Xray JSON export, and a dry run of a Zephyr Scale XML export.
