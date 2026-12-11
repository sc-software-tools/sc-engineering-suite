---
title: "{{ auditpack }} user guide"
description: "Using {{ auditpack }}. Generating packs, missing evidence, evidence and provenance, exceptions, exports, history and the integrity check."
---

# User guide

## Evidence packs

**Evidence packs** lists sealed packs for projects you can see, with the template, scope, how much required evidence was found, the result, the number of gaps and who generated it.

<figure markdown>
![The Evidence packs list with two packs, their scope, template, required evidence found, result, gaps and who generated them, and a storage note. Synthetic demo data.](../assets/img/audit-evidence/home.png)
<figcaption>Evidence packs. Synthetic data.</figcaption>
</figure>

## Generating a pack

**New pack** reads evidence from Jira with your permissions now, then seals it.

<figure markdown>
![The New evidence pack form: template, projects, release (fix version) and optional title, with Generate and seal. Synthetic demo data.](../assets/img/audit-evidence/new.png)
<figcaption>Generating a pack. Synthetic data.</figcaption>
</figure>

| Template | Covers |
| --- | --- |
| Release evidence pack | Everything in one Jira release (fix version) across one or more projects: requirements to deployment |
| Change record pack | One change and what it touched |
| Project evidence overview | A project as a whole |
| Audit period pack | Everything in the chosen projects in a date range |

A pack records which projects were requested and which you could see.

## Reading a pack

The top shows the share of required evidence found, the result, the number of gaps, the issues covered and the integrity state (**Seal verified** when the stored pack matches its seal). The tabs:

| Tab | What it shows |
| --- | --- |
| Missing evidence | Every gap: issue, section, status (missing or concern) and why. **Record exception** beside each |
| Issues and sections | Each issue against each section of the template |
| Evidence | Every item found, with its source and how far it can be trusted |
| Exceptions | Exceptions recorded for this pack's issues |
| Provenance and limits | Who generated the pack, when, with what visibility, and what the app could not check |

Examples of what is checked: a Confluence page linked from an issue is found and current (supports) or trashed or not found (a concern: "not found, or you cannot see it"); a Jira Service Management approval is approved (supports), self-approved or declined (a concern) or pending (context). {{ quality }}'s testing summary is shown as a hint, not as trusted evidence.

## Exceptions

When evidence cannot exist (for example, a change that needed no design document), **Record exception** with a reason and an approver. Exceptions are listed on **Exceptions** and affect the next pack generated for those issues.

## Exports

- **Export JSON:** the full pack with its seal. You can recompute the seal outside the app: SHA-256 over the canonical JSON (keys sorted, no whitespace).
- **Export HTML:** a readable, script-free record. Names of people are listed outside the seal, and the footer says so.

Exports need you to see every issue in the pack.

## History, activity and integrity

- **History** shows completeness over time for each template and scope, from the packs you can see. Generate a pack for the same scope again to track progress through an audit period.
- **Activity** lists who generated, opened, exported and archived packs.
- **Integrity**, **Check all packs**: recomputes every stored pack's seal and checks that each links to the pack before it. Changes to stored packs become detectable; the check cannot prevent them.

## Appearance

The palette button at the foot of the menu changes how the app looks for you, and nobody else: ready-made presets, a theme that matches your Jira (or light, dark or OLED dark), an accent colour, spacing, motion, and themes you make yourself. Every colour is checked for contrast before you can use it. Colours that carry meaning, such as passed and failed, never change.

Your choice is remembered in your browser. **Back to the standard look** undoes it.
