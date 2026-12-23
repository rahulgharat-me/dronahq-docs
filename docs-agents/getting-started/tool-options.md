---
sidebar_position: 4.1
title: "Tool Options"
pagination_prev: null
---

# Tool Options

Each tool you add to an agent has a few options that control how the agent uses it. You can make the agent ask the user before it runs a tool, have a model clean up a tool's response, fix the value of a parameter, and make each user sign in to a third-party app with their own account.

This page covers those options. To add tools, see [Tools Overview](/agents/getting-started/tools-overview).

## Where to Find the Options

The agent's tools are listed in the **Tools** section of the agent builder. Click a tool to expand its card.

| Option | Where you set it | Tools it applies to |
|--------|------------------|---------------------|
| [Require user confirmation](#require-user-confirmation) | In the tool's editor, or per action in the tool's card | Connector Library, Automations, Code (JavaScript, Python and RestAPI), Ready Tools, MCP |
| [Transform Response](#transform-response) | The sparkle icon in the tool's card, or per action | Connector Library, Automations, Code (JavaScript, Python and RestAPI), Ready Tools, MCP |
| [Fixed or agent-filled values](#fixed-or-agent-filled-values) | The parameters in the tool's card | Tools with parameters |
| [Require individual user login](#require-individual-user-login) | The tool's card or editor | Ready Tools, on Private agents |

To open a tool's editor, expand its card and click **Edit**. Inbuilt Skills and Agents tools have no editor.

## Require User Confirmation

With this option on, the agent asks the user before it runs the tool. Use it for actions that change data or reach other people, such as sending an email or updating a record.

To turn it on:

- **Connector Library, Automations and Code tools:** click **Edit**, select **Require user confirmation before use**, and save the tool.
- **Ready Tools and MCP servers:** each action has its own setting. In the tool's card, click the person icon next to the action. The tooltip reads **Click to enable user confirmation**, and the icon shows a check mark when the option is on.

When the agent wants to run the tool, the chat shows **Do you want to run this action?** with **Yes** and **No** buttons, under the tool call.

- **Yes** runs the tool.
- **No** doesn't run it. The agent is told the user declined. Tool calls the agent planned after it in the same step are skipped too. The agent then decides what to do next, for example ask the user.

The agent runs a tool that needs confirmation on its own, not together with other tool calls, so the user answers for one action at a time.

:::note
Someone has to answer the prompt in the chat. A tool that needs confirmation doesn't run when nobody can answer, for example in an agent that another agent calls as a tool.
:::

## Transform Response

Transform Response sends the tool's response through a model with your instructions before the agent sees it. Use it to shorten a large response, pick out the fields that matter, or reformat it.

1. In the tool's card, click the sparkle icon. For Ready Tools and MCP servers, each action has its own icon.
2. Select **Enable Transform Response**.
3. Choose the model. A default model is selected for you.
4. In **Transformation Prompt**, describe how to change the response, for example "Extract only the company name, revenue, and industry from the response".
5. Click **Save**.

The icon is highlighted when a transform is set. To remove it, clear **Enable Transform Response** and click **Save**.

The transform is an extra model call each time the tool runs. If it fails, the agent gets the original response.

## Fixed or Agent-Filled Values

In the tool's card, each parameter has a value box with a robot icon.

- **Robot icon on:** the agent fills in the parameter each time it uses the tool. The tooltip reads "AI is making decisions. Click to turn off and edit manually".
- **Robot icon off:** you type a fixed value. The tool always uses it, and the agent can't change it.

Changes in the card are saved automatically.

The agent decides what to put in a parameter from its description. An agent-filled parameter with no description is shown in red. Hover over it and click **Edit now** to add one.

## Require Individual User Login

This option is for Ready Tools, such as Gmail or Slack. With it on, the tool acts with each user's own account instead of the account you connected.

To turn it on, select **Require individual user login** at the bottom of the tool's card, or in the tool's editor.

The option is only available for Private agents. On a Public agent it is switched off, and its tooltip explains: "This feature is only available for Private agents. To enable login requirements, first set your Agent Access to 'Private' in the Share Settings." See [Private Access](/agents/getting-started/share-and-access-overview/private-access).

What your users see in the agent's chat:

- The icons of the apps they need to connect appear in the chat. An app they haven't connected yet has a warning sign.
- The first time, a window opens: "This Agent needs to interact with your external services. Please authenticate the following accounts to grant the necessary permissions."
- Until a user connects their account, the tool can't act for them.

The option applies when people use the agent in its chat. When the agent runs in other ways, for example from a trigger, the tool uses the account set on the tool.
