---
title: Release decisions
description: "Turn any {{ quality }} report into a Go, Go with conditions or No go recommendation against a versioned release policy, record a sealed decision, and export it."
---

# Release decisions

**Release decision** turns a report into a recommendation against your release policy: **Go**, **Go with conditions** or **No go**, with every rule, its result and a link to the evidence behind it. Anything that cannot be judged counts against the release, never for it.

<figure markdown>
![A release decision for release 2.4: the recommendation No go, the rules that are not met (open failures on staging, critical items not complete, acceptance criteria coverage below 80%, a stale required result, a work item with no tests, a pending concession) and a table of policy rules with evidence links. Synthetic demo data.](../../assets/img/sc-quality/release-decision.png)
<figcaption>A release recommendation with each policy rule and its evidence. Synthetic data.</figcaption>
</figure>

## The release policy

An administrator sets the policy. It can require, for example:

- the environment results must come from, and no open failures there;
- critical items complete;
- a minimum acceptance criteria coverage;
- no stale required results, and limits on tests not run and open defects;
- whether approved concessions are conditions or blockers;
- whether a signed report revision is required.

Saving a policy creates a new policy version; {{ quality }} never edits earlier versions. The built-in template can be viewed, but a decision can only be signed against a saved policy version.

## Recording a decision

An approver chooses **Sign decision**. The record stores the recommendation, the report as it was at that moment, and a seal. {{ quality }} never edits the record, and any change made outside it shows as a failed seal check.

An approver can decide differently from the recommendation, with a written justification of at least 30 characters. Both the recommendation and the decision stay on record.

The recommendation is calculated from recorded evidence. A person makes the release decision; it is not a claim of safety or regulatory compliance.

## Records for audit

Each signed decision has:

- a **printable record**: a standalone page to print, save as PDF or attach to a change ticket;
- a **JSON** download for audit tools.

Both show the decision exactly as signed and say whether its seal still checks out.

For release checklists that go beyond testing (approvals, operational readiness, change records), see the [release readiness app](../../release-readiness/index.md). It can read {{ quality }}'s testing summary when both are installed; it works without {{ quality }}.
