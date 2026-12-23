---
sidebar_position: 7
title: "Webhook"
pagination_prev: null
---
import VideoEmbed from "@site/src/components/VideoEmbed";
import Image from "@site/src/components/Image";
import VersionedLink from '@site/src/components/VersionedLink';
import ArrowRight from '@site/static/icons/arrow_right.svg';
import Thumbnail from '@site/src/components/Thumbnail';

# Overview

Webhooks are HTTP callbacks that let a Voice Agent talk to your own systems in real time. Instead of the agent living in isolation, it can reach out at key moments in the call — right at the start, and right at the end, to pull in context or hand off data, without you having to maintain any persistent connection.

DronaHQ Voice Agents support two webhooks per agent:

- **Pre-Webhook**: fired before the call starts.
- **Post-Webhook**: fired after the call ends.

## Pre-Webhook

The Pre-Webhook fires the moment a call is initiated — before the agent speaks its first word. This is what lets a voice agent sound like it "already knows" the caller, instead of starting from a blank slate.

A common use of this is pointing the Pre-Webhook URL at a knowledge base or CRM lookup endpoint. Since it runs before the conversation begins, whatever it returns can be used to build context, customer name, account history, open tickets, prior orders, that the agent uses to shape its greeting and every response after it. In effect, the Pre-Webhook is how you hand the agent its briefing before it picks up the call.

<figure align ="center">
  <Thumbnail src="/img/agent-voice-webhook/pre-webhook.png" alt="Configure Pre-webhook" width="400px" />
  <figcaption align ="center"><i>Configure Pre-webhook </i></figcaption>
</figure>

### Pre-Webhook Settings

| Field | Description |
|-------|-------------|
| **URL (GET)** | The endpoint the platform calls when the call is initiated, to fetch context before the agent starts speaking. A query string in it (`?plan=gold`) moves to **Query Params**: at once when you paste the URL, or when you leave the field after typing it. |
| **Query Params** | Key-value pairs appended to the URL as query parameters, used to pass identifiers (e.g. caller ID, phone number) to your endpoint. A parameter moved from the URL replaces one of the same name. |
| **Headers** | Key-value pairs sent as HTTP headers with the request, typically used for authentication or content-type. |
| **Timeout (ms)** | The maximum time the platform waits for a response before giving up on the request. |
| **Retry Attempts** | The number of tries in total, the first one included. `0` and `1` both send one request. |

## Post-Webhook

The Post-Webhook fires after the call ends. This is where call data flows out to the rest of your stack, a CRM to log the interaction, a database to store the transcript, or an analytics platform to track outcomes. Since it runs after the call is already complete, it's built to carry a full payload rather than just a lookup key.

The Post-Webhook also fires for calls that never connected, such as a call that was not answered, was busy, or failed to dial. That request has the same keys, with the call's details and end reason filled in, while the transcript, recording and usage values are empty.

<figure align ="center">
  <Thumbnail src="/img/agent-voice-webhook/post-webhook.png" alt="Configure Post-webhook" width="400px" />
  <figcaption align ="center"><i>Configure Post-webhook</i></figcaption>
</figure>

### Post-Webhook Settings

| Field | Description |
|-------|-------------|
| **URL (POST)** | The endpoint the platform sends call data to once the call has ended. |
| **Request Body** | Your own JSON key-value pairs, with any variables filled in. They are not merged into the payload: they arrive together as a separate `custom_payload` field, which is an empty object when no Request Body is set. |
| **Headers** | Key-value pairs sent as HTTP headers with the request, typically used for authentication or content-type. |
| **Timeout (ms)** | The maximum time the platform waits for a response before giving up on the request. |
| **Retry Attempts** | The number of tries in total, the first one included. `0` and `1` both send one request. |

### Payload

Every Post-Webhook request includes these fields:

- `call_data`: The call's details, such as the call ID, direction, phone numbers, status, end reason, start and end times, and duration.
- `metadata`: The metadata you sent with the call when you dispatched it, returned as-is so you can match the webhook to your own records. It is an empty object when none was sent.

The **Call Disposition** checkboxes control which additional pieces of call data are included:

| Field | Description |
|-------|-------------|
| **Transcript** | The full text transcript of the conversation between the caller and the agent. |
| **Recording URL** | A link to the recorded audio of the call, if recording is enabled. The link needs no login and expires — see [Recording Link](/agents/voice-agent/api/recording-link). |
| **Structured Data** | Structured, extracted fields from the call (e.g. form data collected during the conversation). See [Structured Outputs for voice agents](/agents/voice-agent/builder/structured-outputs). |
| **Pre Webhook** | The data returned by the Pre-Webhook at the start of the call, under `context.pre_webhook`, so downstream systems have the full before-and-after picture. |

For every key and an example payload, see [Webhook Payload Reference](/agents/voice-agent/webhook-reference).

An inbound call to an agent that looks callers up in a data source also carries an `inbound_contact` object. See [Caller details in the post-call webhook](/agents/voice-agent/telephony/inbound-calls#caller-details-in-the-post-call-webhook).
