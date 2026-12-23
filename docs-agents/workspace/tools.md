---
sidebar_position: 3
title: "Tools"
---

# Tools

The **Tools** page shows the tools your workspace can use and the accounts connected to them. Here you try the built-in tools, connect accounts for third-party toolkits and manage those accounts. To add a tool to an agent, use the agent builder. See [Tools](/agents/getting-started/tools-overview).

Click **Tools** in the sidebar to open the page.

## Page Layout

| Section | What it lists |
|---------|---------------|
| **In-Built Tools** | DronaHQ's own tools: **File Parser**, **URL Parser** and **File Extraction**. |
| **Connected Toolkits** | Third-party toolkits that have at least one connected account in your workspace. |
| **Available Toolkits** | Every toolkit DronaHQ supports, such as Gmail, Slack or Google Calendar. |

Use the filter to show **All Toolkits**, only **Connected** or only **Available** toolkits. The search box filters the list by name, and the refresh button reloads it.

## In-Built Tools

| Tool | What it does |
|------|--------------|
| **File Parser** | Extracts readable text from documents and images. |
| **URL Parser** | Extracts the content of a web page from its URL. |
| **File Extraction** | Extracts structured JSON data from a document, using a schema you give or fields it detects. |

Click **Open Playground** on a card to try the tool on your own file or URL before you give it to an agent.

- **File Parser.** Upload a file or enter a file URL. Under **Configuration**, pick a **Parsing Mode** (**Fast**, **Balanced** or **Accurate**). You can limit the pages, for example `0-2,4` for pages 0 to 2 and page 4, and turn on **Chart Understanding**, **Paginate** or **Skip Cache**.
- **URL Parser.** Enter a URL. Turn on **Main Content Only** to keep only the main content of the page, or **Skip Cache** to parse it again instead of using a saved result.
- **File Extraction.** Upload a file or enter a file URL. Optionally give a **Schema JSON** to define the fields to extract (paste it, upload it, or load it with **Fetch Schema from URL**) and **AI Custom instructions** to guide the extraction. Turn on **Include citations** to see where each value came from, then click **Extract Document**.

Playground runs use your workspace's credits, the same as when an agent runs the tool.

In an agent, these tools are listed under **Inbuilt Skills**. See [Inbuilt Skills](/agents/getting-started/tools-overview#inbuilt-tools).

## Toolkits

A toolkit is a third-party app, such as Gmail or Slack, with a set of tools your agents can call. You add a toolkit's tools to an agent as **Ready Tools**. See [Ready Tools](/agents/getting-started/tools-overview#ready-tools).

### Connected Toolkits Table

| Column | What it shows |
|--------|---------------|
| **Name** | The toolkit. |
| **Tools** | How many tools it has. |
| **Accounts** | How many accounts you have connected. |
| **Last update** | When the toolkit's accounts were last updated. |
| **Auth Type** | How the toolkit signs in, for example OAuth or an API key. |

The row menu has **View Tools** and **Delete**. **Delete** removes every connected account of that toolkit. This can't be undone.

The **Available Toolkits** table shows each toolkit's **Name**, **Tools**, **Description** and **Auth Type**.

### Toolkit Panel

Click a toolkit, or **View Tools** in its row menu, to open its panel. It has two tabs.

- **Tools** lists the toolkit's tools. Search with **Search tools**, then click a tool to see what it does and its input schema.
- **Connected Accounts** lists the accounts connected to the toolkit.

## Connect an Account

1. Open the toolkit's panel and go to **Connected Accounts**.
2. Click the **Connect** button for the sign-in type you want. It reads **Connect**, the toolkit name, **via** and the sign-in type. A toolkit may offer more than one sign-in type.
3. Enter an **Account Name**. It must start with a letter and use only letters, numbers and underscores. Each name can be used once.
4. Fill in the fields the toolkit asks for, such as an API key.
5. Click **Create Account**. For OAuth toolkits, a sign-in window opens. Sign in to the app and allow access.

A toolkit that needs no sign-in shows that it is a **No Auth Toolkit** and has no **Connect** button.

When you add one of the toolkit's tools to an agent, you can pick an account you connected here.

## Manage Accounts

The **Connected Accounts** tab shows each account's **Account Name**, **Auth Type**, **Status** and **Last updated**. Click the copy button next to a name to copy the account ID.

Filter by status: **All status**, **Active**, **Inactive**, **Initiated**, **Failed** or **Expired**. An OAuth account stays **Initiated** until the sign-in is finished.

| Action | What it does |
|--------|--------------|
| **Disable** / **Enable** | Turns the account off or back on. |
| **ReInitiate** | For an OAuth account still in **Initiated**, starts the sign-in again. |
| **Delete** | Removes the account after you confirm. |
