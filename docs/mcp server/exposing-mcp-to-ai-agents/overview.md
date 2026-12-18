---
sidebar_position: 1
title: Overview
toc_min_heading_level: 2
toc_max_heading_level: 4
---

import Image from '@site/src/components/Image';
import VersionedLink from '@site/src/components/VersionedLink';
import Thumbnail from '@site/src/components/Thumbnail';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';



Once your MCP server is set up in DronaHQ, you can expose it to AI agents such as Cursor, Claude, Codex, ChatGPT, and VS Code. DronaHQ supports two transports: Streamable HTTP and SSE.

<figure>
  <Thumbnail src="/img/mcp/download.gif" alt="Add MCP server" />
  <figcaption align = "center"><i>Add MCP server</i></figcaption>
</figure>

## Choose a transport

| | [Streamable HTTP](./streamable-http.md) | [SSE](./sse.md) |
| --- | --- | --- |
| **Best for** | Most agents. This is the recommended transport. | Agents that don't support Streamable HTTP yet. |
| **Server URL path** | `/dronahq/mcp/<server-id>` | `/dronahq/sse/<server-id>` |
| **Supported providers** | Cursor(App and Web), Claude (App and Web), Codex(App and CLI), ChatGPT(web)*, VS Code, HTTP client | Cursor, Claude , VS Code, HTTP client|
| **Authentication** | Sign in with your DronaHQ account. No token needed. | MCP token, sent as a Bearer token in the `authorization` token |

- **[Streamable HTTP](./streamable-http.md):** Setup steps for each provider over Streamable HTTP.
- **[SSE](./sse.md):** Setup steps for each provider over SSE.

On the installation panel in DronaHQ, use the transport selector in the top right to switch between the two. The commands and URLs on the panel update to match.

---

## CLI prerequisites

Ensure the following dependency is installed:

- **Node.js** (version > 16)

Check your version by running:

```bash
node -v
```


---
## Quick Reference: Transport Compatibility

| AI Agent | Streamable HTTP | SSE |
| --- | --- | --- |
| Cursor Web | Supported | Supported |
| Cursor App | Supported | Supported |
| Claude App | Supported | Not supported |
| Claude Web | Supported | Not supported |
| ChatGPT | Supported | Not supported |
| Claude Code | Supported | Supported |
| Codex | Supported | Not supported |
| VS Code | Supported | Supported |
| HTTP | Supported | Supported |

:::note
Recommendation: Use Streamable HTTP wherever possible, as it is the recommended transport and supports a wider range of AI agents. Use SSE only when your chosen client requires it.
:::

---

## Troubleshooting

| Issue | Fix |
| --- | --- |
| `401 Unauthorized` | The JWT token has expired or is missing. Generate a new token from the installation panel. |
| Connection fails on SSE | Confirm the URL contains `/sse/`. Streamable HTTP URLs contain `/mcp/`, and the two are not interchangeable. |
| Claude App or Web cannot connect | Make sure you sign in to DronaHQ Agents and click **Allow** when prompted. |

