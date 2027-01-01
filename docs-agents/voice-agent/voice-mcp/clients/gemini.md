---
sidebar_position: 1.2
title: Gemini
---

Connect Gemini to the DronaHQ Voice MCP server at `https://mcp.dronahq.com/voice/mcp`. You sign in with your DronaHQ account over OAuth, so no token is needed. The steps are the same on the web and in the Gemini desktop app (Windows and Mac).

## Gemini on the web

1. On [gemini.google.com](https://gemini.google.com/app), open **Customize** in the sidebar (under **More** if you don't see it), then **Connectors**.
2. Click **+ Custom**, paste `https://mcp.dronahq.com/voice/mcp` under **MCP Server URL**, and click **Next**.
3. Tick the box under the security notice, click **Connect**, and follow Gemini's prompts.
4. In the window Gemini opens, sign in to DronaHQ, choose the voice agents it may use, and click **Allow access**.

## Gemini desktop app

The desktop app is Gemini's web app in a window, so it uses the same steps:

1. Open the Gemini app and click **Customize** in the sidebar (under **More** if you don't see it), then **Connectors**.
2. Click **+ Custom**, paste `https://mcp.dronahq.com/voice/mcp` under **MCP Server URL**, and click **Next**.
3. Tick the box under the security notice, click **Connect**, and follow Gemini's prompts.
4. In the window Gemini opens, sign in to DronaHQ, choose the voice agents it may use, and click **Allow access**.

## Verify the connection

In a chat, type `@`, choose the connector, and ask your agent: “List my DronaHQ voice agents.” It should return the agents in your workspace.

If sign-in fails or keeps asking you to authenticate, see the [FAQ](../overview.md#sign-in-fails-or-keeps-asking-me-to-authenticate).
