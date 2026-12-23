---
sidebar_position: 5
title: "Knowledge Base"
---

# Knowledge Base

Attach knowledge bases to a voice agent so it can answer from your own content during a call. You create knowledge bases and add content on the **Knowledge Base** page; see [Knowledge Base](/agents/getting-started/knowledge-base). This page covers attaching them to a voice agent, the search settings, and what the caller hears while the agent searches.

## Attach a Knowledge Base

1. In the builder, open the **Knowledge Base** section.
2. Click **Add Knowledge**.
3. In **Add Knowledge Base**, select one or more knowledge bases. You can only pick knowledge bases that use the same embedding model; the others can't be selected.
4. Click **Add Knowledge Base**.

To remove a knowledge base from the agent, click its delete icon, then **Yes, I am sure**. The knowledge base itself stays.

These changes go into the agent's draft. Calls to your phone numbers, campaigns and the API use them once you publish the agent. See [Builder Overview](/agents/voice-agent/builder/overview).

## How the Agent Uses It

During a call, the agent searches its knowledge bases when the caller asks about your products, procedures or facts. One search covers every knowledge base on the agent. The agent works by the same rules as a chat agent: it searches before answering from its own knowledge, reuses what it already found earlier in the call, and tells the caller plainly when it doesn't have the information.

## Retrieval Settings

Click the settings (gear) button next to **Add Knowledge**. These settings apply to every knowledge base on the agent and are saved when you close the panel.

| Setting | What it does | Default | Limits |
|---------|--------------|---------|--------|
| Top K Results | How many results one search gives the agent. The agent collects matches from each knowledge base, ranks them all by how well they answer the question, and keeps this many. More results give more context but can add noise and slow down replies. | 7 | 1 or more |
| Retrieval Type | How results are retrieved. Options: **Basic**, **MMR** and **HyDE**. | Basic | |
| Score Threshold | The lowest match score (0 to 1) a chunk needs to be returned. Higher values return fewer, closer matches. | 0.3 | 0 to 1, in steps of 0.1 |

## What the Caller Hears During a Search

Hover over a knowledge base in the list and click its **Tool settings** button (three dots). The settings panel has three parts:

- **Message Configuration**: lines the agent speaks around the search.
- **Background Sound Configuration**: a sound that plays while the search runs.
- **Async Call**: lets the agent keep talking while the search runs.

Your changes save on their own; there is no Save button.

:::note
All knowledge bases on an agent are searched together, so the agent uses one set of these settings. The messages and background sound come from the first knowledge base in the list that has them set. **Async Call** always applies to every knowledge base on the agent.
:::

### Message Configuration

Click **Add Message** and pick the moment the message is for. Each message has a **Message Option**:

- **Default (server will use default message)**: a short built-in line, such as "Let me check that for you."
- **None (no message will be spoken)**: stays silent at that moment.
- **Custom**: speaks the line you type.

| Message | When it's spoken |
|---------|------------------|
| Request Start | As the search starts. |
| Request Complete | After the search returns, just before the agent answers. |
| Request Failed | When the search doesn't finish, for example when it times out. Spoken instead of **Request Complete**. |
| Request Response Delayed | When the search takes longer than **Timing (milliseconds)**, and again each time that interval passes until the search finishes. |

More about each message:

- **Request Start** is set to **Default** when you add it. For the other messages, pick an option; if none is picked, nothing is spoken.
- Even if you add no messages, the agent says a short default line as each search starts. To keep it silent, add **Request Start** and choose **None**.
- **Request Start** has the option **Wait for message to be spoken before triggering tool call**. When it's on, the search starts only after the line has been spoken. When it's off, the line and the search run at the same time, which is faster.
- A **Custom** start line is skipped when the agent has already said a full sentence of its own before searching, unless **Wait for message to be spoken before triggering tool call** is on.
- **Timing (milliseconds)** for **Request Response Delayed** defaults to 5000 (5 seconds). The builder accepts 100 to 120000; values under 500 are treated as 500. A search that finishes sooner never triggers the message.
- If your agent speaks more than one language, it translates **Custom** lines into the caller's language. Until a translation is ready, it speaks the line as you wrote it.

### Background Sound Configuration

| Setting | What it does | Default |
|---------|--------------|---------|
| Background Sound | The sound that loops while the search runs. Options: **None**, **Custom URL**, **Keyboard Typing**, **Keyboard Typing 2**, **Hold Music**, **Office Ambience**, **Cafe**, **City Ambience**, **Forest Ambience**, **Scribbling**, **Mouse Click** and **Page Flip**. Use the play button next to the list to preview it. | None |
| Background Sound URL | Shown for **Custom URL**. A direct link to an audio file (.mp3, .wav or .ogg). Without a URL, no sound plays. | Empty |
| Background Volume | How loud the sound plays, from 0 to 1, in steps of 0.05. | 0.3 |

The sound plays under any message the agent speaks, and stops before the agent gives its answer.

### Async Call

| Setting | What it does | Default |
|---------|--------------|---------|
| Async Call | When off, the agent waits for the search to finish before it replies. When on, the agent keeps talking while the search runs and shares the result when it's ready. Applies to every knowledge base on this agent, since they are searched together. | Off |

When **Async Call** is on:

- **Request Response Delayed** isn't available, since the agent isn't waiting.
- The background sound doesn't play.
- **Request Start** is still spoken as the search starts.

:::warning
Turn on **Async Call** only if the agent can carry on without the search result. Most knowledge base questions need the result to be answered, so keep it off unless you have a reason not to.
:::

## What's Next

- [Knowledge Base](/agents/getting-started/knowledge-base) — Create knowledge bases, add content, and see what each source type supports.
- [Tools](/agents/voice-agent/builder/tools) — Give the agent tools to act during a call.
- [Builder Overview](/agents/voice-agent/builder/overview) — The rest of the voice agent builder.
