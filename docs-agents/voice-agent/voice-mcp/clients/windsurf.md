---
sidebar_position: 3
title: Windsurf
---

Connect Windsurf to the DronaHQ Voice MCP server at `https://mcp.dronahq.com/voice/mcp`. You sign in with your DronaHQ account over OAuth, so no token is needed.

Add the server to `~/.codeium/windsurf/mcp_config.json`. Windsurf uses `serverUrl` instead of `url`.

```json
{
  "mcpServers": {
    "dronahq-voice": {
      "serverUrl": "https://mcp.dronahq.com/voice/mcp"
    }
  }
}
```

## Verify the connection

Ask your agent: “List my DronaHQ voice agents.” It should return the agents in your workspace.

If sign-in fails or keeps asking you to authenticate, see the [FAQ](../overview.md#sign-in-fails-or-keeps-asking-me-to-authenticate).
