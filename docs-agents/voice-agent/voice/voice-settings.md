---
sidebar_position: 7
title: "Voice Settings"
pagination_prev: null
---
import VideoEmbed from "@site/src/components/VideoEmbed";
import Image from "@site/src/components/Image";
import VersionedLink from '@site/src/components/VersionedLink';
import ArrowRight from '@site/static/icons/arrow_right.svg';
import Thumbnail from '@site/src/components/Thumbnail';

# Overview

Once a Model is selected, the **Voice Settings** panel opens for that model. This document covers the settings available in this panel and what each one controls.

<figure align ="center">
  <Thumbnail src="/img/agent-voice/voice-settings.png" alt="Voice Settings" />
  <figcaption align ="center"><i>Voice Settings</i></figcaption>
</figure>

:::info
The Voice Settings panel changes depending on the model selected. Not every setting below is available on every model, the panel only shows the controls that the selected model's provider actually supports, so two models can show different settings.
:::

## 1. Basic Settings

| Setting | Description |
|---------|-------------|
| Speed | Controls how fast or slow the voice speaks. |
| Volume | Controls the loudness of the generated audio. |
| Emotion | Selects the emotional tone the voice should speak with (e.g. neutral, happy, sad). |
| Prosody | Adds natural rhythm, tone, and emotion to the voice, varying pace and pitch so it sounds expressive instead of monotone, where the voice supports it. On by default. |
| Voice gender | Tells the agent the gender of the selected voice, so it words its replies to match. Options: **Auto (infer from persona)**, **Male**, **Female**. |
| Primary language | The language the agent starts the call in, before the caller has said anything: the greeting, the inactivity check-in, and the closing line. Once the caller speaks, the agent follows their language. Shown only when the agent has more than one language selected. |

Unlike the other settings on this page, **Prosody** and **Voice gender** appear for every model.

### Ambiance

Background sound and noise settings for natural-sounding calls.

| Setting | Description |
|---------|-------------|
| Background Sound | Plays a sound behind the agent's voice for the whole call: **Off**, **Custom URL**, **Office Ambience**, **Cafe**, **City Ambience**, **Forest Ambience**, or **Hold Music**. **Custom URL** plays an audio file from a URL you enter. Use the play button next to the dropdown to preview the sound. |
| Background Volume | Controls the loudness of the selected background sound. |
| Mic Noise | Toggles simulated microphone noise for added realism. |

## 2. Advanced Settings

| Setting | Description |
|---------|-------------|
| Stability | Controls how consistent the voice sounds across generations — lower values allow more expressive variation, higher values keep delivery steady. |
| Clarity + Similarity | Controls how closely the output matches the reference voice's tone and clarity. |
| Style Exaggeration | Controls how strongly the voice's natural speaking style/mannerisms are exaggerated. |
| Text Normalization | Controls how numbers, dates, and other non-standard text are converted to spoken form (e.g. Auto, On, Off). |
| Speaker Boost | Boosts similarity to the target speaker at the cost of some processing overhead. |

### Format Plan

Text normalization rules applied to LLM output before TTS.

| Setting | Description |
|---------|-------------|
| Text Replacements | A list of custom find-and-replace rules applied to text before it's sent to the model (e.g. expanding abbreviations, correcting pronunciations). |
| Num To Digit Cutoff | The number length threshold above which numbers are spoken digit-by-digit instead of as a whole number. |

### Chunk Plan

Token batching for low-latency streaming.

| Setting | Description |
|---------|-------------|
| Min Characters | The minimum number of characters buffered before a chunk of text is sent to the model for synthesis. |
| Punctuation Boundaries | The punctuation marks (e.g. `.`, `!`, `?`, `,`, `;`, `:`) that are treated as valid points to break text into chunks. |
| Buffer Type | The buffering strategy used to decide when a chunk is flushed for synthesis (e.g. Fixed). |
| Buffer Seconds | The maximum time a chunk is held in the buffer before being flushed for synthesis, regardless of character count. |

