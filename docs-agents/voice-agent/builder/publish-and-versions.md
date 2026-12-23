---
sidebar_position: 9
title: "Publish and Versions"
---

# Overview

A voice agent has a **draft** and a **published** version. Everything you change in the builder goes into the draft. Calls from your phone numbers, campaigns and the API run the published version, so your edits don't reach callers until you publish them. Each publish saves a numbered version that you can look back at, roll back to, or delete.

## Draft and Published

| Runs the draft | Runs the published version |
|----------------|----------------------------|
| **Playground** in the builder | Inbound calls to the agent's phone numbers |
| **Test Call** in the builder | [Campaigns](/agents/voice-agent/campaigns/quickstart) |
| The API's [test call](/agents/voice-agent/api/dispatch#place-a-test-call) | The [Dispatch API](/agents/voice-agent/api/dispatch), unless you ask it for the draft |
| The Dispatch API with `"agent_version": "draft"` (see [Calling with the draft](/agents/voice-agent/api/dispatch#calling-with-the-draft)) | Web calls from the builder's **Share** link |

Calls that start after you publish use the new version. A call already in progress keeps the settings it started with.

:::warning
An agent that has never been published can't take live calls. Inbound calls, campaign calls and dispatched calls need a published version. Publish at least once before you link the agent to real traffic.
:::

Variables, phone numbers linked in **Call Configuration**, and every other builder setting follow the same rule: a change reaches live calls only after you publish.

## Publish

1. Click **Publish** in the builder header.
2. Pick a **Release type**. Each option shows the version number it will create:

   | Release type | Example, after version 1.2.3 |
   |--------------|------------------------------|
   | Major | 2.0.0 |
   | Minor | 1.3.0 |
   | Patch | 1.2.4 |

   An agent's first version is 1.0.0, 0.1.0 or 0.0.1. Numbers continue from the agent's latest version, whether it was published or only saved with **Add Version**.
3. Check the **Release notes**. They're required, and can be up to 1500 characters.
4. Click **Publish**. When it's done, you'll see **Agent published successfully**.

### Release Notes Written for You

When you open **Publish**, the release notes are drafted for you from what changed since the live version, and a release type is suggested. A line under the notes tells you how they were made:

| Message | What it means |
|---------|---------------|
| Drafted by AI from N changes — review before publishing. | The notes were written by AI from the list of changes. Read them before you publish. |
| Written from the change list (AI unavailable). | AI couldn't write them, so the notes are the plain list of changes. |
| Couldn't write release notes — write them yourself. | No notes could be made. Type your own. |
| No changes since vX — publishing creates an identical version. | The draft matches the live version. Publishing still creates a new version number. |

The notes are Markdown. They show formatted, and you click them to edit. Once you start typing, your text is never replaced by a new draft from AI. The release type you pick yourself is kept too.

### What a Version Contains

A version is a full copy of the agent's draft at the moment you save it: the instructions, first message, model, voice and transcriber with their settings, tools, Call Configuration with its linked phone numbers, Speech Recovery and other conversation settings, the attached knowledge bases and structured outputs, memory, privacy settings, webhook settings, variables and skills.

## Version History

Click **Versioning** in the builder header. The **Version history** list shows **Current live version** at the top, then every version, newest first. Each row shows the version number, a preview of its release notes (hover to read them in full), who saved it and when. The live version is highlighted.

Open a row's **⋯** menu to roll back to it or delete it.

### Add Version

**Versioning** also lets you save a version without publishing it. Pick a **Release type**, write **Release notes**, and click **Add Version**. The version appears in the history, and live calls keep running the current published version.

Use this to keep a checkpoint of work in progress that you may want to return to.

### Rollback

**Rollback** copies a saved version back into the agent's **draft**. It replaces:

- every builder setting stored in that version, and
- the agent's variables.

Any unsaved changes in the draft are lost. Skills are left as they are.

:::warning
Rollback changes the draft only. Live calls keep running the current published version until you **Publish** again. After a rollback, test the draft, then publish it.
:::

A version stores which phone numbers the agent was linked to. If one of those numbers is no longer in your workspace, a message after the rollback tells you so. Pick a number again in **Call Configuration** before you publish.

### Delete

**Delete** removes a version from the history. You can't delete the current live version, so the **Delete** option doesn't appear on its row. To retire it, publish a different version first.

## India Data Residency

The region button in the builder header sets where the agent keeps its data: **Global** (the default) or **India**. When you switch to **India**, the builder lists anything the agent uses that doesn't keep data in India and asks you to confirm. Only the region changes. You then pick replacements yourself.

While an agent's region is **India**, **Publish** and **Add Version** are turned off as long as any of these is true. The publish popover says **This agent can't be published for India** and lists each problem.

| Part of the agent | Allowed for India |
|-------------------|-------------------|
| Model | Sarvam, Azure OpenAI, Amazon Bedrock or Vertex AI |
| Transcriber | Deepgram, Sarvam or Soniox |
| Voice | Deepgram, Sarvam, ElevenLabs, Soniox, or Murf on the Falcon 2.1 model |
| Inbound and outbound phone numbers | Indian (`+91`) numbers from Plivo, Vobiz or a SIP trunk |

The [Model Presets](/agents/voice-agent/builder/overview#model-presets) all use OpenAI, so they are turned off for an India agent. Pick the models yourself.

A call on an India agent whose model, voice or transcriber doesn't keep data in India is also stopped before it connects. See [Data Residency](/agents/voice-agent/data-residency) for the full rules and the messages the builder shows.

## What's Next

- [Testing](/agents/voice-agent/builder/testing) — Try the draft in the Playground or on a test call before you publish.
- [Call Logs](/agents/voice-agent/builder/call-logs) — See the calls each version took.
- [Campaigns Quickstart](/agents/voice-agent/campaigns/quickstart) — Run outbound calls with the published agent.
- [Telephony](/agents/voice-agent/telephony/introduction) — Link phone numbers for inbound and outbound calls.
