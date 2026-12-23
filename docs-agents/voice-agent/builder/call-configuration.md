---
sidebar_position: 3
title: "Call Configuration"
---

# Overview

These settings control how the agent behaves while a call is running: what it does when the caller goes quiet, when it ends the call, how long a call may last, when the caller can cut in, and how it recovers when it can't make out what the caller said.

They live in two panels on the right side of the builder:

- **Call Configuration**, which holds **Inbound Settings**, **Outbound Settings** and **Conversation Settings**.
- **Speech Recovery**.

Like every builder setting, changes go into the agent's draft. Live calls use them after you [publish](/agents/voice-agent/builder/publish-and-versions).

## Inbound and Outbound Settings

**Inbound Settings** links the phone number callers dial to reach this agent. **Outbound Settings** sets the default number the agent calls from and lets you place a test call. Phone numbers and their providers are covered in [Telephony](/agents/voice-agent/telephony/introduction). Test calls are covered in [Testing](/agents/voice-agent/builder/testing).

- [Inbound Calls](/agents/voice-agent/telephony/inbound-calls) covers connecting a number, what callers hear when no agent answers, and looking callers up in your own data.
- [Call Settings](/agents/voice-agent/telephony/call-settings) covers each outbound number's **Advance** settings: ring time, answering machine detection, pre-connect audio and keypad input.

## Conversation Settings

### Inactivity Handling

Turn on **Inactivity Handling** to check in with a caller who goes quiet.

| Setting | What it does | Default and limits |
|---------|--------------|--------------------|
| Idle Time (seconds) | How long the caller can stay silent before the agent speaks. The clock starts once the agent has finished speaking, so time spent on the agent's own reply doesn't count. | 10 seconds. At least 1 second. |
| Message | What the agent says when the idle time runs out, for example "Are you still there?". Required when Inactivity Handling is on. | — |
| Retry Attempts | How many times the agent says the message before it gives up. | 1. From 1 to 3. |

How it plays out:

1. The caller is silent for the idle time, so the agent says the message. The caller can talk over it.
2. This repeats until the retry attempts are used up.
3. If the caller is still silent after one more idle period:
   - With **Terminate Call** on, the agent says the **Termination Message** and hangs up.
   - With **Terminate Call** off, the agent stays on the line and waits. As soon as the caller speaks again, the retry attempts are restored.

The message appears in the call transcript, and the agent treats the caller's next words as a reply to it. On a multilingual agent, the message is spoken in the caller's language when a translation is available.

:::tip
Inactivity Handling also covers calls where the caller is meant to speak first. With **User speaks first** as the [First Message Mode](/agents/voice-agent/builder/overview#first-message), the idle clock starts once the call is connected, so a caller who says nothing is prompted.
:::

### Terminate Call

Turn on **Terminate Call** to let the agent decide when the conversation is over and hang up by itself. It works even if the agent has no other tools.

| Setting | What it does | Default |
|---------|--------------|---------|
| Custom Instruction | Tells the agent when to end the call, in plain language. If you clear the field, the default instruction comes back. | "End the call once the conversation has reached its natural conclusion and the caller has confirmed they need nothing further — for example they say goodbye, ask to hang up, or explicitly confirm they are done. Do not end the call while the caller still has an open question or request." |
| Termination Message | The last thing the agent says before it hangs up. While Terminate Call is on, the agent always says exactly this line when it ends a call. | "Thank you for your time. Goodbye." |

:::warning
If you clear **Termination Message** and leave it empty, the agent hangs up without saying anything. The default line is not used in its place.
:::

The Termination Message is also the goodbye when Inactivity Handling runs out of retry attempts or the Total Call Timeout is reached. On a multilingual agent, it is spoken in the caller's language when a translation is available.

### Total Call Timeout

**Total Call Timeout (seconds)** is the longest a call can last. It is counted from the moment the call starts, so it matches the duration shown in [Call Logs](/agents/voice-agent/builder/call-logs). When it is reached, the call ends automatically and is logged as having reached its maximum duration. If **Terminate Call** is on, the agent says the Termination Message first.

| Default | Limits |
|---------|--------|
| 900 seconds (15 minutes) | From 30 seconds to 3600 seconds (1 hour). The slider moves in steps of 30 seconds. |

The timeout always applies. Set it high enough for your longest normal call.

### Enable Interrupt

**Enable Interrupt** lets the caller cut in while the agent is speaking. The agent stops and listens. It is on by default. When it is off, the agent always finishes its reply before it listens.

| Setting | What it does | Default and limits |
|---------|--------------|--------------------|
| Minimum Duration (seconds) | How long the caller must keep speaking before it counts as an interruption. Filters out coughs, breaths and short noises. Between 0.8 and 1.2 seconds is a good range. | 1 second. From 0 to 10, in steps of 0.1. |
| Minimum Words | How many words the caller must say before it counts as an interruption. Filters out one-word acknowledgements like "ok". Set 0 to use the duration alone. | 3. From 0 to 5. |
| Backchannel Phrases | Phrases that never interrupt the agent, even when they pass the checks above, such as `haan`, `theek hai` or `okay`. Type a phrase and press Enter or click Add. | None. |
| Interrupt Cooldown (seconds) | After the caller interrupts, further interruptions are ignored for this long, so the agent can get its new reply out. Set 0 to turn it off. | 3 seconds. From 0 to 30, in steps of 0.5. |

How Backchannel Phrases are matched:

- The caller's whole utterance must be one of the phrases. "okay" matches the phrase `okay`, but "okay, but what about the price" doesn't.
- Upper and lower case, and punctuation at the end, are ignored.
- A backchannel phrase only stops an interruption. If the caller says one while the agent is silent, the agent replies to it as usual.

## Speech Recovery

Speech Recovery has the agent ask again when it can't make out what the caller said, instead of guessing. It is off by default. The panel header shows whether it's **Enabled** or **Disabled**.

Turn on **Enable speech recovery**, then pick at least one trigger under **Trigger on**.

### Triggers

| Trigger | When it fires | Works with |
|---------|---------------|------------|
| Low-confidence transcription | The caller said something, but the transcriber isn't confident about the words. | Deepgram transcribers only |
| Empty / no speech detected | The caller made a sound, such as a cough or background noise, but no words came through. | All transcribers |
| Background noise / breaking audio | The line is weak or cutting in and out. The agent asks the caller to speak up or move somewhere with better signal. | Deepgram transcribers only |
| Partial / cut-off utterance | The caller was cut off before finishing. The model judges this against what it just asked, so a short answer like "yes" or a pincode still counts as complete. | All transcribers and languages |
| Input comprehension | The model decides the turn didn't come through as meant: it couldn't make it out at all, or one detail is missing. | All transcribers |

Triggers that only work with Deepgram are hidden and switched off when the agent uses another transcriber. For complete silence, where the caller says nothing at all, use [Inactivity Handling](#inactivity-handling).

#### Confidence Band

**Low-confidence transcription** has a **Confidence band** slider with three zones:

| Zone | What the agent does |
|------|---------------------|
| Ignore (below the floor) | The turn is dropped. |
| Ask again (between the floor and the ceiling) | The agent asks the caller to repeat. |
| Accept (at or above the ceiling) | The agent answers as normal. |

You set the floor with the slider. It starts at 0.25. The ceiling is the confidence threshold set on the transcriber in [Transcriber Settings](/agents/voice-agent/transcriber/transcriber-settings). If the transcriber has no threshold, the ceiling is 1.00, so every turn below 1.00 that is above the floor gets a retry.

### What the Agent Says

| Setting | What it does | Default and limits |
|---------|--------------|--------------------|
| Max retries | The most times in a row the agent asks the caller to repeat. The count goes back to zero as soon as the caller comes through clearly. | 2. From 1 to 5. |
| Retry lines | One tab per trigger you turned on, with one box per retry. The first retry uses the first line, the second retry the second line, and so on. Each trigger starts with ready-made lines. **Reset** puts them back. | — |
| Cooldown after max retries | After the retries run out, Speech Recovery stays off for this many seconds, so it can't loop. During that time the agent answers with whatever it heard. The full time always runs. Set 0 for no cooldown. It doesn't apply when the call is ended. | 10 seconds. Up to 30 seconds. |
| Localize to caller's language | The agent asks again in whatever language the caller is speaking. | On. |

:::warning
Variables are not filled in in Speech Recovery lines or in the **Closing message**. A `{{variable.NAME}}` placeholder is spoken as written.
:::

#### Input Comprehension Lines

**Input comprehension** has three tabs of its own, each with its own rules for the words in square brackets:

| Tab | Used when | Brackets |
|-----|-----------|----------|
| Unclear | The agent couldn't make out the turn at all. Each retry uses the next line down the list. | Keep the **Retry 1** line plain, with no brackets. From **Retry 2** on, describe what belongs in the brackets, for example `[restate as a yes/no question]`, and the agent fills it in from its own last question, in the caller's language. |
| Half heard | Everything came through except one detail. The agent confirms what it heard and asks for the missing part. | Only two brackets work: `[heard]` for the part that came through and `[missing]` for the detail to ask again. `[understood]` and `[missing detail]` are also accepted. Any other bracket makes the agent fall back to a plain request to repeat. |
| Out of scope | The agent understood the caller, but the request has nothing to do with its job. | Only `[scope]` works. The agent replaces it with what it can actually help with. Keep the label `[scope]` in English. This line is guidance: the agent uses it to word its own answer rather than reading it out, and it has no retries or cooldown. |

### After Max Retries

Choose what happens when the caller still can't be understood after the last retry:

| Option | What happens |
|--------|--------------|
| Proceed with best-guess transcript | The agent takes its best reading of what the caller says next and carries on. This is the default. It's the fastest route, but the agent may act on a misheard request. |
| End call politely | If the turn after the last retry also fails, the agent says a sign-off and hangs up. |

**Closing message** appears when you choose **End call politely**. It's what the agent says before it hangs up. Leave it blank to use the default: "Sorry, I still can't hear you. We'll connect with you again later. Goodbye."

## What's Next

- [Tools](/agents/voice-agent/builder/tools) — Add end call, transfer, keypad and SMS actions to the agent.
- [Transcriber Settings](/agents/voice-agent/transcriber/transcriber-settings) — Set the confidence threshold and other transcriber options.
- [Testing](/agents/voice-agent/builder/testing) — Try these settings on a test call before you publish.
- [Publish and Versions](/agents/voice-agent/builder/publish-and-versions) — Make your changes live.
