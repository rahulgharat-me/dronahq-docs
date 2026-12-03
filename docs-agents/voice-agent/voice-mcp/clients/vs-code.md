---
sidebar_position: 4
title: VS Code
---

Connect VS Code to the DronaHQ Voice MCP server at `https://mcp.dronahq.com/voice/mcp`. You sign in with your DronaHQ account over OAuth, so no token is needed.

Add the server to `~/.vscode/mcp.json`:

```json
{
  "mcpServers": {
    "dronahq-voice": {
      "url": "https://mcp.dronahq.com/voice/mcp"
    }
  }
}
```

Complete the sign-in when VS Code asks you to authenticate.

## Verify the connection

Ask your agent: “List my DronaHQ voice agents.” It should return the agents in your workspace.

If sign-in fails or keeps asking you to authenticate, see the [FAQ](../overview.md#sign-in-fails-or-keeps-asking-me-to-authenticate).
