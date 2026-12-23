---
sidebar_position: 2
title: "Agent Lists"
---

# Agent Lists

The **Agents** and **Data Agents** pages list every chat agent and data agent in your workspace. From here you create agents, open them in the builder, sort them into folders and mark favourites. Voice agents have their own list under **Voice → Agents**. See the [voice agent builder overview](/agents/voice-agent/builder/overview).

## Agents List

Click **Agents** in the sidebar. The page has three parts:

- **Meet Artisan** at the top. Describe an agent and Artisan creates it for you. See [Artisan](/agents/getting-started/artisan).
- **Agent Templates**, when templates are available. Click a template card, or **View All** to browse them by category. The panel shows the template's model, instructions, tools and triggers. Click **Install** to create your own agent from it. The new agent opens in the builder in a new tab.
- **Agents List**, the table of your chat agents.

## Data Agents List

Click **Data Agents** in the sidebar to see the **Data Agents List**. It works like the Agents list, with one extra column, **Database**, that shows the database the agent is connected to, or **Not configured**. See [Data Agent](/agents/getting-started/data-agent) for how to set one up.

## Create an Agent

1. Click **Add Agent** on the Agents list, or **Add Data Agent** on the Data Agents list.
2. The new agent opens in the builder in a new tab. A chat agent is named **New_Agent** and a data agent **New_Data_Agent**. Rename it in the builder.

A data agent opens on its database settings first. If you are inside a folder when you click the button, the agent is created in that folder.

## Columns

| Column | What it shows |
|--------|---------------|
| **Name** | The agent's name. A green dot means the agent is live. Click the star to add it to your favourites. |
| **Description** | The agent's description. |
| **Database** | Data agents only. The connected database, or **Not configured**. |
| **Toolkits** | The toolkits the agent uses. |
| **Modified** | When the agent was last changed. |
| **Modified By** | Who changed it last. |

Click a row to open the agent in the builder in a new tab.

## Filter and Search

Use the filter to show:

- **All Agents**
- **Favourites**, the agents you starred
- **Folders**, only your folders (not shown inside a folder)
- **Live Agents**, agents that are live

The search box matches an agent's name, description or toolkits.

## Folders

Folders help you group agents.

1. Click **Create Folder**. The button is shown on the main list, not inside a folder.
2. Enter a folder name and click **Create Folder**.

Click a folder to open it. To move an agent into a folder, open the agent's row menu, click **Move to folder**, pick the folder under **Select Folder** and confirm. Inside a folder, the row menu has **Remove from folder** instead.

A folder's row menu has **Edit**, to rename it, and **Delete**.

## Row Actions

Open the menu at the end of an agent's row:

| Action | What it does |
|--------|--------------|
| **Duplicate** | Creates a copy of the agent. |
| **Move to folder** | Moves the agent into a folder. Inside a folder this reads **Remove from folder**. |
| **Delete** | Deletes the agent after you confirm with **Yes, Delete**. This can't be undone. |

:::note
When you duplicate an agent that has triggers, an **Action Required** message lists them. Reconnect or set up the accounts for those triggers in the copy, or they won't run.
:::
