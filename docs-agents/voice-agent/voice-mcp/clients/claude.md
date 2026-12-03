---
sidebar_position: 1
title: Claude and Claude Code
---
import ClaudeConnect from '@site/src/components/ClaudeConnect';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Connect Claude (Desktop and claude.ai) or Claude Code to the DronaHQ Voice MCP server at `https://mcp.dronahq.com/voice/mcp`. You sign in with your DronaHQ account over OAuth, so no token is needed.

## Claude (Desktop and claude.ai)

Add the server as a custom connector. Use the quick connect below, or follow the manual steps for your Claude plan.

<Tabs>
<TabItem value="app" label="Claude App" default>

<ClaudeConnect mode="app" url="https://mcp.dronahq.com/voice/mcp" />

Opens the Claude desktop app on Connectors and copies the server URL.

1. In Claude, open **Customize** > **Connectors** and choose **Add custom connector**.
2. Paste the MCP server URL (Open Claude already copied it), add it, then select **Connect**.
3. Sign in to DronaHQ and choose which voice agents Claude may use.
4. Select **Allow**. Turn the connector on in a chat and ask, for example, “show my last 5 calls”.

</TabItem>
<TabItem value="web" label="Claude Web">

<ClaudeConnect mode="web" url="https://mcp.dronahq.com/voice/mcp" name="DronaHQ Voice" />

Opens claude.ai with Add custom connector filled in.

1. Select **Add to claude.ai**, or on claude.ai open **Customize** > **Connectors** > **Add custom connector**.
2. Check the name and MCP server URL (paste the URL if you opened the dialog yourself), add it, then select **Connect**.
3. Sign in to DronaHQ and choose which voice agents Claude may use.
4. Select **Allow**. Turn the connector on in a chat and ask, for example, “show my last 5 calls”.

</TabItem>
</Tabs>

On Team and Enterprise plans, an Owner must add the connector first. See [Team and Enterprise plans](#team-and-enterprise-plans).

### Individual plans

1. Go to Customize > Connectors, select Add, then Custom > Web.
2. Enter DronaHQ Voice as the name and `https://mcp.dronahq.com/voice/mcp` as the URL, then select Continue.
3. Select Connect, then sign in with your DronaHQ account in the browser.

### Team and Enterprise plans

Members can't add a custom connector themselves. An Owner adds it for the organization:

1. Go to Organization settings > Connectors, select Add, then Custom. If Claude asks for the connector type, choose Web.
2. Enter DronaHQ Voice as the name and `https://mcp.dronahq.com/voice/mcp` as the URL, then select Add.
3. Each member then goes to Customize > Connectors, finds DronaHQ Voice (labeled as custom), and selects Connect to sign in with their own DronaHQ account.

## Claude Code

```bash
claude mcp add --transport http dronahq-voice https://mcp.dronahq.com/voice/mcp
```

Then run `/mcp` in a Claude Code session, select `dronahq-voice`, and choose Authenticate.

## Verify the connection

Ask your agent: “List my DronaHQ voice agents.” It should return the agents in your workspace.

If sign-in fails or keeps asking you to authenticate, see the [FAQ](../overview.md#sign-in-fails-or-keeps-asking-me-to-authenticate).
