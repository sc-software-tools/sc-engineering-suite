---
title: Personal settings and shortcuts
description: "{{ quality }} personal settings (theme, accent colour, presets, density, motion, start page), achievements and leaderboards, and keyboard shortcuts."
---

# Personal settings and shortcuts

## Your settings

Your settings apply only to you and follow you between devices. Open **Settings, Personal**.

<figure markdown>
![The Settings page with presets (Calm, Focus, Review, Night shift), theme choices (system, light, dark, OLED dark), accent colours with a contrast check, and density. Synthetic demo data.](../../assets/img/sc-quality/settings.png)
<figcaption>Personal settings. Synthetic data.</figcaption>
</figure>

- **Theme**: system, light, dark or OLED dark.
- **Accent colour**: six built in, or your own. A custom colour is checked for readable contrast (WCAG AA) before it can be used.
- **Presets**: Calm, Focus, Review and Night shift set several options at once.
- **Density** (compact, comfortable, spacious) and **motion**, including a setting that respects reduced motion.
- **Start page**, for example Home, Work items or My dashboard.

Agent keys, for the command line and AI assistants, are not part of the first release; **Settings, Agent access** appears when they are. See [API, CLI and MCP](../api/index.md).

## Achievements and leaderboards

**Achievements** and **Contributions** are optional and private by default.

- Leaderboards are off unless an administrator turns them on for a team or the organisation, and even then you appear only if you opt in.
- They count meaningful quality work (for example a written review or a confirmed defect), with daily caps, never raw test counts or pass rates.
- Challenges and seasons are set by administrators. Completing a challenge earns a badge that never appears in any report.

## Keyboard shortcuts

Press ++question++ anywhere to see the full list.

| Keys | Action |
| --- | --- |
| ++ctrl+k++ | Command palette: jump to any page, story, report or test |
| ++question++ | Show keyboard shortcuts |
| ++g++ then ++h++, ++s++, ++r++, ++t++, ++l++, ++f++, ++i++, ++x++, ++a++ | Go to Home, Work items, Reports, Insights, Library, Failures, Integrations, Import and export, Achievements |
| ++g++ then ++j++, ++p++, ++v++ | Go to Journeys, Regression, Reviews |
| ++n++ | Add a test to the current story |
| ++e++ | Start an exploratory session |
| ++p++, ++f++, ++b++, ++s++ | Mark the current step passed, failed, blocked or skipped while running |
| ++enter++ | Add a step while writing a test |
| ++ctrl+enter++ | Save the test or the run |
| ++ctrl+b++, ++ctrl+i++, ++ctrl+e++, ++ctrl+k++ | Bold, italic, code and link inside a step |
| ++esc++ | Close a drawer or dialog |

## Tips

- Paste a table from Excel or Word into a step to create one step per row.
- Star a story or report to pin it to **Favourites** in the sidebar.
- Save a filtered view on Home or Work items to come back to the same slice later.
