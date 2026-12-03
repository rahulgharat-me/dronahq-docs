---
sidebar_position: 2
title: Cursor
---

Connect Cursor to the DronaHQ Voice MCP server at `https://mcp.dronahq.com/voice/mcp`. You sign in with your DronaHQ account over OAuth, so no token is needed.

Add the server to `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project to use it only there):

```json
{
  "mcpServers": {
    "dronahq-voice": {
      "url": "https://mcp.dronahq.com/voice/mcp"
    }
  }
}
```

Complete the sign-in when Cursor asks you to authenticate.

## Verify the connection

Ask your agent: “List my DronaHQ voice agents.” It should return the agents in your workspace.

If sign-in fails or keeps asking you to authenticate, see the [FAQ](../overview.md#sign-in-fails-or-keeps-asking-me-to-authenticate).
