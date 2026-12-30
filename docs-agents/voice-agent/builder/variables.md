---
sidebar_position: 2
title: "Variables"
---

# Variables

Variables let one agent use different details on each call. You write a placeholder such as `{{variable.customer_name}}` in the instructions or the greeting, and the agent fills in the value when the call starts. Every variable has a saved value. You can send a different value for each call through the API or a campaign.

## Add a Variable

1. In the builder, open the **Variables** panel.
2. Click **Add Variables**.
3. Enter the **Variable name** and the **Variable value**, then click **Create**.

| Rule | Details |
|------|---------|
| Name | Starts with a letter or an underscore, followed by letters, digits or underscores. Up to 200 characters. Names are case-sensitive. |
| Unique | Each name can be used once per agent. |
| Value | Required. After you save it, the value is shown masked: only its first two and last two characters are visible. |
| Edit | Hover over a variable and click **Edit value** to change its value. To rename a variable, delete it and create a new one. |
| Delete | Hover over a variable and click the delete icon. Placeholders that use it stay in the text exactly as written. |

## Use a Variable

Write the placeholder as `{{variable.NAME}}`, for example `Hi {{variable.first_name}}, this is Maya from Acme.` The header of the **Variables** panel shows the same pattern.

Placeholders are filled in here:

| Where | Field |
|-------|-------|
| [Instructions](/agents/voice-agent/builder/overview#instructions) | The agent's prompt. |
| [First message](/agents/voice-agent/builder/overview#first-message) | The **Custom message** greeting. |
| [Voice Settings](/agents/voice-agent/voice/voice-settings) | The audio link of a **Custom URL** background sound. |
| [Pre-Webhook](/agents/voice-agent/webhook#pre-webhook) | The URL, **Query Params** and **Headers**. |
| [Post-Webhook](/agents/voice-agent/webhook#post-webhook) | The URL, **Headers** and **Request Body**. |
| [Tools](/agents/voice-agent/builder/tools) | Fixed values you set on a tool: a REST API tool's URL, headers, parameters and body; fixed inputs of Code, Connector Library and Automation tools; and the **Recipient Phone Number** and **Message Body** of **Send Text**. |

:::warning
Only the `{{variable.NAME}}` form is a variable. A bare `{{first_name}}` is not filled in, even when the agent has a variable with that name. A placeholder for a variable the agent doesn't have is also left in the text as written, so check the spelling.
:::

:::note
The values of variables you use in the instructions are part of the prompt the model reads. They are also given to [structured outputs](/agents/voice-agent/builder/structured-outputs) at the end of the call.
:::

## Call Details

You can also use details of the call in progress, such as the caller's phone number. You don't create these: they are filled in on every call. For example, `Hi, I see you're calling from {{call.customer}}.`

| Placeholder | Value |
|-------------|-------|
| `{{call.customer}}` | The other person's phone number. On an outbound call it's the number dialled; on an inbound call it's the caller. Blank when the number isn't available — see the note below. |
| `{{call.agent}}` | The agent's phone number on this call. |
| `{{call.direction}}` | `inbound`, `outbound` or `web`. |
| `{{call.datasource.COLUMN}}` | A column of the caller's record in the agent's [data source](/agents/voice-agent/telephony/inbound-calls#use-the-record-in-your-text). Inbound calls only. |
| `{{current_user.call_id}}` | The ID of this call. Works in tool fields only. To act on the call while it runs, see [Live Call Control](/agents/voice-agent/api/live-control). |

The `{{call.…}}` placeholders work in every field listed in [Use a Variable](#use-a-variable), and also in the speech recovery lines, the inactivity message, and a skill's trigger, goal and exit condition.

:::note
Web calls, including the **Playground**, have no phone numbers, so `{{call.customer}}` and `{{call.agent}}` are blank there. `{{call.customer}}` is also blank when a SIP caller withholds their number. To hear them filled in, make a phone call to or from the agent.

Write any greeting or instruction that uses `{{call.customer}}` so it still reads well when the number is missing. A line like `Hi, I see you're calling from {{call.customer}}.` turns into a sentence that trails off with nothing, so keep a greeting that stands on its own — for example, open with `Thanks for calling, how can I help?` and treat the number as a bonus.
:::

## Set a Value for Each Call

The saved value is the default. You can replace it for one call:

- **Dispatch API**: send `dynamic_variables` with the call. See [Dispatch](/agents/voice-agent/api/dispatch#dynamic_variables).
- **Campaigns**: under **Properties**, map a CSV column to each variable. Each row's value is used for that contact's call. A blank cell uses the saved value. See [Campaign Quickstart](/agents/voice-agent/campaigns/quickstart#map-properties).

A per-call value only replaces a variable the agent already has. Names the agent doesn't have are dropped. So create the variable in the builder first, give it a default value, and publish.

To create and change variables through the API, see [Voice Agents API: Variables](/agents/voice-agent/api/voice-agents#variables).

## When Changes Reach Calls

Variables belong to the draft, like the rest of the builder. Publishing saves them into the new version.

- Calls that run the draft, such as the **Playground** and test calls from the builder, use the draft's variables.
- Calls that run the published version, such as calls to the agent's phone number and campaign calls, use the variables saved in that version.
- Restoring an earlier version also restores the variables saved with it.

:::warning
A change to variables alone isn't shown as an unpublished change, but live calls still use the old values until you publish. Publish after you add, edit or delete a variable.
:::

See [Publish and Versions](/agents/voice-agent/builder/publish-and-versions).

## What's Next

- [Tools](/agents/voice-agent/builder/tools) — Use variables and call details in tool fields.
- [Testing](/agents/voice-agent/builder/testing) — Try your variables on the draft before you publish.
- [Dispatch](/agents/voice-agent/api/dispatch) — Send per-call values with outbound calls.
- [Campaign Quickstart](/agents/voice-agent/campaigns/quickstart) — Map CSV columns to variables.
