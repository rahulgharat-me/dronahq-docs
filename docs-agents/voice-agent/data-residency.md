---
sidebar_position: 8
title: "Data Residency"
---

# Data Residency

Data residency sets where a voice agent's call data is processed. Every agent starts on **Global**, which can use providers from anywhere. **India** limits the agent to providers that keep data within India.

This page covers how to switch an agent to India, what an India agent can use, and what happens when something it uses isn't allowed.


## Choose a Region

1. Open the voice agent in the builder.
2. In the header, click the region button. It shows **Global** or **India**.
3. In the **Data residency** popover, choose **India** (**Use providers that keep data in India**) or **Global** (**Use providers from anywhere**).
4. If the agent uses something that doesn't keep data in India, the popover lists it with the message **These don't keep data in India, so they'll stop working for this agent. Pick replacements after switching.** Click **Switch to India** to go ahead, or **Cancel**.
5. Replace each listed item, then publish the agent.

Switching changes only the region. The builder doesn't swap models, voices or phone numbers for you.


## What an India Agent Can Use

| Part of the agent | Allowed for India |
|---|---|
| Model | Sarvam, Azure OpenAI, Amazon Bedrock or Vertex AI |
| Transcriber | Deepgram, Sarvam or Soniox |
| Voice | Deepgram, Sarvam, ElevenLabs, Soniox, or Murf on the Falcon 2.1 model |
| Inbound and outbound phone numbers | Indian (`+91`) numbers from Plivo, Vobiz or a SIP trunk |

While the region is **India**:

- The **Model**, **Transcriber** and **Voice** pickers list only the allowed providers. For Murf, only the Falcon 2.1 model is offered.
- In the **Inbound Phone Number** and **Outbound Phone Number** lists, numbers that can't be used are greyed out and marked **not an Indian number** or **carrier not available in India**.
- [Model Presets](/agents/voice-agent/builder/overview#model-presets) that use a provider not allowed for India are turned off. Choose the model, transcriber and voice yourself.

For Indian numbers, see [Vobiz Phone Number](/agents/voice-agent/telephony/phone-numbers/vobiz) and [Plivo Phone Number](/agents/voice-agent/telephony/phone-numbers/plivo).


## When Something Isn't Allowed

An India agent can still have a setting that isn't allowed, for example one chosen before the switch. The builder shows a warning icon next to the region button. Problems with phone numbers also show an icon on the **Inbound Settings** or **Outbound Settings** header. Hover over an icon to see what to change:

| Message | What to do |
|---|---|
| The provider **isn't available for India data residency. Choose another** model, transcriber or voice. | Pick a provider from the table above. |
| Murf **keeps data in India only on** Falcon 2.1. | Switch the voice model to Falcon 2.1. |
| **This number isn't Indian. Use an Indian number starting with +91.** | Replace the number with a `+91` number. |
| The carrier **isn't available for India data residency. Use a number from Plivo, Vobiz or a SIP trunk.** | Replace the number with one from those providers. |

Until every problem is fixed, **Publish** and **Add Version** are turned off. The publish popover says **This agent can't be published for India** and lists each problem. See [India Data Residency](/agents/voice-agent/builder/publish-and-versions#india-data-residency) in Publish and Versions.

A call on an India agent whose model, transcriber or voice isn't allowed is stopped before it connects. The call log shows the end reason `region-blocked`. See [Call Logs](/agents/voice-agent/builder/call-logs#end-reasons).


## What's Next

- [Publish and Versions](/agents/voice-agent/builder/publish-and-versions) — publish the agent once its settings are allowed
- [Vobiz Phone Number](/agents/voice-agent/telephony/phone-numbers/vobiz) — add an Indian number
- [Privacy](/agents/voice-agent/privacy) — the agent's other privacy settings
