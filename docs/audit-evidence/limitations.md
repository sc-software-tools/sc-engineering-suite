---
title: "{{ auditpack }} known limitations"
description: "What {{ auditpack }} does not do today, the size of packs, and what a seal does and does not prove."
---

# Known limitations

- **A pack is a snapshot.** It shows what Jira held when it was generated. Later changes in Jira need a new pack.
- **It reads what the person generating it can see.** Generate from an account with the access the audit needs.
- **Viewers see only what Jira lets them see.** Issues hidden from a viewer are left out of their view, and the pack says how many.
- **Storage has a cap.** The app warns at 80% and refuses new packs at the cap; export and archive older ones. Archiving clears a pack's content and keeps its seal.
- **Sealed means tamper-evident, not tamper-proof:** a change is detected, not prevented.
- **Confluence pages** are checked to exist and their version recorded. Their content is not copied.
- **No certification.** A pack helps you prepare for an audit. It does not make you compliant with any standard.
- There are no scheduled packs.
- Jira Cloud only.
