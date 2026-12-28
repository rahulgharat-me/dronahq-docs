---
sidebar_position: 1
title: "Builder Overview"
---

# Overview

The builder is where you set up a voice agent: its instructions, the models it uses, how it opens the call, and how it behaves while the call is running. Everything you change in the builder goes into the agent's **draft**. Phone numbers, campaigns and the API run the **published** version, so publish once the draft is ready. See [Publish and Versions](/agents/voice-agent/builder/publish-and-versions).

## Create a Voice Agent

1. In the sidebar, open **Voice** → **Agents**.
2. Click **Add Voice Agent**. If you are inside a folder, the agent is created in that folder.
3. The new agent, named **New Voice Agent**, opens in the builder in a new browser tab.

A new agent starts with these settings:

| Setting | Starts as |
|---------|-----------|
| Model | OpenAI GPT-4o mini |
| Transcriber | Deepgram Flux General (EN) |
| Voice | ElevenLabs Eleven Turbo v2.5 |
| Language | English |
| Timezone | Asia/Calcutta (UTC+5:30) |
| First Message Mode | Agent speaks first, with a dynamic message |
| Instructions | A general-purpose starting prompt you replace with your own |

## Builder Layout

| Area | What's there |
|------|--------------|
| Header | The agent's name, **Versioning**, the [data residency](/agents/voice-agent/data-residency) region (**Global** or **India**), **Share** and **Publish**. |
| Left side | **Model Presets** with the model, transcriber and voice pickers, then **Language**, **Timezone** and **First Message Mode**, then the **Instructions** editor. |
| Right side | Settings panels: **Tools**, **Knowledge Base**, **Memory**, **Variables**, **Voice Settings**, **Transcriber Settings**, **Speech Recovery**, **Call Configuration**, **Privacy**, **Structured Output**, **Webhook** and **Skills**. |
| Bottom | **Playground**, to talk to the draft from your browser. At the bottom right, **Artisan** opens the [AI assistant](/agents/getting-started/artisan) that changes the agent for you. |

## Instructions

The **Instructions** tab holds the agent's prompt: who it is, what it should do, and how it should speak. The agent follows it for the whole call. **Preview** shows the same text rendered as Markdown, and the editor shows a character count.

To put a value that changes from call to call into the prompt, such as a customer's name or an order number, use a variable placeholder written as `{{variable.NAME}}`. The value is filled in when the call starts. For the phone numbers on the call, use [call details](/agents/voice-agent/builder/variables#call-details) such as `{{call.customer}}`. See [Variables](/agents/voice-agent/builder/variables).

:::warning
Only `{{variable.NAME}}` and the [call details](/agents/voice-agent/builder/variables#call-details) are filled in on a voice call. Other forms, such as `{{customer_name}}` or `{{current_user.name}}`, are left in the text exactly as written.
:::

Along with your instructions, the agent is also given the current date and time in the agent's **Timezone**.

## Model Presets

A preset sets the model, transcriber and voice in one click. Click a preset to switch the agent to its models straight away.

| Preset | Transcriber | Model | Voice | Use it for |
|--------|-------------|-------|-------|------------|
| Balanced | Deepgram Nova 3 | OpenAI GPT-4o | ElevenLabs Eleven Turbo v2.5 | The best overall mix of cost, speed, accuracy and intelligence. |
| High Intelligence | Deepgram Nova 3 | OpenAI GPT-6 Sol | ElevenLabs Eleven Multilingual v2 | Complex, multi-step conversations that need deeper reasoning and more accurate transcription. |
| Ultra Fast | Deepgram Flux General (EN) | OpenAI GPT-4o mini | ElevenLabs Eleven Flash v2.5 | The shortest wait between the caller finishing and the agent replying. Trades some reasoning depth. |
| Cost Saver | Deepgram Nova 2 | OpenAI GPT-4o mini | Not changed | The lowest cost, for high-volume, script-driven calls. |

How presets behave:

- **Settings you tuned are kept.** A preset changes the models, not your tuning. Settings such as temperature or voice speed keep their values wherever the new model has the same setting.
- **Models your plan doesn't include are skipped.** The rest of the preset is applied, and a message names what was skipped.
- **The highlighted preset is the one whose three models match the agent exactly.** If you pick a model yourself and no preset matches, **Balanced** stays highlighted. The three cards always show what the agent really uses.
- **India agents.** When the agent's region is **India**, presets that use a provider that doesn't keep data in India are turned off. All four presets use OpenAI for the model, so for an India agent pick the three models yourself.

Below the preset tabs are three cards, one each for the **Model**, **Transcriber** and **Voice**. Each card has the picker for that model and shows its cost and latency. Use the **$** / **₹** toggle to show costs in US dollars or Indian rupees. A bar above the settings panels adds up the cost per minute of the whole setup, including DronaHQ hosting, and its turn latency.

For voice and transcriber models, see [Voice Model Selection](/agents/voice-agent/voice/model-selection) and [Transcriber Model Selection](/agents/voice-agent/transcriber/model-selection).

### Model Settings

The gear button next to the model picker opens the model settings.

| Setting | What it does | Default and limits |
|---------|--------------|--------------------|
| Temperature | How varied the replies are. Lower values give steadier, more predictable answers. Models that don't accept a temperature ignore it. | 0.7. From 0 to 2, in steps of 0.1. |
| Enable prompt caching | Lets the provider reuse the unchanged start of the prompt from turn to turn, which can lower cost and delay. Used with Anthropic, Amazon Bedrock, OpenAI and Azure OpenAI models. Other providers ignore it. | On. |
| Cache duration | How long a cached prompt is kept. Shown for Anthropic models only. | 1 hour. Choose 5 minutes or 1 hour. |
| Max Output Tokens | The longest reply the model may write in one turn. | 4000. |

## Language and Timezone

| Setting | What it does |
|---------|--------------|
| Language | The languages the agent speaks. The list only offers languages that both the selected transcriber and the selected voice support. With one language, the agent always replies in it, and asks a caller who speaks another language to rephrase. Pick two or more to make the agent multilingual: it replies in the language the caller is speaking. A warning icon marks a language one of the models doesn't support, or a model that can't handle more than one language. When you change a model, languages it doesn't support are removed and a message tells you which. |
| Timezone | Gives the agent the current date and time in this timezone, so it can answer "what day is it?" or understand "tomorrow" correctly. Each timezone in the list shows its UTC offset. |

For a multilingual agent, the language it starts the call in is set by **Primary language** in [Voice Settings](/agents/voice-agent/voice/voice-settings).

## First Message

**First Message Mode** decides who speaks first when the call connects.

### Agent Speaks First

The agent opens the call. This is the default.

| Setting | What it does | Default and limits |
|---------|--------------|--------------------|
| Ignore user speech before welcome message | When on, anything the caller says before or during the greeting is ignored, so the greeting always plays in full. When off, a caller who speaks first cuts the wait short, and if they talk before or over the greeting, the agent drops the greeting and answers them instead. | On. |
| Welcome delay | How long the agent waits after the call connects before it greets the caller. | 0 seconds. From 0 to 30 seconds. |
| Custom message | The agent says exactly the text you enter. You can use `{{variable.NAME}}` placeholders and call details such as `{{call.customer}}`, for example `Hi {{variable.first_name}}, this is Maya from Acme.` | — |
| Dynamic message | The model writes the greeting at the start of each call from your instructions and what it knows at that point, such as the current time and any data your [pre-call webhook](/agents/voice-agent/webhook-reference#your-response) returned. If it can't write one, the agent says the **Custom message** text instead, or "Hello! How can I help you today?" if that is empty. | New agents use **Dynamic message**. |

:::tip
Use **Custom message** when the opening line must be word-for-word the same on every call, for example a required disclosure. Use **Dynamic message** when the greeting should change with the caller or the time of day.
:::

### User Speaks First

The agent stays silent until the caller speaks. To have the agent prompt a caller who stays quiet, turn on **Inactivity Handling** in [Call Configuration](/agents/voice-agent/builder/call-configuration).

## The Rest of the Builder

| Panel | Where it's covered |
|-------|--------------------|
| Variables | [Variables](/agents/voice-agent/builder/variables) |
| Tools | [Tools](/agents/voice-agent/builder/tools): end call, transfer, keypad tones, SMS and tool messages |
| Knowledge Base | [Knowledge Base](/agents/voice-agent/builder/knowledge-base) |
| Structured Output | [Structured Outputs](/agents/voice-agent/builder/structured-outputs) |
| Voice Settings | [Voice Settings](/agents/voice-agent/voice/voice-settings) |
| Transcriber Settings | [Transcriber Settings](/agents/voice-agent/transcriber/transcriber-settings) |
| Speech Recovery and Call Configuration | [Call Configuration](/agents/voice-agent/builder/call-configuration) |
| Privacy | [Privacy](/agents/voice-agent/privacy) |
| Webhook | [Webhook](/agents/voice-agent/webhook) |
| Playground and test calls | [Testing](/agents/voice-agent/builder/testing) |
| Share | [Sharing and Web Calls](/agents/voice-agent/builder/sharing-and-web-calls) |
| Versioning and Publish | [Publish and Versions](/agents/voice-agent/builder/publish-and-versions) |

## What's Next

- [Call Configuration](/agents/voice-agent/builder/call-configuration) — Control silence, interruptions, call length, call endings and speech recovery.
- [Variables](/agents/voice-agent/builder/variables) — Fill in per-call values in the instructions and first message.
- [Testing](/agents/voice-agent/builder/testing) — Talk to your draft before you publish it.
- [Publish and Versions](/agents/voice-agent/builder/publish-and-versions) — Make the draft live and manage versions.
