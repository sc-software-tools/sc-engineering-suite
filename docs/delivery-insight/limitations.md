---
title: "{{ flow }} known limitations"
description: "What {{ flow }} does not do today, and how its figures should be read."
---

# Known limitations

- **A first visit takes longer.** The app reads up to six months of history when a project is opened for the first time. Later visits read only what changed.
- **History is kept for 365 days,** with a cap on issues stored per project.
- **Restricted issues are left out.** Issues with a Jira security level are never stored, so figures for teams that use them are partial.
- **Hidden work items** are counted in team totals but never named to someone who cannot see them in Jira.
- **Saved filters** only notice issues that still match. Remove the project's data and synchronise again after a large filter change.
- **Working days** skip weekends. There is no public holiday calendar.
- **No forecasts, scheduled reports, dashboard gadget or Confluence pages.** Reports are downloaded as Markdown, HTML or CSV.
- **Team level only, on purpose.** There are no figures for individual people.
- Jira Cloud only.
