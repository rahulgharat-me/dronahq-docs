---
sidebar_position: 1.1
title: ChatGPT
---

Connect ChatGPT on the web to the DronaHQ Voice MCP server at `https://mcp.dronahq.com/voice/mcp`. You sign in with your DronaHQ account over OAuth, so no token is needed. In ChatGPT, the connector is named **DronaHQ Communications**.

ChatGPT adds the server as a custom MCP server on its **Plugins** page:

1. In ChatGPT, open **Plugins**, click **Add** at the top right, then **Add custom MCP server**.
2. Name it **DronaHQ Communications**, paste `https://mcp.dronahq.com/voice/mcp` under **Connection**, and choose **OAuth** for authentication.
3. Tick **I understand and want to continue**, then click **Create as a plugin**.
4. Install the new plugin. When ChatGPT sends you to DronaHQ, sign in, choose the voice agents it may use, and click **Allow access**.

## Verify the connection

In a new chat, type `@`, choose **DronaHQ Communications**, and ask your agent: “List my DronaHQ voice agents.” It should return the agents in your workspace.

If sign-in fails or keeps asking you to authenticate, see the [FAQ](../overview.md#sign-in-fails-or-keeps-asking-me-to-authenticate).
