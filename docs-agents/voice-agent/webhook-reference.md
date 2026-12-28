---
sidebar_position: 7.1
title: "Webhook Payload Reference"
---

# Webhook Payload Reference

This page lists what the platform sends to your Pre-Webhook and Post-Webhook URLs, how it retries, and what it does with your reply. To set the webhooks up, see [Webhook](/agents/voice-agent/webhook).

Both webhooks are on when their **URL** is set, and off when it is empty. The URL, the headers, the pre-call **Query Params** and the post-call **Request Body** can use variables written as `{{variable.NAME}}`. They are filled in from the agent's variables and the values sent for the call. [Call details](/agents/voice-agent/builder/variables#call-details) such as `{{call.customer}}` work there too. See [Variables](/agents/voice-agent/builder/variables).

## Pre-Call Webhook

### When It Is Sent

The pre-call webhook is sent once per call: on inbound, outbound, web and test calls alike. It is sent when the call connects, before the agent says anything.

The agent waits for your reply before it speaks, so the caller hears silence until it arrives. With the defaults, that is up to 3 seconds. Keep the endpoint fast.

### Request

The builder sends a `GET` to your URL. The platform adds these query parameters to yours. When a name is in both, your **Query Params** value wins. Through the [Voice Agents API](/agents/voice-agent/api/voice-agents#webhooks) you can choose `POST`, `PUT` or `PATCH` instead: the same fields are then sent as a JSON body.

| Parameter | Description |
|---|---|
| `event` | Always `pre_call`. |
| `agent_id` | The agent's ID. |
| `channel_id` | Your workspace's ID. |
| `call_id` | The call's ID. It is the same ID the post-call webhook, the call logs and the [Calls API](/agents/voice-agent/api/calls) use. |
| `room` | The name of the call's media session. |
| `access_type` | `admin` when the call runs the agent's draft, such as a test call from the builder. `public` when it runs the published version. |
| `user_email`, `user_id`, `user_name` | The DronaHQ user who started the call. Left out when there isn't one. |
| `metadata` | The `metadata` you sent when you [dispatched the call](/agents/voice-agent/api/dispatch), without the keys the platform uses for its own routing. On a campaign call, the contact's columns other than the phone numbers. |

Parameters without a value are left out. The request also carries your **Headers**.

For example, for an agent whose pre-call URL is `https://crm.example.com/voice/lookup`, with a Query Param `plan` set to `gold` (shortened):

```text
GET https://crm.example.com/voice/lookup?event=pre_call&agent_id=3b7e1c2a-5d4f-4e8a-9b6c-0f1e2d3c4b5a&channel_id=1042&access_type=public&call_id=7c2e9b4d1f6a4e3b9d0c5a8f2b1e6d47&metadata=%7B%7D&plan=gold
```

:::warning metadata in the query string
When `metadata` holds values, it arrives as a single query value that is not valid JSON. Don't parse it. To pass one of your own IDs to the pre-call webhook, add a variable such as `crm_id` to the agent, add a **Query Param** whose value is `{{variable.crm_id}}`, and send the variable's value with each call.
:::

### Authentication

Put your credentials in **Headers**, for example `Authorization` set to `Bearer {{variable.HOOK_TOKEN}}`. The API can also store a bearer token or a user name and password for the webhook: see [Webhooks](/agents/voice-agent/api/voice-agents#webhooks) in the Voice Agents API.

### Timeout and Retries

| Setting | Behaviour |
|---|---|
| **Timeout (ms)** | How long each try waits for a reply. Empty or `0` means `3000`. |
| **Retry Attempts** | The number of tries in total, the first one included: `3` sends up to three requests. `0` and `1` both send one. The builder allows up to 3. |
| Wait between tries | 200 ms. |

A try fails when your endpoint answers with a status outside `200`–`299`, doesn't answer within the timeout, or can't be reached. The next try then starts. The caller waits through every try, so three tries at the default timeout can mean almost 10 seconds of silence.

When the last try fails, the call goes on without the data, and the agent works from its instructions alone.

### Your Response

Reply with a `2xx` status and a JSON object. What the agent receives depends on the body:

| Response body | What the agent receives |
|---|---|
| A JSON object | The object as it is. |
| A JSON array | The array under `items`. |
| Another JSON value, such as a string or number | The value under `value`. |
| Text that isn't JSON | The first 2,000 characters under `raw`. |
| Empty | Nothing. |

For example, this reply:

```json
{
  "customer_name": "Jordan Lee",
  "plan": "Gold",
  "open_tickets": 1,
  "last_order": { "id": "ORD-10432", "status": "shipped" }
}
```

reaches the agent's model, after your instructions, as this block:

```text
[Pre-Call Context]
The following data was fetched from the configured pre-call webhook before this conversation started. Use it to personalise your responses, but only mention values when the user asks for them.
{"customer_name": "Jordan Lee", "plan": "Gold", "open_tickets": 1, "last_order": {"id": "ORD-10432", "status": "shipped"}}
```

- The whole reply is added, so return only the fields the agent needs.
- The **Dynamic message** greeting can use the data too. See [Agent Speaks First](/agents/voice-agent/builder/overview#agent-speaks-first).
- The reply doesn't fill `{{variable.NAME}}` placeholders. Variables get their values from the agent and from the call.
- When the post-call webhook's **Pre Webhook** box is ticked, the same data comes back to you under `context.pre_webhook` after the call.

## Post-Call Webhook

### When It Is Sent

The post-call webhook is sent once per call, after the call ends and its [structured outputs](/agents/voice-agent/builder/structured-outputs) have been extracted. It is sent for inbound, outbound, web and test calls, and also for calls that never connected. See [Calls That Never Connected](#calls-that-never-connected).

### Request

The request is a `POST` to your URL with a JSON body and the header `Content-Type: application/json`, plus your **Headers**. Through the [Voice Agents API](/agents/voice-agent/api/voice-agents#webhooks) you can send it as `PUT` or `PATCH` instead, and store a bearer token or a user name and password for it.

### Payload

| Key | Sent | Description |
|---|---|---|
| `event` | Always | Always `post_call`. |
| `metadata` | Always | The `metadata` you sent when you dispatched the call, without the keys the platform uses for its own routing. On a campaign call, the contact's columns other than the phone numbers. `{}` when there is none. |
| `agent` | Always | The agent that took the call. See [agent](#agent). |
| `trigger` | Always | How the call was started. See [trigger](#trigger). |
| `call_data` | Always | The call's details. See [call_data](#call_data). |
| `dynamic_variables` | Always | Every variable's value for this call: the agent's values, replaced by any values sent for the call. `{}` when the agent has no variables. |
| `usage_breakdown` | Always | What the call used. See [usage_breakdown](#usage_breakdown). |
| `cost_breakdown` | Always | The credits the call used. See [cost_breakdown](#cost_breakdown). |
| `latency_metrics` | Always | Response times. See [latency_metrics](#latency_metrics). |
| `custom_payload` | Always | Your **Request Body**, with variables filled in. `{}` when it is empty. |
| `transcript` | **Transcript** ticked | The conversation as text, one line per turn. Each line starts with who spoke, such as `Agent:` or `User:`. |
| `recording_url` | **Recording URL** ticked | A link to the recording that works without a login for 15 days, or `null` when the call has no recording. See [Recording Link](/agents/voice-agent/api/recording-link). |
| `structured_data` | **Structured Data** ticked | The structured output results. See [structured_data](#structured_data). |
| `context` | **Pre Webhook** ticked | `context.pre_webhook` holds what the pre-call webhook returned, or `{}` when it wasn't set or failed. |

### Example

A call placed through the dispatch API, with every **Call Disposition** box ticked:

```json
{
  "event": "post_call",
  "metadata": { "crm_id": "LEAD-20931" },
  "agent": {
    "id": "3b7e1c2a-5d4f-4e8a-9b6c-0f1e2d3c4b5a",
    "name": "Order Status Agent",
    "version": "0.3.0",
    "draft": false,
    "timezone": "America/New_York"
  },
  "trigger": { "type": "api", "batch_id": "f0c1a3f2-9e1c-4b21-9b8b-5a9c0f0a1e3a" },
  "call_data": {
    "call_id": "7c2e9b4d1f6a4e3b9d0c5a8f2b1e6d47",
    "direction": "outbound",
    "source_number": { "provider": "plivo", "provider_id": "9d2f6b1e-4c3a-4e8b-a1f0-7b6c5d4e3f2a", "number": "+15551230000" },
    "destination_number": { "number": "+15559876543", "is_alternate": false },
    "status": "completed",
    "ended_reason": "customer-ended-call",
    "hangup_source": "Callee",
    "hangup_cause_code": "4000",
    "hangup_cause_name": "Normal Hangup",
    "stir_verification": "",
    "answered_by_voicemail": false,
    "error_message": null,
    "started_at": "2026-12-01T10:15:02.418000+00:00",
    "ended_at": "2026-12-01T10:16:37.902000+00:00",
    "duration_ms": 95484
  },
  "transcript": "Agent: Hi, this is Ava from Example Store. How can I help?\nUser: I'd like to check on my order.\nAgent: Sure. What's the order number?\nUser: ORD-10432.\n",
  "recording_url": "https://<your-dronahq-host>/voice-recordings/7c2e9b4d1f6a4e3b9d0c5a8f2b1e6d47",
  "structured_data": {
    "structured_output": [
      {
        "id": "so_order_number",
        "name": "order_number",
        "input_type": "ai",
        "schema_type": "string",
        "status": "success",
        "result": "ORD-10432",
        "model": "gpt-4o-mini",
        "provider": "openai",
        "metrics": { "input_tokens": 402, "output_tokens": 9, "total_tokens": 411 },
        "last_committed_at": "2026-12-01T10:16:41.120554+00:00"
      }
    ]
  },
  "context": {
    "pre_webhook": { "customer_name": "Jordan Lee", "plan": "Gold" }
  },
  "dynamic_variables": { "customer_name": "Jordan Lee" },
  "usage_breakdown": {
    "llm": { "provider": "openai", "model": "gpt-4o-mini", "total_input_tokens": 3120, "total_output_tokens": 214, "total_cached_tokens": 0, "total_tokens": 3334 },
    "transcriber": { "provider": "deepgram", "model": "nova-3", "total_duration_seconds": 51.9 },
    "voice": { "provider": "elevenlabs", "model": "eleven_flash_v2_5", "voice_id": "21m00Tcm4TlvDq8ikWAM", "total_characters": 148 },
    "structured_output": { "provider": "openai", "model": "gpt-4o-mini", "total_input_tokens": 402, "total_output_tokens": 9, "total_cached_tokens": 0, "total_tokens": 411 }
  },
  "cost_breakdown": {
    "total_credits": 1.67,
    "llm": { "total_credits": 0.02 },
    "transcriber": { "total_credits": 0.61 },
    "voice": { "total_credits": 1.03 },
    "structured_output": { "total_credits": 0.01 }
  },
  "latency_metrics": {
    "average_latency": 840,
    "min_latency": 610,
    "max_latency": 1120,
    "speech_to_Text": 220,
    "llm_processing": 410,
    "text_to_speech": 190,
    "endpointing": 300,
    "total_turns": 2,
    "turns": [
      { "turn_number": 1, "legnth": 29, "stt": 230, "llm": 440, "tts": 200, "total": 1120 },
      { "turn_number": 2, "legnth": 10, "stt": 210, "llm": 380, "tts": 180, "total": 610 }
    ]
  },
  "custom_payload": { "source": "voice-agent" }
}
```

### agent

| Field | Description |
|---|---|
| `id` | The agent's ID. |
| `name` | The agent's name. |
| `version` | The published version the call ran, such as `0.3.0`. |
| `draft` | `true` when the call ran the agent's draft. `version` is then the last published version, or `null` if the agent was never published. |
| `timezone` | The agent's **Timezone**, or `null`. |

### trigger

| `type` | When | Extra fields |
|---|---|---|
| `campaign` | A [campaign](/agents/voice-agent/campaigns/overview) placed the call. | `campaign_id`, `campaign_name` |
| `api` | The [dispatch API](/agents/voice-agent/api/dispatch) placed the call. | `batch_id`: the dispatch's `dispatch_id` |
| `inbound` | Someone called one of your numbers. | |
| `web` | A browser call, such as one from the builder or a shared link. | |
| `test` | An outbound call placed without a campaign or a dispatch, such as a test call from the builder. | |

### call_data

| Field | Description |
|---|---|
| `call_id` | The call's ID. |
| `direction` | `inbound`, `outbound` or `web`. |
| `source_number` | `provider`, `provider_id` (the provider's own call ID) and `number` of the calling side. Values are `null` when unknown, as on web calls. |
| `destination_number` | `number` that was called, and `is_alternate`: `true` when a campaign dialled the contact's alternate number. |
| `status` | `completed`, or `failed` when the call never connected or ended on a platform error. |
| `ended_reason` | Why the call ended, such as `customer-ended-call` or `no-answer`. See [End Reasons](/agents/voice-agent/builder/call-logs#end-reasons). |
| `hangup_source`, `hangup_cause_code`, `hangup_cause_name` | The phone carrier's own account of the hang-up. `""` when the carrier didn't send it. |
| `stir_verification` | The carrier's caller ID verification result, or `""`. |
| `answered_by_voicemail` | `true` when voicemail detection found a machine, not a person. |
| `error_message` | The `ended_reason` when the call ended on a platform error or failed to dial, otherwise `null`. |
| `started_at`, `ended_at` | ISO 8601 times in UTC. |
| `duration_ms` | The call's length in milliseconds. `0` for a call that never connected. |
| `campaign_fields` | Campaign calls only. The contact's full row from the campaign list. |
| `inbound_contact` | Inbound calls to an agent with a caller data source only. `matched`, `source`, `match`, `reason`, and the caller's `row`, which is `null` when there was no match. |

### usage_breakdown

One object each for `llm`, `transcriber`, `voice` and `structured_output`, with the `provider` and `model` used:

| Part | Fields |
|---|---|
| `llm`, `structured_output` | `total_input_tokens`, `total_output_tokens`, `total_cached_tokens`, `total_tokens` |
| `transcriber` | `total_duration_seconds` |
| `voice` | `voice_id`, `total_characters` |

### cost_breakdown

`total_credits`, and `total_credits` for each of `llm`, `transcriber`, `voice` and `structured_output`, rounded to 2 decimals as in the call logs. A value is `null` when the cost couldn't be worked out before the webhook was sent. A part that ran on [your own provider key](/agents/voice-agent/voice-models) uses no credits.

### latency_metrics

All times are in milliseconds.

| Field | Description |
|---|---|
| `average_latency`, `min_latency`, `max_latency` | How long the agent took to start replying after the caller spoke: the average, lowest and highest over the call's turns. |
| `speech_to_Text`, `llm_processing`, `text_to_speech`, `endpointing` | Averages for each step. The first key is spelt with a capital `T`. |
| `total_turns` | The number of turns. |
| `turns` | One entry per turn: `turn_number`, `legnth` (the length of what the caller said, spelt this way), `stt`, `llm`, `tts` and `total`. |

### structured_data

`structured_data` holds one list, `structured_output`, with an entry per output added to the agent. Check each entry's `status` before you use its `result`: only `success` has a value. For every field and status, see [Structured Outputs](/agents/voice-agent/builder/structured-outputs#post-call-webhook).

:::note
The sample that the **Test** button sends differs from a real call here: its `structured_data` holds plain values, without the `structured_output` list, and its transcript lines start with `Customer:` instead of `User:`. Build your endpoint for the real shapes shown on this page.
:::

### Calls That Never Connected

A call that is not answered, is busy, is declined or fails to dial still gets a post-call webhook, with the same keys:

- `call_data.status` is `failed`, and `ended_reason` says why, such as `no-answer`, `busy`, `declined` or `failed-dial`.
- `duration_ms` is `0`.
- `transcript` is an empty string, `recording_url` is `null`, and `structured_data.structured_output` is an empty list.
- The counts in `usage_breakdown` and `latency_metrics` are `0`, and the values in `cost_breakdown` are `null`.
- `context.pre_webhook` is `{}`, because the pre-call webhook only runs once a call connects.

### Timeout and Retries

| Setting | Behaviour |
|---|---|
| **Timeout (ms)** | How long each try waits for a reply. Empty or `0` means `5000`. New agents start with `5000`. |
| **Retry Attempts** | The number of tries in total, the first one included. `0` and `1` both send one request. The builder allows up to 5. New agents start with `3`. |
| Wait between tries | 500 ms, doubling each time: 500 ms, 1 s, 2 s, and so on. |

A try fails when your endpoint answers with a status outside `200`–`299`, doesn't answer within the timeout, or can't be reached. Any `2xx` counts as delivered, and the response body is ignored.

All tries for one call share a time limit: **5 seconds** for a call that connected, and **12 seconds** for one that never connected. A try still running when the time is up is stopped, and no more tries are made. With a 5000 ms timeout, an endpoint that is slow on the first try gets no second try on a connected call. Reply with `200` straight away and do the work afterwards.

The webhook isn't sent again later. A delivery that failed shows in the call's **Logs**, under the **Webhook** category. See [Call Logs](/agents/voice-agent/builder/call-logs#logs).

## Test a Webhook

The **Test** button next to **Pre Webhook Settings** and **Post Webhook Settings** sends one request to your URL with sample call data, using the settings in the panel. It doesn't place a call or retry. The result appears as a message, such as "Webhook responded 200 · 142ms". The **Preview** under the post-call settings shows the shape of the sample body.

## What's Next

- [Webhook](/agents/voice-agent/webhook) — Set up the pre-call and post-call webhooks.
- [Variables](/agents/voice-agent/builder/variables) — Fill webhook URLs, headers and bodies with values from each call.
- [Structured Outputs](/agents/voice-agent/builder/structured-outputs) — The results in `structured_data`.
- [Recording Link](/agents/voice-agent/api/recording-link) — How the `recording_url` link works.
