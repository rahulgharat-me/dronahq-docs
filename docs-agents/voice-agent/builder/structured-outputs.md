---
sidebar_position: 6
title: "Structured Outputs"
---

# Structured Outputs

When a call ends, structured outputs pull the details you need out of the conversation into fixed fields: whether an appointment was booked, the caller's preferred day, the reason for the call. You get the results in the call log, the post-call webhook and the API.

A structured output is created once in your workspace and can be added to any number of agents. For the fields of an output, the data types and the **Library** of ready-made outputs, see [Structured Output](/agents/getting-started/structured-output).

## Add an Output to the Agent

1. In the builder, open the **Structured Output** panel. Its heading shows how many outputs the agent has.
2. Click **Add Output**. If the agent has none yet, you can also click **Add Structured Output**.
3. Pick an output in the panel that opens:
   - **User created** lists your workspace's outputs. Select one and click **Add to agent**.
   - **Library** lists ready-made outputs. Click **Add to agent** to use one as it is, or **Duplicate** to make your own copy. The copy is added to the agent and opened for editing.
   - **New Structured Output** creates a new one. Click **Create** and it is added to the agent.
4. Publish the agent.

| What you see | What it means |
|--------------|---------------|
| **Read only** | The output isn't added to this agent. Add it to edit it here. |
| **Library template** | A Library entry. It can't be edited, even after you add it. Use **Duplicate** to get a copy you can change. |
| **Save** | Saves your changes to an output that is added to this agent. |

To remove an output, find it with **Search outputs**, click its delete icon and confirm in **Remove Structured Output**. Removing it from the agent doesn't delete the output from your workspace.

## When Changes Apply

- **Adding or removing an output** changes the agent's draft. Live calls keep using the outputs of the published version until you publish. See [Publish and Versions](/agents/voice-agent/builder/publish-and-versions).
- **Editing an output** changes it everywhere at once. Its new fields and instructions are used from the next call that ends, on every agent that has it, published versions included. To change an output for one agent only, duplicate it and add the copy to that agent.

## How Extraction Works on Calls

Extraction runs once, after the call ends, for each output added to the version the call ran.

- **What it reads:** the transcript, the call's details (such as the direction and phone numbers), and the values of [variables](/agents/voice-agent/builder/variables) used in the instructions, including values sent for this call.
- **Dates:** relative dates such as "tomorrow" are worked out in the agent's **Timezone**.
- **Time limit:** outputs run side by side, and each has a few seconds to finish. An output that runs out of time is marked failed; the others keep their results.
- **No conversation:** if the caller never said anything, no output is extracted, even when the variables or call details hold a value. Each output is marked skipped and no AI credits are used.
- **Calls that never connected**, such as unanswered or busy calls, have no structured output results.

:::tip
Use **AI** outputs rather than **Regex** on voice agents. A call transcript rarely contains punctuation or symbols such as `$`, `-` or `/`, and numbers may be written out as words, so patterns that work in chat often match nothing on a call.
:::

## See the Results

### Call Logs

Open a call in the call logs and go to the **Structured Outputs** tab. If nobody spoke on the call, the tab says "Not extracted — nobody spoke on this call, so there was nothing to extract from."

### Post-Call Webhook

In the agent's [Post-Webhook](/agents/voice-agent/webhook#post-webhook) settings, tick **Structured Data** under **Call Disposition**. The request then has a `structured_data` field with one entry per output:

```json
{
  "structured_data": {
    "structured_output": [
      {
        "id": "so_appointment_booked",
        "name": "appointment_booked",
        "input_type": "ai",
        "schema_type": "boolean",
        "status": "success",
        "result": true,
        "model": "gpt-4o-mini",
        "provider": "openai",
        "metrics": { "input_tokens": 412, "output_tokens": 6, "total_tokens": 418 },
        "last_committed_at": "2026-09-16T04:13:03.512384+00:00"
      }
    ]
  }
}
```

For the rest of the payload, see [Webhook Payload Reference](/agents/voice-agent/webhook-reference#structured_data).

### API

Read the same entries with [Get structured output](/agents/voice-agent/api/calls#get-structured-output) in the Calls API.

### Read the Status First

| `status` | Meaning |
|----------|---------|
| `success` | `result` holds the extracted value. |
| `skipped` | Nobody spoke on the call, so there was nothing to extract from. `reason` is `no_conversation`. |
| `failed` | Extraction ran but produced no value. `reason` is `exception`, `empty_result`, `commit_failed` or `overall_timeout`. |
| `pending` | The extraction step never finished for this output. Treat the value as unknown. |

Only act on `result` when `status` is `success`.

## What's Next

- [Structured Output](/agents/getting-started/structured-output) — Create outputs and browse the Library.
- [Structured Outputs API](/agents/developer/structured-outputs) — Create and manage outputs through the API.
- [Webhook](/agents/voice-agent/webhook) — Send results to your systems when a call ends.
- [Call Logs](/agents/voice-agent/builder/call-logs) — Review each call's transcript and results.
