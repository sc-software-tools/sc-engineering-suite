---
title: "{{ releaseready }} known limitations"
description: "What {{ releaseready }} does not do today, and what its automatic checks can and cannot see."
---

# Known limitations

- **Deployments** are read from what Jira records about them. Not every CI tool sends that, and the check then says it has no information rather than guessing.
- **Very large releases:** when a release has more issues than the app reads at once, the screen says that counts cover the first page only.
- **The verdict reflects what the person refreshing can see.** If some of a release's issues are restricted, refresh it from an account that can see them all. Other people see the same verdict, without the names of issues hidden from them.
- **Confluence evidence** is checked to exist, not read. The app must also be installed in Confluence.
- **Testing signals** need {{ quality }} on the same site. Without it, testing is an ordinary checklist item.
- **Decisions are tamper-evident, not tamper-proof:** a change made outside the app is detected, not prevented.
- **Exports of a decision** are refused to someone who cannot see every work item it names.
- **It advises; it does not block.** It does not stop a pipeline or mark a Jira version as released.
- There are no notifications, issue panel or Confluence publishing.
- Jira Cloud only.
