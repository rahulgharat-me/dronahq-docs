---
sidebar_position: 4
title: "Tools"
---

import Thumbnail from '@site/src/components/Thumbnail';

# Tools

Tools let the agent act during a call: look up an order, book a slot, transfer the caller to a person, or send a text. The agent decides when to use a tool from the tool's description and your instructions, so say in the instructions when each tool should be used.

For the tool types in general, see [Tools Overview](/agents/getting-started/tools-overview).

## Add a Tool

1. In the builder, open the **Tools** panel.
2. Click **Add Tools** and pick a tab.
3. Select the tools to add.

Tools are part of the draft. Publish the agent to use them on live calls. See [Publish and Versions](/agents/voice-agent/builder/publish-and-versions).

| Tab | What it adds |
|-----|--------------|
| Ready Tools | Prebuilt app integrations, such as Gmail, Slack and Google Calendar. |
| Connector Library | Queries on your databases and APIs. |
| Automations | Your DronaHQ automations. |
| Code | A JavaScript, Python or RestAPI tool. |
| MCP | Tools from an MCP server. |
| Inbuilt Skills | Web Search, Google Search, Calculator, Time, Delay, File Parser and URL Parser. |
| Agents | Other agents in your workspace. |
| Voice Tools | Transfer Call, Dynamic Transfer Call, Send DTMF and Send Text. This tab is only in the voice agent builder. |

Fixed values in a tool's fields, such as a REST API tool's URL and headers, can use [variables](/agents/voice-agent/builder/variables) and call details such as `{{call.customer}}`. See [Call Details](/agents/voice-agent/builder/variables#call-details).

## Voice Tools

Voice Tools act on the phone call itself.

| Tool | What it does | Settings |
|------|--------------|----------|
| [Transfer Call](#transfer-call) | Hands the caller over to a phone number or a SIP address you set up. | Destinations, set with **Edit**. |
| [Dynamic Transfer Call](#dynamic-transfer-call) | Hands the caller over to a phone number from the agent's instructions or tools. | Optional caller ID and transfer mode, set with **Edit**. |
| [Send DTMF](#send-dtmf) | Presses keypad keys on the call, for example to get through a phone menu. | None. |
| [Send Text](#send-text) | Sends an SMS during the call. | Optional sender, recipient and message, set with **Edit**. |

<figure>
  <Thumbnail src="/img/agent-voice-tools/add-voice-tools.png" alt="The Voice Tools tab in Add Tools" width='60%'/>
  <figcaption align="center"><i>The Voice Tools tab in Add Tools</i></figcaption>
</figure>

:::info
There is no End Call tool. To let the agent hang up, turn on **Terminate Call** in [Call Configuration](/agents/voice-agent/builder/call-configuration).
:::

## Transfer Call

### Add Destinations

1. Add **Transfer Call** from the **Voice Tools** tab.
2. Click **Edit** on the tool.
3. Click **Add Destination** and choose **Phone Number** or **SIP**.
4. Fill in the fields and pick a **Transfer Mode** under **Transfer Plan**.
5. Save, then publish the agent.

You can add as many destinations as you need. Each one has its own transfer mode.

<figure>
  <Thumbnail src="/img/agent-voice-tools/transfer-call.png" alt="A Transfer Call destination named billing" width='80%'/>
  <figcaption align="center"><i>A destination that hands over with a summary</i></figcaption>
</figure>

| Field | Destination | What it does |
|-------|-------------|--------------|
| Name | Both | The name the agent uses to choose this destination, for example `billing` or `tech_support`. Use 1 to 64 letters, digits, `_` or `-`, with no spaces. Each name must be unique. |
| Phone Number | Phone | The number to transfer to, in E.164 format, for example `+14155551234`. |
| Extension (Optional) | Phone | Digits pressed about two seconds after the destination answers, to get through a phone menu or reach an extension. Only `0`–`9`, `*` and `#` are sent. |
| Caller ID (Optional) | Phone | The number the destination sees as the caller, in E.164 format. On Vobiz, Telnyx and SIP trunk calls, a blank Caller ID uses the agent's own number on the call. Use a number your carrier lets you show as caller ID. |
| SIP URI | SIP | The SIP address to transfer to, such as `sip:user@example.com`. You can add a port, such as `sip:user@example.com:5060`. |

:::warning
The builder only checks that **Name** is filled in. On a call, a destination can't be used if its name has spaces or other characters, its **Caller ID** or **SIP URI** is in the wrong format, its **Message to Operator** is longer than 400 characters, or its **System Message** is longer than 2000 characters. If two destinations have the same name, only the first is used.
:::

### Transfer Modes

| Mode | What happens |
|------|--------------|
| Blind Transfer | The caller is passed straight to the destination and the agent leaves the call. This is the default. |
| Warm Transfer with Message | The destination is dialled. The person who answers hears a short message, then the caller is connected. Set the message in **Message to Operator** (up to 400 characters). The agent can also write its own message for this call, which is used instead. If there is neither, the transfer doesn't happen. |
| Warm Transfer with Summary | Like Warm Transfer with Message, but the person who answers hears a summary of the conversation, up to 400 characters. The agent can write the summary. If it doesn't, one is written from the conversation using the agent's model, guided by **System Message** (up to 2000 characters), or by a default instruction when that is blank. |
| Warm Transfer with TwiML | The person who answers hears your own TwiML, then the caller is connected. Enter inner verbs only, such as `<Say>`, `<Play>` and `<Pause>`, without `<Response>` or `<?xml>`. Up to 600 characters of well-formed XML. |
| Blind Transfer with summary in SIP header | SIP destinations only. A blind transfer that also sends a one- or two-sentence summary, written by the agent, in an `X-Transfer-Summary` SIP header, so the receiving system knows what the call is about. |

### What the Caller Hears

- The agent is instructed to confirm the destination with the caller before it transfers.
- The agent can say a short line first, such as "Connecting you with billing now."
- After the transfer, the agent is no longer on the call.
- If the transfer fails, the agent says "I'm sorry, I wasn't able to complete that transfer. Let's continue — how else can I help?" and the call goes on.

The agent is instructed to transfer only when the caller's request clearly matches a destination name. If the caller asks for a place you haven't set up, it says it can't transfer there and lists the places it can. To transfer to a number the agent looks up during the call, use [Dynamic Transfer Call](#dynamic-transfer-call). Name destinations clearly, and tell the agent in the instructions when to use each one, for example: "If the caller asks about a bill, transfer to `billing`."

:::note
Transfer works on phone calls only. It doesn't work in the **Playground** or other web calls.
:::

### Provider Support

| Mode | Twilio | Plivo | Vobiz | Telnyx | SIP trunk |
|------|--------|-------|-------|--------|-----------|
| Blind Transfer | ✅ | ✅ | ✅ | ✅ | ✅ (SIP REFER) |
| Warm Transfer with Message or Summary, to a phone number | ✅ | ✅ | ✅ | ✅ | Done as a blind transfer |
| Warm Transfer with Message or Summary, to a SIP address | ✅ | ✅ | ✅ | ✅ | Sent in a SIP header, not spoken |
| Warm Transfer with TwiML | ✅ | ✅ | ✅ | ✅ | Done as a blind transfer |
| Blind Transfer with summary in SIP header | ✅ | ✅ | ✅ | ✅ | ✅ |
| Extension | ✅ | ✅ | ✅ | ✅ | Not sent |

- **Plivo, Vobiz and Telnyx with TwiML:** `<Say>`, `<Play>` and `<Pause>` are supported. If the agent may call through Plivo, Vobiz or Telnyx, use only these verbs.
- **SIP trunk with a SIP destination:** Warm Transfer with Message sends the message in an `X-Transfer-Message` header. The summary modes send the summary the agent writes in an `X-Transfer-Summary` header. Headers are cut at 480 characters. Your SIP system can read them to brief whoever answers.

### Set Up Transfers on a SIP Trunk

On SIP trunk calls, the transfer is a SIP REFER, so your carrier must allow it.

| Carrier | What to set |
|---------|-------------|
| Twilio Elastic SIP Trunking | Turn on Call Transfer (SIP REFER) on the trunk, with transfer to PSTN, and to SIP if you transfer to SIP addresses. Allow geo permissions for the destination country, and use UDP. For transfers to phone numbers, set **Caller ID for Transfer Target** to **Transferor** (not Transferee) in the trunk's General settings, and make sure the agent's number is a verified number on the trunk. |
| Plivo Zentrunk | Turn on Call Transfer (SIP REFER). Plivo only allows transfers to E.164 phone numbers through your Zentrunk, not to outside SIP addresses. Check that your outbound profile allows the destination's region. |
| Telnyx | Turn on Call Transfer (SIP REFER) on your SIP Connection, and allow the destination's region in your Outbound Voice Profile. |
| Other carriers | Turn on SIP REFER on the trunk and check that the carrier allows REFER to the destination. Many trunks only allow transfers to phone numbers, not to outside SIP addresses. |

For SIP trunk setup, see [SIP Trunking](/agents/voice-agent/telephony/sip-trunks/introduction).

## Dynamic Transfer Call

Dynamic Transfer Call transfers the caller to a phone number the agent finds during the call. There is no list of destinations to set up.

The number has to come from you: from the agent's instructions, or from the result of one of its tools. For security, the agent never transfers to a number that only the caller gave, even if they insist.

| Use | When |
|-----|------|
| [Transfer Call](#transfer-call) | Callers go to a few fixed places, such as billing or support. Also for SIP addresses, and for extensions except on SIP trunk calls. |
| Dynamic Transfer Call | The right number depends on the caller or the time, such as their account manager, the nearest branch or whoever is on call. |

### Set It Up

1. Add **Dynamic Transfer Call** from the **Voice Tools** tab. It works without any settings.
2. Give the agent the number. Either write it in the instructions, or add a tool that looks it up, such as a CRM or REST API tool.
3. Say in the instructions when to transfer, for example: "Look up the caller's account manager with `get_account_manager`, then transfer the call to the number it returns."
4. Place a [Test Call](/agents/voice-agent/builder/testing#place-a-test-call), then publish the agent.

:::note
Like Transfer Call, it works on phone calls only, not in the **Playground** or other web calls.
:::

### Which Numbers It Can Use

DronaHQ checks where the number came from before every transfer, whatever the caller says.

| The number comes from | Transferred? |
|-----------------------|--------------|
| The instructions of the agent or its skills, including the [variables](/agents/voice-agent/builder/variables) and [data source](/agents/voice-agent/telephony/inbound-calls#look-up-callers-in-your-data) columns used in them | ✅ |
| The result of one of the agent's own tools: Ready Tools, Connector Library, Automations, Code, REST API or MCP, or its knowledge base | ✅ |
| Only the caller, whether they say it or type it on the keypad | ❌ |
| A tool's result, when the call already had that number: the agent had passed it to a tool, or it came in as a [per-call value](/agents/voice-agent/builder/variables#set-a-value-for-each-call) or in the caller's data source row | ❌ |
| Inbuilt Skills, such as Web Search, or another agent | ❌ |

The caller's own number, the agent's own number, and short or emergency numbers are refused too. After a refusal, the agent tells the caller it can't transfer there and the call goes on.

### Settings

Click **Edit** on the tool. Both settings are optional.

<figure>
  <Thumbnail src="/img/agent-voice-tools/dynamic-transfer-call.png" alt="Dynamic Transfer Call settings" width='80%'/>
  <figcaption align="center"><i>Dynamic Transfer Call settings</i></figcaption>
</figure>

| Setting | What it does |
|---------|--------------|
| Caller ID (Optional) | The number the destination sees as the caller, in E.164 format, such as `+14155551234`. Use a number your carrier lets you show. When blank, it depends on the carrier and the call. |
| Transfer Mode | How the call is handed over. The [modes](#transfer-modes) are the same as for Transfer Call, except **Blind Transfer with summary in SIP header**. The default is **Blind Transfer**. |

When the agent's number is on a SIP trunk, every mode is a blind transfer, and the Caller ID is used only on Twilio trunks. The trunk also needs the [carrier settings for transfers](#set-up-transfers-on-a-sip-trunk).

### Tips

- **Write numbers with `+` and the country code**, such as `+14155551234`, in the instructions and in what your tools return.
- **Return the number in a field of its own.** Next to other digits, such as opening hours or a postcode, it may not be recognised.
- **Extensions aren't dialled.** The transfer goes to the main number without the extension. To dial an extension, use [Transfer Call](#transfer-call). Neither tool can dial one on SIP trunk calls.

:::warning
A number counts as yours if it is in the instructions or a tool returns it, even when a caller put it there. Keep fields that callers can fill in, such as form answers, tickets or messages, out of the instructions and out of what your tools return. On an agent with this tool, don't connect your own web search service or a tool that runs code the agent writes.
:::

## Send DTMF

Send DTMF presses keypad keys on the call. Use it when the agent calls a phone menu, or has to enter an extension, a PIN or a confirmation digit. Tell the agent in the instructions which keys to press and when.

- Keys: `0`–`9`, `*`, `#` and `A`–`D`, up to 32 at a time.
- A comma adds a half-second pause on SIP trunk and Telnyx calls. On Plivo and Vobiz calls, commas are dropped and the carrier spaces the digits.
- Send DTMF works on Plivo, Vobiz, Telnyx and SIP trunk calls.

To have the agent hear the keys the caller presses, turn on [Keypad Input](/agents/voice-agent/telephony/call-settings#keypad-input-dtmf) instead.

## Send Text

Send Text sends an SMS while the call is going on, for example a link, an address or an order number that is easier to read than to hear. Describe when to send it in the instructions, for example: "If the caller asks for our address, send it to them by text."

Click **Edit** on the tool to set:

| Setting | What it does | When blank |
|---------|--------------|------------|
| From Phone Number (Optional) | The number the SMS is sent from. Only numbers that can send SMS are listed. | **Use the agent's bound number (default)**: the number the call uses. |
| Recipient Phone Number (Optional) | Who gets the SMS: an E.164 number, or a placeholder such as `{{call.customer}}`. | The person on the call. The agent can send to another number if the caller asks. |
| Message Body (Optional) | The text of the SMS, up to 1,600 characters. Can use placeholders such as `{{variable.NAME}}` and `{{call.agent}}`. | The agent writes the message during the call. |

<figure>
  <Thumbnail src="/img/agent-voice-tools/send-text.png" alt="Send Text settings" width='80%'/>
  <figcaption align="center"><i>Send Text with a fixed recipient and message</i></figcaption>
</figure>

A field you fill in is fixed: the agent can't change it on the call.

SMS is sent through Twilio, Plivo and Telnyx numbers. A Telnyx number needs a Messaging Profile first: see [Turn On SMS](/agents/voice-agent/telephony/phone-numbers/telnyx#turn-on-sms). Vobiz numbers and SIP trunks can't send SMS. On those calls, set **From Phone Number** to a Twilio, Plivo or Telnyx number that can send SMS.

## Tool Settings

For tools you add from the **Ready Tools**, **Connector Library**, **Automations**, **Code**, **MCP** and **Inbuilt Skills** tabs, the ⋮ **Tool settings** button sets what the caller hears while the tool runs, and whether the agent waits for the tool.

### Message Configuration

| Message | When it plays |
|---------|---------------|
| Request Start | When the tool starts. Even if you don't set it, the agent says a short default line, such as "Let me check that for you." Choose **None** to stay silent. |
| Request Complete | When the tool finishes. Silent unless you set it. |
| Request Failed | When the tool fails. Silent unless you set it. |
| Request Response Delayed | When the tool is still running after the **Timing (milliseconds)** you set, and again after each further interval until it finishes. Silent unless you set it. |

For each message, **Message Option** is one of:

- **Default (server will use default message)**: one of several short built-in lines.
- **None (no message will be spoken)**.
- **Custom**: your own text.

| Setting | Applies to | What it does | Default and limits |
|---------|------------|--------------|--------------------|
| Timing (milliseconds) | Request Response Delayed | How long to wait before the message, and between repeats. A tool that finishes within the first interval never triggers it, and repeats are never faster than the message can be spoken. | 5000. From 100 to 120000. On calls, values below 500 are treated as 500. |
| Wait for message to be spoken before triggering tool call | Request Start | When on, the tool starts only after the message has been spoken. When off, the tool starts at once while the message plays. | Off. |

- When the agent runs several tools at once, only one start message plays.
- A **Custom** start message is skipped if the agent has just said a full sentence (more than 60 characters) before the tool, unless **Wait for message to be spoken before triggering tool call** is on. **Default** start messages are not skipped this way.

### Background Sound Configuration

A sound that loops while the tool runs, so the caller doesn't hear silence.

| Setting | What it does | Default |
|---------|--------------|---------|
| Background Sound | **None**, **Custom URL**, **Keyboard Typing**, **Keyboard Typing 2**, **Hold Music**, **Office Ambience**, **Cafe**, **City Ambience**, **Forest Ambience**, **Scribbling**, **Mouse Click** or **Page Flip**. | None |
| Background Sound URL | For **Custom URL**: a direct link to an `.mp3`, `.wav` or `.ogg` file. With no link, no sound plays. | — |
| Background Volume | From 0 to 1. | 0.3 |

When several tools run at once, the first tool's sound is used.

### Async Call

With **Async Call** on, the agent keeps talking while the tool runs and shares the result when it's ready. With it off, the agent waits for the tool to finish before it replies. It is off by default.

Don't use it for a tool whose result the agent needs to answer, or that another tool depends on. While **Async Call** is on, **Request Response Delayed** isn't available and the background sound doesn't play. Voice Tools don't have this option.

## What's Next

- [Variables](/agents/voice-agent/builder/variables) — Use saved and per-call values in tool fields.
- [Call Configuration](/agents/voice-agent/builder/call-configuration) — Let the agent end the call with **Terminate Call**.
- [Testing](/agents/voice-agent/builder/testing) — Try your tools before you publish.
- [Telephony](/agents/voice-agent/telephony/introduction) — Compare what each provider supports.
