---
title: Accessibility statement
description: "Accessibility of this documentation site and of the {{ suite }} apps. What has been checked, what has not, and how to tell us about a problem."
---

# Accessibility statement

We want this site and the apps to be usable by everyone. This statement says what we have checked, and what we have not.

We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. We have not had an independent accessibility audit, so we do not claim conformance.

## This website

This site is built with MkDocs and the Material theme, which provide keyboard navigation, a skip link, landmarks and light and dark colour schemes that follow your system setting.

What has been checked:

- **Automated checks.** On 9 December 2026, eleven representative pages were checked with axe against WCAG 2.0, 2.1 and 2.2 level A and AA rules, in light and dark colour schemes, at 1440 and 360 pixels wide. Issues found (link styling, code colours, small navigation targets and tables that scroll sideways) were fixed. The last one, a sticky section heading that partly covered links in the left navigation, was fixed the same day. The check now runs on fourteen pages before every publication.
- **Layout.** Pages reflow to 360 pixels wide without sideways scrolling of the page; wide tables scroll on their own and can be reached with the keyboard.
- **Keyboard.** Every link and the search box can be reached with the Tab key, with a visible focus outline. The first Tab reaches "Skip to content".
- **Images.** Screenshots have text alternatives that describe what they show.

Not yet checked: a review with screen readers, and testing with speech recognition and screen magnification software.

## {{ quality }}

- **Automated checks.** The main screens are checked with axe against WCAG 2.0, 2.1 and 2.2 level A and AA rules, in light and dark themes, together with dialogs and the command palette. Issues found, including contrast, target size and link styling, have been fixed.
- **Contrast.** Accent colours, including custom ones, are checked and adjusted until text reaches 4.5:1 against the app's backgrounds.
- **Keyboard.** Most tasks can be done from the keyboard, with shortcuts listed by pressing ?. The first Tab reaches "Skip to content".
- **Reduced motion.** With the operating system set to reduce motion, animations are switched off.

Not yet checked: a review with screen readers, the OLED dark theme, compact density and phone widths.

## {{ flow }}, {{ releaseready }} and {{ auditpack }}

Each app's main screens and its **Appearance** panel are checked with axe against WCAG 2.0, 2.1 and 2.2 level A and AA rules, in light, dark, OLED and a personal theme, as part of its automated browser tests. Text over the apps' background colour is checked separately: the colour weakens itself until every text colour keeps at least 4.5:1, whatever theme or accent someone chooses. A screen-reader review has not been done.

Automated checks find only part of what matters, so we expect to find more to fix.

## Tell us about a problem

If something on this site or in an app is hard to use, please email **{{ support_email }}**. Say which page or screen, what you were trying to do, and what assistive technology you use, if any.
