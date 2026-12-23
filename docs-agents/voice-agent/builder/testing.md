---
sidebar_position: 7
title: "Testing"
---

# Testing

You can test a voice agent from the builder in two ways. In the **Playground** you talk to the agent from your browser. With a **Test Call** the agent phones a real number. Both run the agent's **draft**, so you can try a change before you publish it.

---

## Draft or Published: Which Version Runs

The builder saves your edits to the agent's draft automatically as you work. Callers only get your changes after you [publish](/agents/voice-agent/builder/publish-and-versions).

Which version a call runs depends on how the call starts:

| How the call starts | Version it runs |
|---|---|
| **Playground** in the builder | Draft |
| **Test Call** in Call Configuration | Draft |
| Your shared agent page, Embed Code or Voice bubble script ([Sharing and Web Calls](/agents/voice-agent/builder/sharing-and-web-calls)) | Published |
| A caller dials the agent's inbound number | Published |
| [Campaigns](/agents/voice-agent/campaigns/overview) | Published |
| [Outbound Call Dispatch API](/agents/voice-agent/api/dispatch) | Published, unless the request [asks for the draft](/agents/voice-agent/api/dispatch#calling-with-the-draft) |
| [Web call links](/agents/voice-agent/api/web-call-links) | The version chosen when the link was created |

The agent's [variables](/agents/voice-agent/builder/variables) follow the same rule. A draft call uses the draft values, and a published call uses the values from the last publish.

:::tip Hear what your callers hear
To check the published version, open the agent's **Voice Agent URL** from the **Share** panel and talk to it there. That page always runs the published version. If you've made edits since your last publish, they won't be in that call.
:::

---

## Test in the Playground

The Playground is a web call between your browser and the agent.

1. Open the agent in the builder.
2. Click **Playground** at the bottom right of the screen. The playground opens in a panel. Drag its left edge to make it wider. It stays open while you keep editing the agent.
3. Click **Talk to agent**. If your browser asks for the microphone, allow it. The button shows **Connecting...** and then **Waiting for agent...** while the call starts.
4. Talk to the agent. A status line shows what the agent is doing: **Agent is listening. Ask a question.**, **Agent is thinking...** or **Agent is responding...**
5. Click **End Call** to hang up. To start another call, click **New call** at the top of the panel.

:::note
Call transfer isn't supported in web calls, so you can't test a transfer in the Playground.
:::

### Controls During a Call

| Control | What it does |
|---|---|
| Microphone button | Mutes or unmutes your microphone. |
| **Call transcript** button | Shows or hides the transcript next to the call. |
| Call control API button (terminal icon) | Copies ready-made cURL requests, or a Postman collection, for controlling this live call. It also shows the call's `call_id`. See [Live Call Control](/agents/voice-agent/api/live-control). |
| Message count and timer | How many messages have been exchanged and how long the call has run (mm:ss). |
| **End Call** | Hangs up. |

### What You See

**Transcript.** The transcript shows what you said and what the agent said, turn by turn. It opens by itself when the call ends. Before anyone speaks it reads *No messages yet. Start speaking to the agent.*

**Tool calls.** Each tool the agent runs appears in the transcript as its own row, with the tool's name and its status:

| Status | Meaning |
|---|---|
| Spinner | The tool is running. |
| Green check | The tool finished. |
| Red cross | The tool failed. |

Expand a row to see the arguments the agent sent to the tool and the result it got back. This is the quickest way to check that a [tool](/agents/voice-agent/builder/tools) is called at the right moment and with the right values.

**Latency.** The Playground doesn't show response times. A playground call appears in **Call Logs** as a **Web** call, so you can open it there and use the **Latency Summary** tab. See [Call Logs](/agents/voice-agent/builder/call-logs).

### How a Call Ended

When the call ends, the panel shows why:

| Message | Meaning |
|---|---|
| **You ended the call** | You clicked **End Call**. |
| **Agent ended the call** | The agent hung up. |
| **Agent has left the conversation** | The agent left the call. |
| **Connection was interrupted** | The connection to the call dropped. |
| **Call ended due to a provider error** | One of the agent's speech, model or voice providers failed. A notice above the call gives the reason. |
| **Connection lost due to a network issue** | A network error ended the call. |
| **Call has ended** | The call ended for another reason. |

If the call can't start, the panel shows the reason with a **Try Again** button. For example, *Agent is unavailable. Please try again later.* means the agent didn't join in time. If the problem is your microphone, the error shows a microphone icon.

### Good to Know

- **A playground call is a real call.** It uses credits like any other call and it is logged in **Call Logs**.
- **It counts toward your workspace's limit on simultaneous web calls.** Visitors on your shared agent page use the same limit. When the limit is reached, the call doesn't start, and you can try again shortly.

---

## Place a Test Call

A Test Call has the agent phone a real number, so you can hear it over a phone line with your telephony provider. Like the Playground, it runs the **draft**. You don't need to publish first.

### Where to Find It

1. Open the agent and expand **Call Configuration**.
2. Under **Outbound Settings**, pick a number in **Outbound Phone Number**. See [Call Configuration](/agents/voice-agent/builder/call-configuration) for how to add numbers.
3. The **Test Call** field appears under the picked number.

If the agent has more than one outbound number, each one has its own **Test Call** field. The call is placed **from** that number.

### Place the Call

1. Enter the number to call in E.164 format, for example `+14155551234`.
2. Click **Call**.
3. The agent dials out and joins when the person picks up.

The button shows the call's progress:

| Button | Meaning |
|---|---|
| **Call** | Ready to place a call. |
| **Calling…** | The call is being placed. |
| **Ringing…** | The phone is ringing. |
| **Answered** / **Connected** | The call was picked up and is live. |
| **Completed** | The call ended normally. |
| **Disconnected** | The call failed or was hung up. |

While the call is live, hover over the button. It turns into **Disconnect**, and clicking it hangs up.

The builder remembers the last number you entered in this browser, so you don't have to type it again.

### Messages You May See

| Message | What to do |
|---|---|
| *Pick an outbound phone number first* | Choose a number in **Outbound Phone Number**. |
| *Enter the destination in E.164 format (e.g. +14155551234)* | Start with `+` and the country code, with no spaces. |
| *Phone number not found* / *Phone number is not active* | The selected number can't place calls. Check it in your phone numbers. |
| *API concurrency limit reached for this channel…* | Too many test or dispatched calls are running at once. Try again shortly, or raise the **Public API** share in [Concurrency Management](/agents/voice-agent/concurrency#split-capacity-between-channels). |
| *Call not found at the provider — it may not have connected.* | The provider has no record of the call. |
| *Lost contact with the call provider — status unknown.* | The builder couldn't get the call's status from the provider. |

:::warning Test calls are billed
A test call is a real phone call, billed like any other call. It shares your workspace's limit on simultaneous calls with the [Outbound Call Dispatch API](/agents/voice-agent/api/dispatch). When dispatched calls fill that limit, the test call is refused, and you can try again shortly.
:::

:::tip Test calls from code
You can place the same kind of call through the API. See [Place a test call](/agents/voice-agent/api/dispatch#place-a-test-call).
:::

---

## What's Next

- [Publish and Versions](/agents/voice-agent/builder/publish-and-versions): make your tested draft live.
- [Sharing and Web Calls](/agents/voice-agent/builder/sharing-and-web-calls): share the published agent as a link, an embed or a voice bubble.
- [Call Logs](/agents/voice-agent/builder/call-logs): review transcripts, tool calls, latency and cost for every call.
- [Live Call Control](/agents/voice-agent/api/live-control): steer a live call from your own code.
