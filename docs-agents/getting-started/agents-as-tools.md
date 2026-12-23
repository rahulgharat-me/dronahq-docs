---
sidebar_position: 4.3
title: "Agents as Tools"
pagination_prev: null
---

# Agents as Tools

An agent can hand a task to another agent in your workspace and use its answer. For example, a front-desk agent can pass billing questions to a billing agent that has its own instructions, tools and knowledge bases.

Two parts make this work. The **Agents** trigger makes an agent callable and defines what it accepts. The **Agents** tab in **Add Tools** adds a callable agent to another agent as a tool. This page covers both, what is sent and returned, and the limits.

## How It Works

1. The calling agent decides to use the tool and fills in the inputs that the called agent's **Agents** trigger defines.
2. DronaHQ turns the inputs into a message, using the trigger's **Message Template**, and starts a new conversation with the called agent.
3. The called agent answers with its published version: its own model, instructions, tools and knowledge bases.
4. Its final reply goes back to the calling agent as the tool's result.

## Make an Agent Callable

Set this up on the agent you want to call.

1. Open the agent in the agent builder and click **Triggers**.
2. Click **Add Trigger**. On the **Inbuilt Triggers** tab, select **Agents** and click **Add 1 Triggers**.
3. The trigger is added switched on, and **Configure Agents Trigger** opens.
4. Define the [inputs](#input-schema), and optionally the [Message Template](#message-template) and [Variable Mapping](#variable-mapping).
5. Click **Save**.
6. [Publish the agent](/agents/getting-started/introduction#step-5-publish-your-agent) if you haven't yet. Only published agents can be called.

The trigger's **Name** and **Description** come from the agent and can't be edited here. The calling agent reads the description to decide when to use the tool, so make sure the agent's description says what it is for.

Changes to the trigger take effect right away, without publishing. To stop other agents from calling this agent, open the trigger's menu in the **Triggers** list and click **Disable**. Turning the trigger back on asks you to confirm, because other agents can call it as soon as it is on.

### Input Schema

The inputs are what the calling agent fills in. Define them on the **Visual** tab, or as JSON Schema on the **JSON** tab.

Click **Add Property** for each input and set:

| Field | What it's for |
|-------|---------------|
| Name | The input's key, for example `task` or `customer_id` |
| Type | String, Number, Integer, Boolean, Array or Object |
| Description | Tells the calling agent what to put in the input |
| Required | The calling agent must fill it in |

:::warning
Add at least one input, for example a required `task` string that describes what to do. With an empty Input Schema, the calling agent has nothing to fill in, and the called agent gets an empty message.
:::

### Message Template

The Message Template builds the message the called agent receives.

- `{{input.customer_id}}` inserts one input. Type `{{` to pick from your inputs.
- `{{$}}` inserts all the inputs as JSON, for example `{"task": "Refund order 1042", "customer_id": "C-77"}`.

If you leave the template empty, `{{$}}` is used. An input the calling agent doesn't fill in is left out of `{{$}}`, and `{{input.name}}` for it becomes empty text.

For example, the template `Customer {{input.customer_id}} asks: {{input.task}}` sends the called agent "Customer C-77 asks: Refund order 1042".

### Variable Mapping

Variable Mapping puts input values into the called agent's [variables](/agents/getting-started/variables) for that one call. The saved variable values don't change.

1. Click **Add Mapping**.
2. Under **Payload Key**, pick an input.
3. Under **Agent Variable**, pick one of this agent's variables.

The agent needs at least one variable first. A variable can be mapped once. When an input has no value, the variable keeps its saved value. Values that aren't text are converted to JSON.

## Add an Agent as a Tool

Set this up on the agent that should do the calling.

1. In the agent builder, click **Add Tools** and open the **Agents** tab.
2. Select one or more agents. Use **Search agents** to find one. Agents the calling agent already has show **Added**.
3. Click **Add 1 Agent** (or **Add 2 Agents**, and so on).

The tab lists the published agents in your workspace whose **Agents** trigger is on. If an agent is missing, check both.

Each agent becomes a tool in the **Tools** section. Its name and description come from the called agent. Characters other than letters, numbers, `_` and `-` in the agent's name become `_` in the tool name. Use that name if you refer to the tool in the calling agent's instructions.

In the tool's card you can give an input a fixed value. Click the robot icon next to the input and type the value. The calling agent then doesn't see that input, and the value is sent every time. See [Fixed or Agent-Filled Values](/agents/getting-started/tool-options#fixed-or-agent-filled-values).

## What the Called Agent Gets and Returns

| Item | Details |
|------|---------|
| Message | The Message Template filled in with the inputs |
| Conversation | A new conversation for every call. The called agent doesn't see the calling agent's chat or earlier calls. |
| Version | Always its published version |
| Variables | Its own variables, with any values from Variable Mapping for this call |
| Result | Its final reply, as the tool's result |

## Limits

| Limit | Value |
|-------|-------|
| Time for one call | 15 minutes |
| Which agents | Published agents in the same workspace, with an active **Agents** trigger |
| Changes to the called agent | Its model, instructions and tools reach callers when you publish it. Its trigger settings apply right away. |

If you disable or delete the called agent's **Agents** trigger, calling agents stop seeing the tool.

:::note
- Don't add an agent to itself, and avoid loops where two agents call each other.
- Nobody can answer a confirmation prompt inside a called agent, so its tools that [require user confirmation](/agents/getting-started/tool-options#require-user-confirmation) don't run.
:::
