---
title: API, CLI and MCP
description: "The ways to work with {{ quality }} outside the Jira screens. The results upload API, the agent API, the scq command line and the MCP server for AI assistants, and what each can and cannot do."
---

# API, CLI and MCP

{{ quality }}'s screens talk to the app through Atlassian's own Forge bridge, which is not a public API. For scripts, pipelines and AI assistants there are these routes in:

| Route | For | Can read | Can write | Status |
| --- | --- | --- | --- | --- |
| [Results upload API](ingest.md) | CI pipelines | No | Automated results and Composer components, for one project and repository | Available |
| [Agent API](agent.md) | The `scq` command line and AI assistants, acting for one person | Yes, what that person can see | Only drafts, suggestions, change proposals and automated results, with the matching key scope | Built and tested; not yet enabled in the released app |
| [Command line (`scq`)](cli.md) | People at a terminal and in CI | Through the agent API | Uploads, migrations, Composer | Upload and migration commands available; read commands need the agent API |
| [MCP server](mcp.md) | Claude Code and other Model Context Protocol clients | Through the agent API | No | Needs the agent API |

## Principles

- **Your own AI tool.** {{ quality }} has no AI model of its own and makes no inference calls. The command line and MCP server return recorded and calculated data; suggestions are deterministic rules.
- **People decide.** Nothing outside the screens can record a manual result, change a pass or fail, approve a concession, sign off a report or record a release decision.
- **Same permissions as the app.** Every read is filtered to what the person can see in Jira, re-checked with Jira on every agent call.
- **No credentials in files.** Tokens and keys come only from environment variables, are sent only over HTTPS, and are never printed.
