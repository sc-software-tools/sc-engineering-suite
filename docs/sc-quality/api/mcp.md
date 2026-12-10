---
title: MCP server for AI assistants
description: "Use {{ quality }} from Claude Code and other Model Context Protocol clients through a read-only MCP server. Tools, setup and safety."
---

# MCP server for AI assistants

The {{ quality }} MCP server lets AI assistants that support the Model Context Protocol, such as Claude Code, read {{ quality }} as one person. You bring your own AI tool; {{ quality }} has no model of its own.

!!! note "Status"
    The MCP server is built and tested. It reaches {{ quality }} in Jira through the [agent API](agent.md), which is not yet enabled in the released app, and the server is not yet published as a package.

## Tools

All tools are read-only and marked as such to the client.

| Tool | What it returns |
| --- | --- |
| `scq_list_scopes` | The projects, epics, sprints and releases you can see |
| `scq_get_tcr` | The test completion report for a scope: status, reasons, per-item states |
| `scq_list_failures` | Open failures with linked stories, defects and concessions |
| `scq_get_story` | A story's criteria, tests and their applicable results |
| `scq_search_library` | Tests matching a search |
| `scq_get_release_decision` | The release recommendation under a policy |

With an agent key, more read tools are offered, and write tools only for the scopes the key has (drafts, suggestions and proposals that a person confirms).

## Safety

- Results are compact summaries, not internal documents.
- Every read applies the person's Jira permissions; hidden items answer as not found.
- The server writes only the protocol to standard output and one start-up line (server and user, never a token) to standard error.
- Calling a tool that does not exist returns an error that says the server is read-only.

## Setup

The server runs over standard input and output. Configure it with the same environment variables as the command line (`SCQ_SERVER_URL`, `SCQ_AGENT_KEY` and the sign-in from `scq auth login`). Setup instructions for Claude Code will be added here when the package is published.
