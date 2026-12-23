---
sidebar_position: 2.5
title: "Models"
pagination_prev: null
---

# Models

Every chat agent runs on a large language model (LLM). You choose the model for each agent in the agent builder and tune how it answers. On the **Models** page, you manage your workspace's own keys for LLM providers.

This page covers choosing a model, the model settings, and using your own provider keys. To manage keys from your own code, see the [LLM Providers API](/agents/voice-agent/api/llm-providers).

## Choose an Agent's Model

1. Open the agent in the agent builder.
2. Above the instructions, click the model next to **Model**.
3. Pick a provider on the left. Providers you can use right away are listed under **Connected Providers**, and the other providers below them.
4. Pick a model. Use **Search models** to find one by name. The details panel shows the model's credit usage, **Context window**, **Output limit**, **Input files** and **Thinking** support.
5. Click **Select Model**.

The models you can pick are the ones listed in the app. A model marked **Deprecated** or **Retiring** still works for now. Hover over the badge to read why, and move your agent to another model.

If a provider shows **Configure** instead of **Select Model**, add your key for it first. If it shows **Upgrade**, the provider needs your own key, and your plan doesn't include that. See [Use Your Own Provider Keys](#use-your-own-provider-keys).

For Azure OpenAI, the app checks that your Azure resource has a deployment for the model you select, and shows a warning if it doesn't.

:::note
Model and setting changes are part of the agent's draft. When you chat with the agent in the builder, it uses your latest changes. Your users, triggers and other agents get them after you [publish the agent](/agents/getting-started/introduction#step-5-publish-your-agent).
:::

## Model Settings

Click the gear icon next to the model to open the settings. Changes are saved as you make them.

| Setting | What it does | Default and limits |
|---------|--------------|--------------------|
| Temperature | Controls how varied the answers are. Lower values make the agent more precise and factual. Higher values make it more creative. | 0.7. From 0 to 2, in steps of 0.1. |
| Recursion Limit | The maximum number of internal steps the agent can take to answer one message, such as model calls and tool calls. If an answer needs more steps, the run stops before it finishes. | 25. From 1 to 200. |
| Enable prompt caching | Reuses the part of the prompt that stays the same (instructions and tools) across messages. This makes replies faster and cheaper. | On |
| Cache duration | Anthropic models only. How long the cached part of the prompt is kept: **5 minutes** or **1 hour**. | 1 hour |
| Max Output Tokens | The longest reply the model can write, in tokens. Leave it at 0 to use the provider's own limit. | 0 |

OpenAI, Google and DeepSeek models cache prompts automatically, so they have no cache duration to set. Other providers don't support prompt caching.

:::warning
A **Temperature** of 0 is currently applied as 0.7. For the most precise answers, use 0.1.
:::

A warning icon next to **Model** means a setting doesn't fit the model you picked. For example, some models don't accept a custom temperature. Keep **Max Output Tokens** at or below the model's **Output limit**.

## Use Your Own Provider Keys

Some providers, such as OpenAI, Anthropic and Google, run on DronaHQ's keys, so you can use their models on every plan. For other providers, you bring your own key. Bringing your own key needs an Enterprise plan. Providers that need your own key show an **Enterprise** tag when your plan isn't Enterprise.

On an Enterprise plan, you can also add your own key for a provider that DronaHQ runs. Your agents then use your key instead of DronaHQ's.

### Which Key an Agent Uses

| Your plan | Your key for the provider | The agent uses |
|-----------|---------------------------|----------------|
| Not Enterprise | Any | DronaHQ's key. Your keys aren't used. |
| Enterprise | Saved and enabled | Your key |
| Enterprise | Not saved, or disabled | DronaHQ's key, if DronaHQ runs that provider. Otherwise the agent can't use that provider's models. |

Model calls that run on your own key don't use AI credits. The provider bills you directly. See [Credit Usage](/agents/getting-started/credit-usage) for everything else.

:::caution The key is the workspace's
A provider key belongs to the whole workspace, not to one agent. Chat agents, voice agents, knowledge-base embeddings and memory, structured outputs, evals and [Artisan](/agents/getting-started/artisan#credits), the agent builder's copilot, all use it wherever they use that provider. A change reaches them within a minute. Check what uses a provider before you change, disable or remove its key.
:::

### Add a Key

1. Click **Models** in the sidebar.
2. Click the provider under **Connected Providers** or **Other Providers**. Providers tagged **Coming Soon** can't be opened yet.
3. On the **Connected Accounts** tab, fill in the provider's fields. Required fields are marked with `*`.
4. Click **Save Configuration**.

For OpenAI, Anthropic, Google, Sarvam and Azure OpenAI, the key is checked with the provider before it is saved. If the provider rejects it, you see **Invalid API key** and nothing is saved.

A saved secret shows as `--encrypted on server--`. To replace it, type the new value and save again.

The **Models** tab of the same panel lists the provider's models.

:::note Sarvam
Sarvam's key is also its speech key for voice agents (text-to-speech and speech-to-text). Changing it in one place changes it in the other.
:::

### Enable, Disable or Remove a Key

Providers that have your own key are listed in the table at the top of the **Models** page, with their **Status**.

- **Disable** or **Enable**: open the row's menu. This switches the key off or on. While your key is disabled, agents use DronaHQ's key for providers that DronaHQ runs. For other providers, the agents can't use their models.
- **Reset**: open the provider and click **Reset** on the **Connected Accounts** tab. This removes your key at once, without a confirmation step.
