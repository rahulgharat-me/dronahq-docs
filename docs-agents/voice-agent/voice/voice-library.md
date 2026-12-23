---
sidebar_position: 8
title: "Voice Library"
---

# Voice Library

You choose an agent's voice in the builder's voice picker. To use a voice that isn't listed, or to clone your own, use the **Voice Library** tab of a provider on the **Voice Models** page.

This page covers finding, previewing, adding and cloning voices. To choose a provider and model, see [Model Selection](/agents/voice-agent/voice/model-selection). To change how the voice sounds, see [Voice Settings](/agents/voice-agent/voice/voice-settings).

## Pick a Voice for an Agent

1. In the builder, click the picker on the **Voice** card. It shows the current model, or **Select a model** when none is set.
2. Choose a provider. **Connected Providers** lists the providers you can use now, on the platform's key or your own. Providers under **Other Providers** need your own key first:
   - **Configure** opens the provider's settings, where you save your key. See [Voice Models](/agents/voice-agent/voice-models).
   - **Upgrade** appears instead when your plan doesn't use your own keys.
3. Choose a model.
4. On the **Voice** tab, click a voice. The **Model Details** tab shows the model's latency, languages and other details.
5. Click **Select Voice**.

Like every builder change, the new voice goes into the agent's draft.

### Find a Voice

| Control | What it does |
|---|---|
| Search | Finds voices by name or voice ID. The box reads `Search voice by name or voice id...`. |
| **Filter voices** | Narrows the list by **Gender**, **Age** and **Accent**, where the provider lists them. **Clear all filters** removes them. |
| **Refresh voices** | Reloads the list. |
| Play | Plays a short sample of the voice. |
| **Copy voice id** | Copies the voice's ID. |
| **Load More** | Shows the next voices. The list loads 30 at a time. |

Voices you cloned are listed under **Cloned Voices**, above **Available Voices**. A clone that the provider is still training can't be selected yet.

For some providers, each model has its own voices, so changing the model changes the list: Deepgram, Fish Audio, Murf AI, Rumik, Sarvam, Smallest AI and Vartaloop.

### Add a Voice by ID

When a provider runs on your own key, the picker can also find voices that aren't in your list yet. This works for **Cartesia**, **ElevenLabs**, **Fish Audio**, **Murf AI**, **60db**, **Soniox** and **Vartaloop**.

1. Type the voice's ID, or its name, in the search box.
2. If nothing in your list matches, the picker searches the provider's own library. Its results appear under the note "These voices aren't in your library yet".
3. Click **Add** next to the voice. The voice is saved to your library and becomes the agent's voice at once, so you don't need to click **Select Voice**.

On the platform's key, voices can't be added by ID.

## The Voice Library Tab

1. In the sidebar, open **Voice** → **Voice Models**.
2. Click a provider that has text-to-speech voices.
3. Open the **Voice Library** tab.

| Part | What it does |
|---|---|
| Search | Finds voices by name. The box reads `Search voices...`. |
| Gender buttons | **All**, then each gender the provider lists. |
| **Model**, **Accent**, **Age**, **Language** | Filters, shown when the provider has values for them. **Model** appears for providers whose models have their own voices. |
| **Refresh voices** | Reloads the list. |
| **Cloned Voices** | The voices you cloned, with their number. Shown while your own key for the provider is saved and switched on. |
| **Available Voices** | The provider's voices and the ones you added. **Load More** shows the next page. |

Playing a sample needs a working key: the platform's, or your own key switched on. Without one, the play button reads "Add your ... API key to preview voices".

The **Clone Voice** and **Add Voice** buttons appear only while your own key for the provider is saved and switched on. See [Save Your Own Key](/agents/voice-agent/voice-models#save-your-own-key).

## Add a Voice From a Provider's Library

**Add Voice** works for **Cartesia**, **ElevenLabs**, **Fish Audio**, **Murf AI**, **60db**, **Navana**, **Soniox** and **Vartaloop**.

1. On the **Voice Library** tab, click **Add Voice**.
2. In **Import Voice From ... Voice Library**, search by voice ID or name.
3. Click **Add** next to the voice. The button changes to **Added**.

The voice is now in your library, and the builder's picker lists it for that provider. For 60db, the search covers the voices in your own 60db workspace.

## Clone a Voice

**Clone Voice** works for **Cartesia**, **ElevenLabs**, **Fish Audio**, **Murf AI**, **60db**, **Sarvam**, **Smallest AI**, **Soniox** and **xAI**. The clone is created in your provider account, with your key.

1. On the **Voice Library** tab, click **Clone Voice**.
2. Enter a **Voice Name**.
3. Under **Audio Sample**, choose **Upload** to pick a file, or **Record** to record in the browser.
4. Fill in the other fields the provider asks for. See the tables below.
5. Click **Clone Voice**.

The new voice appears under **Cloned Voices**. Some providers take a while to finish it. Until then it shows **Training** and can't be selected. If the provider fails to build it, it shows **Failed**: delete it and clone again.

### Form Fields

| Field | Shown for | Notes |
|---|---|---|
| **Voice Name** | All | Required. |
| **Audio Sample** | All | Required. 60db calls it **Audio Samples** and needs several. |
| **Model** | Smallest AI | Required. A clone works only with the model it is made for. |
| **Language** | Cartesia, 60db, Sarvam, Smallest AI, xAI | Required for Cartesia, 60db and Sarvam. Optional for the others. |
| **Gender** | 60db, xAI | Required for 60db: **Male**, **Female** or **Neutral**. Optional for xAI. |
| **Remove background noise** | ElevenLabs | Cleans up the sample before cloning. |
| Labels | ElevenLabs | Pairs such as Language, Gender and Age. Click **Add label** for another pair. Every label needs a value. |
| **Voice Description** | All except Soniox | Optional. Not used for Sarvam. |

### Recording in the Browser

- Recording needs a secure (HTTPS) connection and access to your microphone.
- Click **Start recording**. After a 3-second countdown, speak. **Stop** turns on once the recording is long enough for the provider.
- For best results, avoid long silences, speak at the pace and volume you want the clone to have, and record in a quiet room.
- Unless the table below says otherwise, a recording can be 5 to 30 seconds long.

### Provider Limits

| Provider | Sample | Notes |
|---|---|---|
| Cartesia | One file, up to 10 MB | |
| ElevenLabs | One file, up to 10 MB | |
| Fish Audio | One file, up to 10 MB | The clone can show **Training** for a while. |
| Murf AI | One sample of up to 30 seconds and 40 MB: WAV, MP3, FLAC, ALAW or ULAW, at least 24 kHz | An Enterprise feature that Murf turns on for each workspace. The clone can take a few minutes to appear. Refresh the list to check. |
| 60db | 3 to 10 samples of 10 to 60 seconds each, at least 2 minutes in total: MP3, WAV or FLAC, at least 44.1 kHz, up to 20 MB each | Needs a Pro or Enterprise 60db plan. Processing takes about 10 to 15 minutes. |
| Sarvam | One file, up to 50 MB. Recordings are 5 to 15 seconds | Languages: English, Hindi, Bengali, Gujarati, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil, Telugu and Assamese. |
| Smallest AI | One clip of 5 to 15 seconds, up to 5 MB | |
| Soniox | One clip of up to 2 minutes and 35 MB | Up to 20 cloned voices per Soniox organization. Each name can be used once. |
| xAI | One clip of up to 120 seconds and 10 MB | Only for xAI Enterprise teams. |

:::note Sarvam clones
A Sarvam clone speaks only on Sarvam's `voice-cloning` model, which lists nothing but your cloned voices. Pick that model in the voice picker to use the clone. Until you have a clone, the picker shows "No cloned voices yet" with an **Open Voice Library** button.
:::

## Delete a Voice

1. On the **Voice Library** tab, find the voice under **Cloned Voices**.
2. Click its delete button.
3. In **Delete cloned voice**, click **Delete**. This can't be undone.

Deleting a cloned voice also deletes it in your provider account. For Navana, the delete button is on the voices you added, and it only removes the voice from your library.

Smallest AI clones, and voices you added from other providers' libraries, have no delete button here.

:::warning
A voice you cloned or added with your key belongs to your provider account. An agent that uses it needs your key saved and switched on. When you remove an ElevenLabs or Cartesia key, the voices you added or cloned with it are removed from your library too. See [Voice Models](/agents/voice-agent/voice-models#remove-a-key).
:::

## What's Next

- [Voice Models](/agents/voice-agent/voice-models) — Save your own provider key.
- [Model Selection](/agents/voice-agent/voice/model-selection) — Compare providers and models.
- [Voice Settings](/agents/voice-agent/voice/voice-settings) — Tune speed, volume and other voice settings.
