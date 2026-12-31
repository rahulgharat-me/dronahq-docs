---
sidebar_position: 0
title: "Voice Agents Overview"
sidebar_label: "Overview"
pagination_prev: null
---

# Voice Agents

A voice agent is an AI agent that talks with people by voice, on phone calls and in the browser. During a call it works in a loop: a **transcriber** turns what the caller says into text, a **language model** decides what to say and which tools to use, and a **voice** speaks the reply. You choose all three in the builder, along with the agent's instructions and how it behaves on a call.

This page walks through the path from a new agent to live calls and links to the page that covers each step.

## How It Fits Together

| Step | What you do | Where it's covered |
|------|-------------|--------------------|
| 1. Create | Make the agent and write its instructions. | [Create a Voice Agent](#create-a-voice-agent) |
| 2. Configure | Pick its models, then add tools, knowledge, variables and call settings. | [Configure the Agent](#configure-the-agent) |
| 3. Test | Talk to the draft in your browser, or have it call your phone. | [Testing](/agents/voice-agent/builder/testing) |
| 4. Publish | Make the draft the version that callers get. | [Draft and Published](#draft-and-published) |
| 5. Connect | Give callers a way to reach it: a phone number, a web page, a campaign or the API. | [Ways to Reach Callers](#ways-to-reach-callers) |
| 6. Review | Read transcripts, recordings and results, or have them sent to your own system. | [After the Call](#after-the-call) |

## Create a Voice Agent

1. In the sidebar, open **Voice** → **Agents**.
2. Click **Add Voice Agent**. The new agent opens in the builder in a new browser tab.
3. Replace the starting **Instructions** with your own: who the agent is, what it should do on the call, and how it should speak.

A new agent starts with a model, a transcriber and a voice already chosen, so you can talk to it straight away. See [Builder Overview](/agents/voice-agent/builder/overview) for the starting settings and the builder layout.

Other ways to create and change agents:

- In the builder, [Artisan](/agents/getting-started/artisan) makes changes for you when you describe them.
- The [Voice Agents API](/agents/voice-agent/api/voice-agents) creates and updates agents from your own system.
- The [Voice MCP](/agents/voice-agent/voice-mcp/overview) lets an AI assistant, such as Claude, manage your agents, phone numbers and calls.

## Configure the Agent

Each part of the builder has its own page.

| Area | What it controls | Page |
|------|------------------|------|
| Models | The language model, transcriber and voice, or a preset that sets all three. | [Model Presets](/agents/voice-agent/builder/overview#model-presets) |
| Voice | The provider, model and voice the agent speaks with, and how it sounds. | [Voice Model Selection](/agents/voice-agent/voice/model-selection), [Voice Library](/agents/voice-agent/voice/voice-library), [Voice Settings](/agents/voice-agent/voice/voice-settings) |
| Transcriber | How the caller's speech is turned into text. | [Transcriber Model Selection](/agents/voice-agent/transcriber/model-selection), [Transcriber Settings](/agents/voice-agent/transcriber/transcriber-settings) |
| Variables | Values that change from call to call, written as `{{variable.NAME}}` in the instructions and greeting. | [Variables](/agents/voice-agent/builder/variables) |
| Tools | Actions during the call: look something up, book a slot, transfer the caller, press keypad keys or send a text. | [Tools](/agents/voice-agent/builder/tools) |
| Knowledge Base | Your own content that the agent searches for answers. | [Knowledge Base](/agents/voice-agent/builder/knowledge-base) |
| Skills | Focused jobs the agent picks from during a call, each with its own tools. | [Skills](/agents/voice-agent/skills) |
| Call Configuration | Silence, interruptions, call length, how calls end, and how the agent recovers when it can't make out the caller. | [Call Configuration](/agents/voice-agent/builder/call-configuration) |
| Structured Outputs | Details pulled out of each call into fixed fields, such as whether an appointment was booked. | [Structured Outputs](/agents/voice-agent/builder/structured-outputs) |
| Webhooks | Calls to your own system before the call starts and after it ends. | [Webhook](/agents/voice-agent/webhook) |
| Privacy | What is recorded, stored and kept for each call. | [Privacy](/agents/voice-agent/privacy) |
| Data residency | Whether the agent may use providers from anywhere, or only providers that keep data in India. | [Data Residency](/agents/voice-agent/data-residency) |

## Draft and Published

Everything you change in the builder goes into the agent's **draft**. The **Playground** and the builder's **Test Call** run the draft, so you can try a change before anyone else hears it. Phone numbers, campaigns and shared pages run the **published** version, and so does the Dispatch API unless you ask it for the draft.

An agent that has never been published can't take live calls. Publish once the draft is ready, and publish again after each change you want callers to get.

See [Testing](/agents/voice-agent/builder/testing#draft-or-published-which-version-runs) for which version each kind of call runs, and [Publish and Versions](/agents/voice-agent/builder/publish-and-versions) for publishing, version numbers and rollback.

## Ways to Reach Callers

### Phone Calls

To make or take phone calls, first add a phone number from Twilio, Plivo, Vobiz or Telnyx, or connect your own SIP trunk, under **Voice** → **Phone Number / SIP**. See [Telephony](/agents/voice-agent/telephony/introduction).

| Call | How it starts | Page |
|------|---------------|------|
| Inbound | Someone dials your number and the agent answers. | [Inbound Calls](/agents/voice-agent/telephony/inbound-calls) |
| Test call | You start one call from the builder to try the draft. | [Testing](/agents/voice-agent/builder/testing) |
| Outbound from your system | Your system asks the API to call one or more numbers, now or at a set time. | [Outbound Call Dispatch](/agents/voice-agent/api/dispatch), [Scheduled Calls](/agents/voice-agent/builder/scheduled-calls) |
| Campaign | The agent works through a contact list, once or on a repeating schedule. | [Campaign Quickstart](/agents/voice-agent/campaigns/quickstart), [Recurring Campaigns](/agents/voice-agent/campaigns/recurring-campaigns) |

:::warning
Inbound calls work on **Plivo** numbers, **Telnyx** numbers and numbers added through [SIP Trunking](/agents/voice-agent/telephony/sip-trunks/receive-calls). Numbers added with your Twilio or Vobiz credentials can place outbound calls only.
:::

Each outbound number also has its own call settings, such as ring time and answering machine detection. See [Call Settings](/agents/voice-agent/telephony/call-settings).

### Web Calls

People can also talk to the agent from a browser, with their microphone and no phone number.

| Option | Who it's for | Page |
|--------|--------------|------|
| Agent page, embed code or voice bubble | Visitors to your website, or the people you invite. Runs the published version. | [Sharing and Web Calls](/agents/voice-agent/builder/sharing-and-web-calls) |
| Web call link | One person, for one call. You create the link with the API, and it expires after 15 minutes. | [Web Call Links](/agents/voice-agent/api/web-call-links) |

### From Your Own Systems

With the API you can create and update agents, place calls, run campaigns, read call results and control live calls. Requests use an [API key](/agents/developer/api-keys). Start with the [Voice Agents API](/agents/voice-agent/api/voice-agents) and the [Outbound Call Dispatch API](/agents/voice-agent/api/dispatch).

## After the Call

| Where | What you get | Page |
|-------|--------------|------|
| Call Logs | The agent's calls, with each call's transcript, recording, events, latency and cost. Calls are kept for 30 days. | [Call Logs](/agents/voice-agent/builder/call-logs) |
| Campaign results | The figures and the call-by-call list for one campaign. | [Campaign Overview](/agents/voice-agent/campaigns/overview) |
| Post-call webhook | The call's details, transcript and structured outputs, sent to your URL when the call ends. | [Webhook](/agents/voice-agent/webhook), [Webhook Payload Reference](/agents/voice-agent/webhook-reference) |
| Call Data API | The same call data as Call Logs, read from your own system. | [Calls](/agents/voice-agent/api/calls) |
| Live Call Control | Act on a call while it is happening: make the agent say a line, hang up, or transfer the caller to a person. | [Live Call Control](/agents/voice-agent/api/live-control) |

## Workspace Settings for Voice

These pages under **Voice** in the sidebar apply to every voice agent in your workspace.

| Page | What it's for | Docs |
|------|---------------|------|
| Phone Number / SIP | Phone numbers and SIP trunks your agents call from and answer on. | [Telephony](/agents/voice-agent/telephony/introduction) |
| Campaigns | Every campaign in the workspace, with its status and controls. | [Managing Campaigns](/agents/voice-agent/campaigns/managing-campaigns) |
| Voice Models | The voice and transcriber providers you can use, and your own provider keys. | [Voice Models](/agents/voice-agent/voice-models) |
| Concurrency Management | How many calls can run at the same time, and how that capacity is shared. | [Concurrency Management](/agents/voice-agent/concurrency) |

## What's Next

- [Builder Overview](/agents/voice-agent/builder/overview) — Set up the agent's instructions, models and first message.
- [Testing](/agents/voice-agent/builder/testing) — Talk to your draft before you publish it.
- [Telephony](/agents/voice-agent/telephony/introduction) — Connect a phone number or SIP trunk.
- [Campaign Quickstart](/agents/voice-agent/campaigns/quickstart) — Call a list of contacts.
