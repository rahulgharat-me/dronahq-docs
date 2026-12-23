---
sidebar_position: 4
title: "MCP Servers"
---

# MCP Servers

The **MCP** page lists the MCP (Model Context Protocol) servers your agents can use. You can add your own MCP server, or connect an account to one of the MCP servers DronaHQ supports. To give an agent the tools from a server, add them in the agent builder. See [MCP](/agents/getting-started/tools-overview#mcp-model-context-protocol).

Click **MCP** in the sidebar to open the page.

## Page Layout

| Section | What it lists |
|---------|---------------|
| **Custom MCPs** | MCP servers you added yourself by URL. |
| **Connected MCPs** | Supported MCP servers that have at least one connected account in your workspace. |
| **Available MCPs** | Every MCP server DronaHQ supports. |

Type in **Search MCPs** to filter the lists, and use the refresh button to reload them. Each section has its own filter:

- **Custom MCPs**: filter by server type (**All MCPs**, **SSE** or **Streamable HTTP**) and by authentication (**All**, **None**, **Access Token** or **Custom Headers**).
- **Connected MCPs** and **Available MCPs**: filter by the server's sign-in type.

## Add Your Own MCP Server

1. Click **Add MCP Server**.
2. Fill in the server details.

   | Field | What to enter |
   |-------|---------------|
   | **Server Name** | Required. A name to recognise the server by. |
   | **Server Description** | Optional. What the server does. |
   | **Server URL** | Required. The server's address, for example `https://example.com/mcp`. |
   | **Server Type** | **Streamable HTTP** or **SSE**, whichever the server uses. |
   | **Authentication** | **None**, **Access Token** or **Custom Headers**. |

3. If you chose **Access Token**, enter the token. It is sent to the server as a bearer token in the `Authorization` header.
4. If you chose **Custom Headers**, enter each **Header key** and **Header value**. Click **Add more** for another header.
5. Click **Test**. DronaHQ connects to the server and lists its tools.
6. When the test succeeds, click **Add MCP Server**.

The **Add MCP Server** button stays disabled until a test succeeds.

## Manage Custom MCP Servers

The **Custom MCPs** table shows each server's **Name**, **Server Type**, **Auth Type**, **Tools** and **Last update**. The row menu has:

| Action | What it does |
|--------|--------------|
| **Edit** | Opens the server's settings. Test again, then click **Update MCP Server**. |
| **View Tools** | Opens a panel with the server's tools. Click a tool to see its details and input schema. |
| **Delete** | Removes the server after you confirm. This can't be undone. |

## Connect a Supported MCP Server

Supported MCP servers work like toolkits on the [Tools](/agents/workspace/tools) page.

1. Find the server under **Available MCPs** and click it.
2. In the panel, go to **Connected Accounts**.
3. Click the **Connect** button for the sign-in type you want.
4. Enter an **Account Name** and any fields the server asks for, then click **Create Account**. For OAuth servers, sign in to the app in the window that opens.

The server then shows under **Connected MCPs**, with its **Tools**, **Accounts**, **Auth Type** and **Last update**. In the server's panel you can filter accounts by status and **Disable**, **Enable** or **Delete** each one, the same as for a toolkit. See [Manage Accounts](/agents/workspace/tools#manage-accounts).

In the **Connected MCPs** row menu, **Delete** removes every connected account of that server. This can't be undone.
