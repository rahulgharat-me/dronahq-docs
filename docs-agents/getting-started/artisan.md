---
sidebar_position: 2.5
title: "Artisan"
---

# Artisan

Artisan is the AI assistant in the agent builder. You tell it what the agent should do in plain language. Artisan plans the changes, shows you a summary, and saves them when you approve. It works in both the chat agent builder and the voice agent builder.

## Where to Find It

- **On the Agents page.** The **Meet Artisan: Your AI agent architect.** box sits at the top of the **Agents** page. Describe the agent you want, or pick one of the suggestions, and send it. A new chat agent is created and opens in the builder in a new tab, with the Artisan panel open and your request already sent.
- **In the builder.** Click the **Artisan** button at the bottom right of the chat or voice agent builder. The panel opens next to the builder, so you can watch the changes land.
- **From a widget or code tool.** In the chat agent builder, the widget editor and the code tool editor have an **Edit with Artisan** button. It opens Artisan with that widget or code tool already selected.

## Conversations

Each agent has its own Artisan conversations.

- Click **+** in the panel header to start a new conversation.
- Click the history button to open **Conversation History**. From there you can open, rename or delete an earlier conversation.

The history belongs to the agent and the workspace, so teammates who open the same agent see the same conversations.

## Attach Files

You can attach up to 5 files to a message.

| File type | Formats | Size limit |
|-----------|---------|------------|
| Images | PNG, JPEG, SVG, WEBP, ICO | 1 MB each |
| Documents | PDF, DOC, DOCX, XLS, XLSX, TXT, MD | 25 MB each |

Use attachments to give Artisan context. For example, attach a screenshot and ask for a widget that looks like it, or attach a document and ask Artisan to add it to the agent's knowledge base.

In the chat agent builder, you can also point Artisan at an existing widget or code tool. Type `@widgets/` or `@codetools/` in the message box and pick one from the list.

## How Changes Are Saved

1. Describe what you want, for example "Add a tool that looks up orders in Shopify and update the instructions to use it."
2. Artisan works out a plan and prepares the changes.
3. Artisan shows a summary card that lists every change, grouped by area, such as instructions, tools, triggers or knowledge base.
4. Click **Approve** to save the changes, or **Reject** to discard them. After you reject, tell Artisan what to do instead.
5. After saving, the card suggests what to do next, such as **Try in Playground**, or going to **Triggers** or **Widgets** when the change needs more setup there.

Artisan skips the summary card in two cases:

- When it builds a brand-new agent that has no instructions or tools yet.
- In the voice builder, when the only change is assigning a phone number to the agent.

Artisan saves to the agent you are editing, the same as a change you make by hand. It creates a version, publishes or rolls back only when you ask it to. Rolling back replaces the current draft with the version you choose. The published version stays live.

:::tip
Artisan adds webhooks, variables and integrations only when you name them. If you want one, say so in your request.
:::

## What Artisan Can Change in a Chat Agent

| Area | What you can ask for |
|------|----------------------|
| Instructions | Write, rewrite or extend the agent's instructions. |
| Tools | Add or remove tools, set whether each user signs in with their own account, ask the user to confirm before a tool runs, and reshape a tool's response before the agent sees it. |
| Code tools | Create or edit a Python or JavaScript code tool. |
| Triggers | Add or remove triggers. Scheduler triggers and Ready Triggers are added switched off. Check them in **Triggers** and turn them on. |
| Knowledge base | Create a knowledge base, attach or detach one, add text, Q&A or file sources, and change retrieval settings. Artisan can't delete a knowledge base or add a website. |
| Memory | Change the agent's memory settings. |
| Model | Change the model and settings such as temperature and maximum tokens. |
| Chat interface | Change how the agent's chat window looks and behaves. |
| Widgets | Create a widget from a description or a screenshot, or edit an existing one. |
| Artifacts | Add or remove artifacts. |
| Versions | Create a version, publish, or roll back the draft. |
| Troubleshooting | Ask why the agent did something. Artisan reads the agent's recent runs and suggests fixes. |

See [Instructions](/agents/getting-started/instruction), [Tools](/agents/getting-started/tools-overview), [Triggers](/agents/triggers/introduction), [Knowledge Base](/agents/getting-started/knowledge-base), [Memory](/agents/getting-started/memory), [Chat Interface](/agents/getting-started/chat-interface), [Widgets](/agents/widgets/introduction) and [Artifacts](/agents/getting-started/artifacts) for what each setting does.

## What Artisan Can Change in a Voice Agent

| Area | What you can ask for |
|------|----------------------|
| Instructions | Write, rewrite or extend the agent's instructions. |
| Voice, transcriber and model | Pick a different voice, transcriber or model, or change their settings. |
| Call behavior | The first message, who speaks first, the language, the time zone and the message at the end of a call. |
| Conversation settings | What happens when the caller goes quiet, when the call ends, the maximum call length, and how the agent handles interruptions. |
| Skills | Add or change the agent's skills. |
| Tools | Add, remove or configure tools, including what the agent says while a tool runs and the background sound. Set up call transfer, sending a text message and sending keypad tones. |
| Phone numbers | Assign one of your numbers to the agent for inbound or outbound calls. |
| Outbound call settings | Voicemail detection, ring timeout and other outbound settings. These always appear on the summary card. |
| Inbound data source | Look up caller data in a Google Sheet or through an API. A CSV file or an API token is entered in the builder, never in the Artisan chat. |
| Knowledge base | Create, attach or detach a knowledge base, add text, Q&A, website pages or an attached file, and change retrieval settings. Website pages use credits for each page fetched. |
| Webhooks | Set up pre-call and post-call webhooks. Artisan asks you for the URL. |
| Variables | Add variables to use as `{{variable.NAME}}`. Artisan never shows a variable's value back to you. |
| Structured outputs | Create or change structured outputs. When you start from a built-in template, Artisan makes your own copy and leaves the template as it is. |
| Privacy | Change the agent's privacy settings. |
| Versions | Create a version, publish, or roll back the draft. |

See the [voice agent builder overview](/agents/voice-agent/builder/overview) for where each setting lives in the builder.

## Analyze Voice Calls

Artisan can review calls your voice agent has made or taken and suggest improvements.

1. Open **Call Logs** for the agent.
2. In the row of the call you want to review, open the **⋯** menu and click **Copy Call ID**.
3. Paste the Call ID into Artisan and ask it to analyze the call.

The report looks at seven things: language, response length, whether the goal was reached, data capture, how skills ran, turn-taking, and tone. It ends with suggested changes. Nothing is changed until you ask Artisan to apply a suggestion.

You can paste up to 5 Call IDs in one message to get a single report across those calls. You can also ask direct questions about a call, such as what the caller asked for. Artisan always needs the Call ID. It does not pick calls on its own.

See [Call Logs](/agents/voice-agent/builder/call-logs) for more about the call list.

## Credits

Artisan's own AI use is charged to your workspace's credits. In the chat agent builder, Artisan stops and asks you to add credits when your balance runs out. See [Billing & Usage](/agents/workspace/billing) to check your balance or buy credits.
