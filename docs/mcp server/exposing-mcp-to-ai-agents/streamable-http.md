---
sidebar_position: 1
title: Streamable HTTP
toc_min_heading_level: 2
toc_max_heading_level: 4
---

import Image from '@site/src/components/Image';
import VersionedLink from '@site/src/components/VersionedLink';
import Thumbnail from '@site/src/components/Thumbnail';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';



DronaHQ exposes your MCP server to AI agents over Streamable HTTP. You connect a client with only the server URL, and the client signs in with your DronaHQ account through OAuth. You don't copy a token, and you don't need Node.js or a CLI.

These clients support Streamable HTTP: Cursor (desktop and web), Claude (desktop and claude.ai), ChatGPT (web), Codex, VS Code, and any MCP client that supports Streamable HTTP and OAuth.

## Get the server URL

Copy the Streamable HTTP URL from the **Installation setup** panel of your MCP server.

1. Open the MCP server in DronaHQ. If it's new, click **Generate & Save** first.
2. In **Installation setup**, open the **Transport** dropdown at the top and select **Streamable HTTP**. It's selected by default.
3. Select the platform tab for your client. The tab shows the setup steps and the server URL with a copy button.

The URL has this format:

```text
https://<mcp-host>/dronahq/mcp/<server_id>
```

The **HTTP** tab shows only the **Endpoint URL** and the authentication method, for clients this page doesn't list.

## Authentication

Clients authenticate with OAuth. You don't generate, copy or paste a token.

The sign-in runs the same way in every client:

1. Add the server URL to the client with no `Authorization` header.
2. The client calls the server, gets `401 Unauthorized`, and starts sign-in. Depending on the client, it shows **Connect**, **Authenticate** or **Needs authentication**.
3. A browser window opens. Sign in to DronaHQ and click **Allow**.
4. The client receives its own access token, refreshes it when needed, and lists your MCP tools.

To see or revoke the clients you've connected, open **Connected apps**. The link is under the **Installation setup** heading.

ChatGPT and Cursor on the web finish sign-in from their own servers. For them, your DronaHQ Studio and MCP server must be reachable from the internet. 

## Installation in AI agents

Each client needs only the server URL. In the snippets below, replace `https://<mcp-host>/dronahq/mcp/<server_id>` with the URL from **Installation setup**, and `my_mcp` with your server's name in lowercase with underscores.

### 1. Cursor

**Cursor desktop app**

1. In the **Cursor** tab, click **Add to Cursor**. Cursor opens with the server details filled in. Click **Install**.
2. Go to **Customize → MCPs**. The server shows **Needs authentication**. Click **Sign in**, log in to DronaHQ in your browser and click **Allow**. If the browser asks to open Cursor, allow it.
3. Use your MCP tools in Cursor's chat.

If Cursor doesn't open, add the server to `~/.cursor/mcp.json` yourself:

```json
{
  "mcpServers": {
    "my_mcp": {
      "url": "https://<mcp-host>/dronahq/mcp/<server_id>"
    }
  }
}
```

**Cursor on the web (Cloud Agents)**

1. Click **Open Cursor Web**. This opens [cursor.com/agents](https://cursor.com/agents) and copies the server URL.
2. Go to **Customize → MCPs → New MCP Server → Add → Custom MCP**.
3. Enter a name and paste the server URL. Leave the headers empty.
4. Connect the server, sign in to DronaHQ in the window that opens and click **Allow**.

Cloud Agents you start from Cursor on the web can now use your MCP tools.

### 2. Claude

**Claude desktop app**

1. In the **Claude** tab, click **Open Claude**. This opens Claude and copies the server URL.
2. Click **Add**, then click **Add custom connector**.
3. Paste the server URL.
4. Click **Continue**, then click **Add**.
5. Click **Connect**, sign in to DronaHQ and click **Allow**.

**Claude on the web (claude.ai)**

1. Click **Add to claude.ai**. claude.ai opens the **Add custom connector** dialog with the name and URL filled in.
2. Click **Continue**, then click **Confirm and Add**
3. Then sign in to DronaHQ and click **Allow**.

### 3. ChatGPT and Codex

The **ChatGPT** tab has three sub-tabs: **ChatGPT Web**, **Codex App** and **Codex CLI**. All three sign in with your DronaHQ account.

**ChatGPT on the web**

ChatGPT supports custom MCP servers on the web for Business, Enterprise and Edu workspaces. In a Business workspace, only admins and owners can add one.

1. Click **Open ChatGPT**. This opens [chatgpt.com/plugins](https://chatgpt.com/plugins) and copies the server URL.
2. In **Plugins**, click **Add** and choose **Add custom MCP server**.
3. Enter a name, paste the server URL, and choose **OAuth** for **Authentication**.
4. Accept the warning, click **Create** as a plugin, then install it. When ChatGPT asks, sign in to DronaHQ and click **Allow**.
5. Start a new chat, type **@** and select the plugin you created.

**Codex app (ChatGPT desktop app and Codex IDE extension)**

1. Click **Open Codex**. This opens the ChatGPT desktop app on Settings and copies the server URL.
2. In Codex, go to **Settings → MCP servers → Add server**.
3. Enter a name, choose **Streamable HTTP** and paste the server URL. Click **Save** and **Restart**.
4. Click **Authenticate** next to the server, sign in to DronaHQ and click **Allow**.

**Codex CLI**

Run this command. Your browser opens: sign in to DronaHQ and click **Allow**. If sign-in doesn't finish, run the command again.

```bash
codex mcp add my_mcp --url "https://<mcp-host>/dronahq/mcp/<server_id>"
```

### 4. VS Code

MCP tools run in GitHub Copilot Chat, so you need to be signed in to Copilot.

1. In the **VS Code** tab, click **Add to VS Code**. VS Code opens with the server details filled in. Click **Install**.
2. When VS Code asks to sign in to DronaHQ, click **Allow**, then click **Open** to open external browser. In the browser, sign in to DronaHQ and click **Allow**.
3. Open **Chat**, choose **Agent** and use your MCP tools.

If VS Code doesn't open, run **MCP: Add Server** from the Command Palette, choose **HTTP** and paste the server URL. Or add it to `.vscode/mcp.json`:

```json
{
  "servers": {
    "my_mcp": {
      "type": "http",
      "url": "https://<mcp-host>/dronahq/mcp/<server_id>"
    }
  }
}
```

### 5. Any other MCP client

Use the **HTTP** tab. It shows the **Endpoint URL** and **Authentication: OAuth**. The client must support both Streamable HTTP and MCP OAuth sign-in. Add the URL with no `Authorization` header and the client starts sign-in on its first request.

## Check the connection

To confirm the endpoint is reachable before you set up a client, send it a request with no token:

```bash
curl -i -X POST "https://<mcp-host>/dronahq/mcp/<server_id>" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"1.0"}}}'
```

A `401 Unauthorized` response is the expected result. It means the endpoint is up and asks the client to sign in. Any other response, or none, points to a wrong URL or a server that isn't reachable from where you ran the command.

To check the whole setup, connect a client from the list above and sign in. The client should list the tools you selected for the MCP server.

## Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| The client shows **Needs authentication** or a `401` error | The client hasn't signed in yet. This is expected for a new server. | Click **Connect** or **Authenticate**, sign in to DronaHQ and click **Allow** |
| Sign-in fails in ChatGPT or Cursor on the web | Studio or the MCP server can't be reached from the internet | Expose both on a public URL. This mostly affects self-hosted installs. |
| ChatGPT has no option to add a custom MCP server | The workspace is on a plan without it, or you aren't an admin or owner | Use a Business, Enterprise or Edu workspace. In Business, ask an admin or owner to add it. |
| VS Code doesn't show the tools | Copilot isn't signed in, or Chat isn't in Agent mode | Sign in to GitHub Copilot, open **Chat** and choose **Agent** |
| `codex mcp add` doesn't finish sign-in | The browser sign-in was closed or timed out | Run the command again |