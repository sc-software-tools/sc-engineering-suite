---
title: Accessibility statement
description: Accessibility of this documentation site and of SC Quality: what has been tested, what has not, and how to tell us about a problem.
---
# Accessibility statement

<p class="lead">We want this site and the SC Engineering Suite apps to be usable by everyone. This statement says what we have tested, and what we have not.</p>

We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. We have not had an independent accessibility audit, so we do not claim conformance.

## This website

What has been checked:

- **Automated checks.** Every page is checked with axe against WCAG 2.0, 2.1 and 2.2 level A and AA rules, in light and dark colour schemes, at desktop width and at 360 pixels wide.
- **Contrast.** Colour contrast of text and links is checked by axe in both colour schemes, against the WCAG AA ratios (4.5:1 for normal text).
- **Keyboard.** Every link can be reached with the Tab key and has a visible focus outline. The first Tab reaches a "Skip to content" link.
- **Structure.** Pages use one main heading, headings in order, landmarks for navigation and content, and text alternatives for images.
- **Layout.** Pages reflow to 360 pixels wide without horizontal scrolling of the page, and respect the operating system's light or dark and reduced-motion settings.

Not yet checked: a review with screen readers, and testing with speech recognition and screen magnification software.

## SC Quality

SC Quality is in development. What has been checked:

- **Automated checks.** 14 main screens are checked with axe against WCAG 2.0, 2.1 and 2.2 level A and AA rules, in light and dark themes, together with the sign-off dialog and the command palette. Issues found by these checks, including contrast, target size and link styling, have been fixed.
- **Contrast.** Accent colours, including custom ones, are adjusted automatically until text reaches 4.5:1 against the app's backgrounds.
- **Keyboard.** Most tasks can be done from the keyboard, with shortcuts listed by pressing ?. The first Tab reaches "Skip to content".
- **Reduced motion.** With the operating system set to reduce motion, animations are switched off.

Not yet checked: a review with screen readers, the OLED dark theme, compact density and phone widths. Automated checks find only part of what matters, so we expect to find more to fix.

## The delivery insight, release readiness and audit evidence apps

These apps are in development. They will be checked in the same way before release.

## Tell us about a problem

If something on this site or in an app is hard to use, please tell us. Until the support channel opens with the Marketplace listing, you can raise it through this documentation repository on GitHub. Please say which page or screen, what you were trying to do, and what assistive technology you use, if any.
