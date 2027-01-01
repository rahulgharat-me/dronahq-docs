---
sidebar_position: 10
title: "Call Logs"
---

# Call Logs

**Call Logs** lists every call an agent has handled, with recordings, transcripts and outcomes. This includes web calls from the Playground and your shared pages, inbound calls, and outbound calls from test calls, campaigns and the API. Open any call to read its transcript, step through its events, and check its latency and cost.

To open it, select the agent in the builder and choose **Call Logs** from the left menu. Each agent has its own call log.

:::info When a call appears
- **An answered call** appears a few minutes after it ends, once the agent has finished processing it.
- **An unanswered call** (no answer, busy, failed dial) appears within seconds.
- **With Zero Data Retention on, or Logging off**, answered calls are not logged at all. Unanswered calls still are. See [Privacy](/agents/voice-agent/privacy).
:::

:::warning Calls are kept for 30 days
A call is removed from Call Logs 30 days after it started. After that, its transcript, events and recording can't be opened. To keep call data longer, copy it to your own storage with the [Calls API](/agents/voice-agent/api/calls#retention).
:::

---

## The Call List

### Columns

| Column | What it shows |
|---|---|
| **Start Time** | When the call started, for example `12 Mar 2026, 14:05`. On an outbound call, this is when the call was placed. |
| **Duration** | How long the call lasted. On an outbound call, it includes the ringing before the answer. |
| **Type** | An icon for the kind of call. Hover over it to see **Web**, **Inbound** or **Outbound**. |
| **End Reason** | Why the call ended. See [End Reasons](#end-reasons). Hover over a failed dial to see the provider's reason. |
| **Hangup Cause** | The phone provider's own reason for the hang-up, with its code, for example `Normal Hangup (4000)`. Shows `-` when there is none, as on web calls. |
| **Hangup Source** | Which side ended the call, as the phone provider reports it. Shows `-` when there is none. |
| **Status** | **COMPLETED** or **FAILED**. See [Status](#status). |
| **Credits** | The credits the call used, to two decimals. Shows `—` when the amount couldn't be loaded. A call that never reached the agent uses no credits. |
| **⋯** | Actions for the call. See [Row Actions](#row-actions). |

:::note SIP trunk calls
Calls on your own [SIP trunk](/agents/voice-agent/telephony/sip-trunks/introduction) arrive without the provider's disconnect details, so the **Hangup Cause** and **Hangup Source** are worked out from the end reason — for inbound and outbound alike — and shown in the same wording as a Plivo call. The **Hangup Source** reads `Caller`, `Callee`, `API Request` or `Error`, with `Caller` being whoever dialled: the customer on an inbound call, the agent on an outbound one. The code is left blank when nobody reported one.
:::

The list is sorted by **Start Time**, newest first. Click **Start Time** or **Duration** to sort by that column. The list loads 25 calls at a time, and more load as you scroll.

### Filters and Search

| Control | Options |
|---|---|
| Status | **All Calls**, **Completed** or **Failed**. |
| **Type** | **Web**, **Inbound call**, **Outbound call**. Pick one or more. |
| **Hangup Cause** | The provider's hangup causes, shown as name and code, for example `No Answer (3000)`. Pick one or more. |
| **Hangup Source** | **Caller**, **Callee**, **Plivo**, **Twilio**, **Carrier**, **Answer XML**, **API Request**, **LiveKit**, **Error**, **Unknown**. Pick one or more. |
| **Search by Call ID** | Finds calls whose ID contains what you type. Part of an ID is enough. |

**Clear Filters** appears once a filter is set and resets all the filters. To clear the search, use the **×** in the search box. The refresh button reloads the list.

### Row Actions

Open the **⋯** menu at the end of a row:

| Action | What it does |
|---|---|
| **Copy Call ID** | Copies the call's ID. Use it with the [Calls API](/agents/voice-agent/api/calls), to find the call later, or to have [Artisan analyze the call](/agents/getting-started/artisan#analyze-voice-calls). |
| **Play recording** / **Pause recording** | Plays the recording in the list. |
| **Download recording** | Downloads the recording. |
| **Download transcript** | Downloads the transcript as a text file. |

The recording actions are greyed out when the call has no recording. See [Recordings](#recordings).

---

## Status

| Status | Meaning |
|---|---|
| **FAILED** | The call never connected (`no-answer`, `busy`, `declined`, `failed-dial`), or it ended on an error: `agent-error`, `transcriber-error`, `llm-error`, `tts-error` or `region-blocked`. |
| **COMPLETED** | Any other call that ended. |

The **End Reason** tells you why a call ended. Check it along with the status.

---

## End Reasons

The **End Reason** column shows a short code. The call details show the same reason in words, for example *Customer ended the call*.

| End Reason | Meaning |
|---|---|
| `customer-ended-call` | The caller hung up. On an answered call this also covers an inbound caller hanging up. |
| `agent-ended-call` | The agent ended the call. |
| `silence-timeout` | Nobody spoke for the agent's silence time limit. |
| `max-duration-reached` | The call reached the agent's maximum call duration. |
| `voicemail-detected` / `amd-machine-detected` | Voicemail or an answering machine picked up. |
| `transferred` / `transfer-completed` | The call was transferred. |
| `supervisor-transferred` | A transfer was requested through [live call control](/agents/voice-agent/api/live-control). |
| `api-terminated` | The call was ended through [live call control](/agents/voice-agent/api/live-control). |
| `caller-not-allowed` | An inbound caller was turned away because the agent only accepts known callers. |
| `concurrency-limit` | An inbound call on a SIP trunk number was turned away because the **Public API** share of your call capacity was full. See [Call capacity](/agents/voice-agent/telephony/sip-trunks/manage-incoming-calls#call-capacity). |
| `no-answer` / `busy` / `declined` / `failed-dial` | The call didn't connect. |
| `carrier-hangup` | The call dropped with neither side hanging up, or an inbound caller hung up before the agent answered. |
| `region-blocked` | The agent uses a provider that isn't available in your data-residency region, so the call couldn't start. |
| `agent-error` / `transcriber-error` / `llm-error` / `tts-error` / `transport-error` / `worker-shutdown` | The call was ended by an error on the platform side. |

:::note Twilio calls
When the carrier reports the hang-up as a SIP response code, as Twilio does, the End Reason is that code's name instead. For example, a 486 shows as `busy-here`. For the full list and its rules, see [End reasons](/agents/voice-agent/api/calls#end-reasons) in the Calls API.
:::

---

## Call Details

Click a row to open the call. The panel's title is the call ID, with a button to copy it.

At the top you see:

- **Ended Reason**: why the call ended, in words.
- **Duration**: the start and end date and time.
- **Credits**: the credits the call used.
- The recording player, or *Recording not available for this call.*

Below that are six tabs. The panel opens on **Transcripts**.

When you open a call from a campaign's call log, the details also have a **Notes** box for your team. See [Call Notes](/agents/voice-agent/campaigns/managing-campaigns#call-notes).

### Recordings

When the call has a recording, the player shows the agent and the user as two separate waveforms. Click play to listen, or **Download recording** to save the file.

A call is recorded only when **Enable recording** is on in the agent's [Privacy](/agents/voice-agent/privacy) settings. Turning it on also turns on **Stereo**.

:::warning Keep Stereo on
The recording is saved in stereo. If you turn **Stereo** off, calls are not recorded, even with **Enable recording** on. **HIPAA Compliance** and **Zero Data Retention (ZDR)** also turn recording off.
:::

### Transcripts

The conversation as spoken, line by line. Each line shows who spoke (the user or the agent), the time, and how far into the call it was, for example `(+00:01:12)`. A marker at the end shows how and when the call ended.

Tool calls and anything the agent didn't say out loud are left out. You'll find them in **Messages**. If there's no transcript, the tab shows *No transcript available for this call.*

### Logs

Every event recorded during the call, under **Call History**. Events are on the left, and the selected event's details are on the right.

Every tool the agent used appears here as its own events, each naming the tool — whether it was a [tool](/agents/voice-agent/builder/tools) the model called, a [knowledge base](/agents/voice-agent/builder/knowledge-base) query, or a background tool that kept running after the turn. The same states read the same way for all of them: an event when the tool **started**, an event when it **finished** (succeeded or failed), and a **skipped** event when the model asked for a tool that never ran. A background tool the call stopped waiting for — after a barge-in, a hang-up, or a timeout — is marked as unresolved; if it finishes later, its outcome replaces that event.

| Filter | Options |
|---|---|
| Level | **All Level**, **Debug**, **Info**, **Warn**, **Error**, **Fatal** |
| Category | **All Categories**, **Call**, **Telephony**, **Pipeline**, **Transcriber**, **Model**, **Voice**, **Knowledge Base**, **Memory**, **Latency**, **Transport**, **Structured Output**, **Webhook**, **Skill**, **System** |

**Export** downloads the events that match your filters as a JSON file.

### Structured Outputs

The data extracted from the conversation by the agent's [structured outputs](/agents/voice-agent/builder/structured-outputs), shown as JSON. If nobody spoke on the call, nothing is extracted, and the tab says so.

### Messages

The full message history of the call, numbered in order. It includes what the user said, what the agent said, replies the agent didn't speak (**Agent (not spoken)**), system messages and tool calls (**Tool**). Each message shows its time and data, with a **Copy message** button.

### Latency Summary

How fast the agent responded, turn by turn.

- **Cards**: **Turns**, **Average Latency**, **Min Latency**, **Max Latency**, and the average for each stage: **Speech-to-Text (STT)**, **LLM Processing**, **Text-to-Speech (TTS)** and **Endpointing**.
- **Callouts**: the share of the delay that comes from the LLM, and how many times the caller interrupted the agent.
- **Table**: one row per turn.

| Column | Meaning |
|---|---|
| **Turn** | The turn number. The search box finds a turn by its number. |
| **User Input Length** | How long the user's input was. |
| **STT** | Time from when the user starts speaking until the first transcription token is received. |
| **LLM** | Time taken to generate the agent's complete response. |
| **TTS** | Time taken for the agent's response to be converted into speech and start playing. |
| **TTFA** | Time to First Audio: from when the user stops speaking until the agent starts speaking. Shown in red at 1,500 ms or more. |

A `-` means that value wasn't measured for the turn.

### Call Cost

Where the call's credits went, under **Cost Breakdown**. Switch between **Credits** and **Quantity**. The summary shows **Total Credits**, **Duration** and the number of categories shown. In **Credits** view a chart shows the split.

| Category | Details |
|---|---|
| **Transcriber (STT)** | Provider, model and duration |
| **Model (LLM)** | Provider, model, fresh input tokens, cached input tokens, cache write tokens and output tokens |
| **Voice (TTS)** | Provider, model and characters |
| **Structured Output** | Provider, model, input tokens and output tokens |

Click a category to leave it out of the total and the chart, or to add it back. At least one category always stays visible.

---

## Get Call Data From Code

Everything in Call Logs is also available through the [Calls API](/agents/voice-agent/api/calls): list calls, then get one call's transcript, events, structured output, messages, latency, cost and recording.

---

## What's Next

- [Calls API](/agents/voice-agent/api/calls): read and sync call data from your own systems.
- [Privacy](/agents/voice-agent/privacy): choose what is recorded and logged for each call.
- [Testing](/agents/voice-agent/builder/testing): place a test call or use the Playground, then review it here.
- [Structured Outputs](/agents/voice-agent/builder/structured-outputs): define the data extracted from each call.
- [Campaigns](/agents/voice-agent/campaigns/overview): campaigns have their own call log with campaign-specific columns.
