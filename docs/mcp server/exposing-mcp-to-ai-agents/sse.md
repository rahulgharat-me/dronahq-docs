---
sidebar_position: 1
title: SSE
toc_min_heading_level: 2
toc_max_heading_level: 4
---

import Image from '@site/src/components/Image';
import VersionedLink from '@site/src/components/VersionedLink';
import Thumbnail from '@site/src/components/Thumbnail';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


# SSE (Server-Sent Events)

Connect your DronaHQ MCP server to AI agents over SSE, for agents that don't support Streamable HTTP yet.

Your server URL looks like this:

```json
https://<your-mcp-host>/dronahq/sse/<server-id>

```

SSE always requires a JWT token. For prerequisites and where to find your server URL and token, see the overview.


## 1. Cursor

### Quick Setup via CLI

1. Open the MCP installation panel in DronaHQ.
2. Copy your MCP server configuration details.
3. Paste the copied command into your terminal.

### Manual Setup

Configuration file path:

text

```text
~/.cursor/mcp.json
```

Add the following configuration:

json

```json
{
  "mcpServers": {
    "myMCP": {
      "url": "https://<your-mcp-host>/dronahq/sse/<server-id>",
      "headers": {
        "Authorization": "Bearer <JWT_TOKEN>"
      }
    }
  }
}
```

## 2. Claude

SSE is supported in Claude Code.

Claude App and Claude Web should use Streamable HTTP instead.

### Quick Setup via CLI

Run the following command:

bash

```bash
claude mcp add --transport sse <server-name> -s user "https://<your-mcp-host>/dronahq/sse/<server-id>" --header "Authorization: Bearer <JWT_TOKEN>"
```

### Manual Setup

Primary configuration file:

text

```text
~/.claude.json
```

The following configuration files are also supported:

- `~/.claude/settings.json`
- `~/.claude/settings.local.json`
- `~/.claude/mcp_servers.json`

Add the following configuration:

json

```json
{
  "mcpServers": {
    "myClaudeMCP": {
      "type": "sse",
      "url": "https://<your-mcp-host>/dronahq/sse/<server-id>",
      "headers": {
        "Authorization": "Bearer <JWT_TOKEN>"
      }
    }
  }
}
```

## 3. Codex

Codex does not support SSE.

Use Streamable HTTP to connect your DronaHQ MCP server to Codex.

## 4. VS Code

VS Code supports SSE through workspace-level or user-level configuration.

Workspace configuration file:

text

```text
.vscode/mcp.json
```

For user-level configuration, open the Command Palette and run:

text

```text
MCP: Open User Configuration
```

Add the following configuration:

json

```json
{
  "servers": {
    "vscodeMCP": {
      "type": "sse",
      "url": "https://<your-mcp-host>/dronahq/sse/<server-id>",
      "headers": {
        "Authorization": "Bearer <JWT_TOKEN>"
      }
    }
  }
}
```

## 5. HTTP

Use this option for any MCP-compatible client that is not listed above.

Open a long-lived HTTP GET connection to the SSE endpoint. The server responds with an event stream and provides the client with the information needed to send messages.

Example: Establish an SSE connection

bash

```bash
curl -N "https://<your-mcp-host>/dronahq/sse/<server-id>" \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -H "Accept: text/event-stream"
```

# Troubleshooting

Use the following table to resolve common MCP connection issues.

| Issue | Possible Cause | Solution |
| --- | --- | --- |
| 401 Unauthorized | JWT token is missing or expired. | Generate a new JWT token from the DronaHQ installation panel and update your agent configuration. |
| Connection fails on SSE | Incorrect server URL or transport configuration. | Verify that the URL contains `/sse/`. Streamable HTTP URLs use `/mcp/`. These endpoints are not interchangeable. |

