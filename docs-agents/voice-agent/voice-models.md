---
sidebar_position: 8
title: "Voice Models"
---

# Voice Models

The **Voice Models** page lists the text-to-speech and speech-to-text providers your workspace can use, with their models and voices. It is also where you save your own API key for a provider, so that your agents' calls run on your provider account.

To open it, go to **Voice** → **Voice Models** in the sidebar.

## Provider Lists

The page sorts providers into three lists. **Search Voice Providers** filters them by name.

| List | What it holds |
|---|---|
| **Connected Providers** | Providers you saved your own key for ("Using your own API credentials"). The **Status** column shows **Enabled** or **Disabled**, and the menu at the end of the row switches the key on or off. |
| **Managed Providers** | Providers that are ready to use on the platform's key. On a plan that uses your own keys, you can add your key to one to use it instead. |
| **Available Providers** | Providers that need your own key before an agent can use them. |

A provider marked **Coming Soon** can't be opened yet. A provider marked **Enterprise** needs a plan that uses your own keys.

## Open a Provider

Click a provider to open its panel. The tabs depend on what the provider does and on your plan:

| Tab | Shown | What it shows |
|---|---|---|
| **Connected Accounts** | On plans that use your own keys | The fields for your key, with **Save Configuration** and **Reset**. |
| **Transcriber Models** | Speech-to-text providers | Each model's latency, credits, supported languages, audio encodings, capabilities and notes. |
| **Voice Models** | Text-to-speech providers | Each model's latency, credits, supported languages, output formats and notes. |
| **Voice Library** | Text-to-speech providers | The provider's voices, and the tools to add and clone voices. See [Voice Library](/agents/voice-agent/voice/voice-library). |

On a plan that doesn't use your own keys, a provider that isn't managed shows an **Upgrade** button, which opens your plan page.

## Save Your Own Key

Saving a key needs a plan that uses your own keys.

1. Open **Voice** → **Voice Models**.
2. Click the provider, under **Managed Providers** or **Available Providers**.
3. On the **Connected Accounts** tab, fill in the fields. Required fields are marked with `*`.
4. Click **Save Configuration**.

The key is checked with the provider before it is saved. If the provider refuses it, the field turns red with "Invalid API key for ... Please enter a valid key and try again.", and nothing is saved.

When the key is accepted, you see "Configuration saved successfully". The provider moves to **Connected Providers** with the status **Enabled**.

A saved key isn't shown again: the field reads `--encrypted on server--`. Leave it as it is to keep the key, or type a new one to replace it.

:::note Soniox for India agents
Soniox keys belong to a region. For agents that use Soniox in India, create a project in the India region in the Soniox console and save that project's key. A key from a global project doesn't work for India agents, and voices cloned in it must be cloned again in the India project.
:::

## What Your Key Changes

- **Every agent in the workspace** that uses this provider runs on your key, from its next call. A key isn't tied to one agent.
- **Voice and transcriber:** Deepgram and Sarvam provide both. One key serves both, for agents that use the provider as their voice, their transcriber, or both.
- **Credits:** the part of the call that runs on your key, the voice or the transcriber, uses no credits. The provider bills you for it directly. The rest of the call is charged as usual.
- **Voices:** you can add voices by ID, add voices from the provider's library, and clone voices, for the providers that support it. See [Voice Library](/agents/voice-agent/voice/voice-library).

Without a key of your own, or while yours is switched off, calls use the platform's key for a managed provider. A provider that isn't managed has no key to fall back on, so a call on it fails to start.

## Switch a Key Off or On

1. Under **Connected Providers**, open the menu at the end of the provider's row.
2. Click **Disable** or **Enable**.

You see "... is now Disabled" or "... is now Enabled".

While the key is off, calls use the platform's key if the provider is managed, and fail if it isn't. Voices you cloned or added with the key aren't deleted, but the **Voice Library** tab hides **Cloned Voices**, **Clone Voice** and **Add Voice** until you switch the key back on.

## Remove a Key

1. Click the provider under **Connected Providers**.
2. On the **Connected Accounts** tab, click **Reset**.

The key is removed at once, without a confirmation step. You see "Configuration reset successfully". Calls then use the platform's key if the provider is managed, and fail if it isn't.

:::warning
For **ElevenLabs** and **Cartesia**, removing the key also removes the voices you added or cloned with it from your library. Agents that use one of those voices need a new voice.
:::

## Manage Keys From Code

The [Voice Providers API](/agents/voice-agent/api/voice-providers) lists the same providers and saves, switches and removes the same keys. Its `key_source` field tells you which key a call on a provider would use. See [Which key a call uses](/agents/voice-agent/api/voice-providers#which-key-a-call-uses).

## What's Next

- [Voice Library](/agents/voice-agent/voice/voice-library) — Add, clone and delete voices.
- [Model Selection](/agents/voice-agent/voice/model-selection) — Compare voice providers and models.
- [Voice Providers API](/agents/voice-agent/api/voice-providers) — Manage provider keys from code.
