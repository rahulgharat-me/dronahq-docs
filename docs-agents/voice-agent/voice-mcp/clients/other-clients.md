---
sidebar_position: 5
title: Other clients (HTTP)
---

Any MCP client that supports Streamable HTTP and OAuth can connect with the endpoint URL `https://mcp.dronahq.com/voice/mcp`.

If your client can't connect to a remote server directly, run it through the mcp-remote adapter:

```json
{
  "mcpServers": {
    "dronahq-voice": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.dronahq.com/voice/mcp"]
    }
  }
}
```

## Verify the connection

Ask your agent: “List my DronaHQ voice agents.” It should return the agents in your workspace.

If sign-in fails or keeps asking you to authenticate, see the [FAQ](../overview.md#sign-in-fails-or-keeps-asking-me-to-authenticate).
