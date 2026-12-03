---
sidebar_position: 1
title: Claude
toc_min_heading_level: 2
toc_max_heading_level: 4
---
import Image from '@site/src/components/Image';
import VersionedLink from '@site/src/components/VersionedLink';
import Thumbnail from '@site/src/components/Thumbnail';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';



## Overview

The DronaHQ Voice MCP server exposes your voice agents as tools via the Model Context Protocol (MCP), so you can manage agents, phone numbers, and calls from any MCP-compatible AI assistant (like Claude) or agent framework.

Use this server to connect your AI workflows to real-world telephony, automate voice tasks, and build richer conversational agents.

Looking to give a DronaHQ agent access to external MCP tools instead? See Tools Overview.

Connect your assistant or coding agent directly to the hosted MCP server using its native MCP settings.

## Server URL and sign-in

The hosted server uses Streamable HTTP at:

`https://mcp.dronahq.com/voice/mcp`

You sign in with your DronaHQ account over OAuth. No token is needed.

1. **Add the server.** Add `https://mcp.dronahq.com/voice/mcp` to your MCP client using the instructions for your client below.
2. **Sign in.** Your client signs you in with your DronaHQ account when it connects.

## Connect your agent

### Claude

For Claude Desktop and claude.ai, add the server as a custom connector. The steps depend on your Claude plan.

#### Individual plans

1. Go to Customize > Connectors, select Add, then Custom > Web.
2. Enter DronaHQ Voice as the name and `https://mcp.dronahq.com/voice/mcp` as the URL, then select Continue.
3. Select Connect, then sign in with your DronaHQ account in the browser.

#### Team and Enterprise plans

Members can't add a custom connector themselves. An Owner adds it for the organization:

1. Go to Organization settings > Connectors, select Add, then Custom. If Claude asks for the connector type, choose Web.
2. Enter DronaHQ Voice as the name and `https://mcp.dronahq.com/voice/mcp` as the URL, then select Add.
3. Each member then goes to Customize > Connectors, finds DronaHQ Voice (labeled as custom), and selects Connect to sign in with their own DronaHQ account.

### Claude Code

```bash
claude mcp add --transport http dronahq-voice https://mcp.dronahq.com/voice/mcp
```

Then run `/mcp` in a Claude Code session, select `dronahq-voice`, and choose Authenticate.

### Windsurf

Add the server to `~/.codeium/windsurf/mcp_config.json`. Windsurf uses `serverUrl` instead of `url`.

```json
{
  "mcpServers": {
    "dronahq-voice": {
      "serverUrl": "https://mcp.dronahq.com/voice/mcp"
    }
  }
}
```

### VS Code

Add the server to `~/.vscode/mcp.json`:

```json
{
  "mcpServers": {
    "dronahq-voice": {
      "url": "https://mcp.dronahq.com/voice/mcp"
    }
  }
}
```

Complete the sign-in when VS Code asks you to authenticate.

### Other clients (HTTP)

Any MCP client that supports Streamable HTTP and OAuth can connect with the endpoint URL above.

If your client can't connect to a remote server directly, run it through the mcp-remote adapter:

```json
{
  "mcpServers": {
    "dronahq-voice": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.dronahq.com/voice/mcp"]
    }
  }
}
```

Once connected, try asking your agent: “List my DronaHQ voice agents.”

## Available tools

The DronaHQ Voice MCP server exposes the tools below, grouped by area. Tools declare whether they are read-only or destructive, so most clients let you set approvals per tool. Groups prefixed with VocaLoop collect structured data from a recipient through a secure form link, a WhatsApp question loop, or a WhatsApp form.

### Agents

| Tool | Description |
|---|---|
| `list_voice_agents` | List the voice agents this connection can use, with agent_uuid, name, description, and whether each is published |
| `get_voice_agent` | Get a voice agent's full configuration. Pass query to return only part of it |
| `create_voice_agent` | Create a voice agent as a draft from instructions, tools, and config. Set publish to make it usable by phone numbers, dispatch, and campaigns |
| `update_voice_agent` | Change a voice agent's draft: name, instructions, tools, config, variables, knowledge bases, and structured outputs. Set publish to publish |
| `delete_voice_agent` | Permanently delete a voice agent. Its phone numbers are unlinked |
| `get_voice_agent_config_schema` | Get the JSON Schema for an agent's config, one section at a time |
| `list_agent_variables` | List the variables on a voice agent's draft. Values are masked |
| `set_agent_variable` | Create an agent variable, or replace its value, on the draft |
| `delete_agent_variable` | Delete an agent variable from the draft |

Changes to an agent are saved to its draft. Publish the agent before phone numbers, dispatch, and campaigns use the change.

Agent variables fill `{{variable.NAME}}` placeholders in the instructions, the greeting, and webhook settings.

### Knowledge bases

| Tool | Description |
|---|---|
| `list_knowledge_bases` | List knowledge bases with embedding model, source count, and size |
| `get_knowledge_base` | Get one knowledge base by name |
| `list_embedding_models` | List the embedding models a new knowledge base can use |
| `create_knowledge_base` | Create an empty knowledge base. The embedding model is fixed once set |
| `delete_knowledge_base` | Permanently delete a knowledge base and every source in it |
| `list_knowledge_base_sources` | List a knowledge base's sources (file, Q&A, text, website, Google Drive) with processing status |
| `add_knowledge_base_text` | Add a text entry. It is chunked and embedded using workspace AI credits |
| `delete_knowledge_base_text` | Permanently delete a text entry |
| `add_knowledge_base_qa` | Add a Q&A entry: one answer and the questions that should find it |
| `delete_knowledge_base_qa` | Permanently delete a Q&A entry |
| `upload_knowledge_base_files` | Upload up to 5 files (txt, md, pdf, doc, docx, xls, xlsx, png, jpeg, jpg, webp; 10 MB each) |
| `delete_knowledge_base_file` | Permanently delete an uploaded file |

### Structured outputs

| Tool | Description |
|---|---|
| `list_structured_outputs` | List the workspace's structured outputs |
| `get_structured_output` | Get one workspace structured output by output_id |
| `list_structured_output_library` | List the ready-made library of structured outputs |
| `get_structured_output_library_entry` | Get one library entry by its LSO- ID |
| `create_structured_output` | Create a structured output that defines what to extract from a call |
| `update_structured_output` | Update a structured output. schema_config is replaced whole |
| `delete_structured_output` | Permanently delete a structured output |
| `duplicate_structured_output` | Copy a workspace or library entry into a new, editable output |
| `test_structured_output` | Run an output over a finished call or chat run. Uses AI credits |

### Phone numbers

| Tool | Description |
|---|---|
| `list_phone_numbers` | List the workspace's phone numbers with provider, linked agents, and capabilities |
| `get_phone_number` | Get a phone number by phone_uuid |
| `list_phone_number_providers` | List telephony providers. Twilio, Plivo, Vobiz, and SIP can be used to add numbers |
| `add_phone_number` | Add a number you already own at a telephony provider. Credentials are verified before saving |
| `delete_phone_number` | Permanently delete a phone number. Unlink it first |
| `link_phone_number` | Link a number to a voice agent for inbound or outbound calls |
| `unlink_phone_number` | Detach voice agents from a number |

### Voice providers

| Tool | Description |
|---|---|
| `list_voice_providers` | List text-to-speech and speech-to-text providers and whether the workspace can use each |
| `get_voice_provider` | Get a provider's models and the workspace's saved key, with secrets redacted |
| `set_voice_provider_credentials` | Save or update the workspace's own key for a provider and switch it on |
| `set_voice_provider_enabled` | Turn the workspace's saved key for a provider on or off |
| `delete_voice_provider_credentials` | Permanently remove the workspace's saved key for a provider |

### Models and voices

| Tool | Description |
|---|---|
| `list_llm_models` | List the LLM providers and models a voice agent can use |
| `list_voices` | List voices for an agent's voice_config.voiceId, filterable by provider, model, language, gender, and accent |

### Calls

| Tool | Description |
|---|---|
| `list_calls` | List calls, newest first, filtered by agent, campaign, time window, status, type, or phone number. Calls are kept for 30 days |
| `get_call` | Get a call's details: status, timing, numbers, ended reason, structured output, and credits used |
| `get_call_transcript` | Get a call's transcript as text or as turns |
| `get_call_events` | Get a call's event timeline for debugging |
| `get_call_messages` | Get a call's raw message log, including the agent's tool calls and results |
| `get_call_structured_output` | Get only the data the agent extracted from a call |
| `get_call_latency` | Get a call's latency metrics |
| `get_call_cost` | Get what a call cost in credits, in total and by component |

### Live calls

| Tool | Description |
|---|---|
| `get_live_call` | Get a call's live status and the operations available on it |
| `speak_on_live_call` | Make the agent say a line on a call in progress |
| `add_live_call_context` | Give the agent a silent note during a call in progress |
| `mute_on_live_call` | Mute or unmute the agent or the caller (web calls only) |
| `transfer_live_call` | Transfer a call in progress to a number or SIP address (phone calls only). The agent leaves the call |
| `end_live_call` | Hang up a call that is in progress or still ringing |

### Outbound calls

| Tool | Description |
|---|---|
| `dispatch_outbound_calls` | Place outbound calls with a voice agent, one per destination number in E.164 format. Returns a dispatch_id |
| `get_dispatch_status` | Get a dispatch's progress: counts, plus each call's status, attempts, error, and call_id |
| `cancel_dispatch_calls` | Cancel calls that have not started dialing. Calls already dialing or live are not stopped |

`dispatch_outbound_calls` dials real people and uses workspace credits. A successful response means the calls were queued, not that the conversations finished.

Reuse the same `idempotency_key` when you retry, so calls are not placed twice.

Set `agent_version` to `draft` to test an unpublished change.

### Campaigns

| Tool | Description |
|---|---|
| `list_campaigns` | List campaigns with status and call counts |
| `get_campaign` | Get a campaign's live status, counts, schedule, and per-contact records |
| `list_campaign_attempts` | List a campaign's call attempts, one row per dial |
| `create_campaign` | Create a campaign from a contact list. Without schedule, it launches immediately |
| `duplicate_campaign` | Copy a finished campaign. Without schedule, it launches immediately |
| `edit_campaign` | Change a scheduled campaign before it starts |
| `replace_campaign_contacts` | Replace a scheduled campaign's contact list |
| `append_campaign_contacts` | Add contacts to an existing campaign |
| `launch_campaign` | Launch a campaign that is ready to start |
| `pause_campaign` | Pause a running campaign. Calls in progress finish |
| `resume_campaign` | Resume a paused campaign |
| `stop_campaign` | Stop a campaign for good. Set force to also hang up live calls |
| `cancel_campaign` | Cancel a scheduled campaign before it starts |
| `set_campaign_call_note` | Set a team note on a call the campaign placed |

### Recurring campaigns

| Tool | Description |
|---|---|
| `list_recurring_campaigns` | List recurring campaigns with repeat rule, status, and next run |
| `get_recurring_campaign` | Get a recurring campaign's template, upcoming run, and past runs |
| `create_recurring_campaign` | Create a campaign that runs daily, weekly, or monthly. Each run dials the contacts and uses credits |
| `edit_recurring_campaign` | Change a recurring campaign's template or schedule |
| `replace_recurring_campaign_contacts` | Replace the contact list that future runs dial |
| `pause_recurring_campaign` | Stop creating runs. Reversible |
| `resume_recurring_campaign` | Start creating runs again |
| `end_recurring_campaign` | End a recurring campaign for good |

### VocaLoop: Account

| Tool | Description |
|---|---|
| `get_account` | Get the signed-in VocaLoop account: name, email, brand, plan, and trial dates |
| `update_profile` | Change the account's display name, country, or timezone |
| `update_branding` | Set the account-wide default branding of fill pages |

### VocaLoop: Projects

| Tool | Description |
|---|---|
| `list_projects` | List projects. Start here to get a project_id |
| `get_project` | Get a project's settings, branding overrides, link expiry, and loop type |
| `create_project` | Create a project |
| `update_project` | Change a project's settings. An inactive project refuses sends |
| `delete_project` | Delete a project with its form, responses, templates, and keys |

### VocaLoop: Forms

| Tool | Description |
|---|---|
| `get_form` | Get the project's saved form, live and draft |
| `generate_form` | Build or revise the draft form from plain-language instructions. Uses AI tokens |
| `publish_form` | Make the draft the live form |
| `suggest_form_prompt` | Write form-generation instructions from the project's name and description. Uses AI tokens |

### VocaLoop: Loops

| Tool | Description |
|---|---|
| `send_secure_link` | Send the form as a single-use secure link by WhatsApp, email, or SMS. Uses one invocation credit |
| `send_whatsapp_loop` | Collect information in the WhatsApp chat, with each reply triggering the next question. Uses credits |
| `send_whatsapp_form` | Send the project's WhatsApp form as a native WhatsApp form. Uses credits |
| `create_fill_link` | Create a single-use fill link to share by hand. Nothing is sent and no invocation is charged |
| `resend_request` | Re-deliver a pending secure-link request, at most once every 24 hours |
| `get_loop_status` | Get a loop's status (pending, submitted, failed, expired), collected answers, and link analytics |
| `get_whatsapp_questions` | Get the project's WhatsApp question plan, published and draft |
| `plan_whatsapp_questions` | Plan WhatsApp questions from instructions, or revise given questions. Nothing is saved or sent |
| `save_whatsapp_questions` | Save questions as the draft plan |
| `publish_whatsapp_questions` | Make the questions the live plan that send_whatsapp_loop uses by default |

### VocaLoop: Responses

| Tool | Description |
|---|---|
| `list_responses` | List a project's responses, newest first, including pending requests |

### VocaLoop: Message templates

| Tool | Description |
|---|---|
| `list_templates` | List the message each channel sends for a project, and the account defaults |

### VocaLoop: Delivery channels

| Tool | Description |
|---|---|
| `list_channels` | List the email, WhatsApp, and SMS channels: enabled state and whose credentials they use |
| `set_channel_state` | Turn a channel on or off |
| `set_channel_credentials` | Save your own SMS (Twilio) credentials |
| `test_channel` | Send a test message through a channel |
| `delete_channel_credentials` | Remove your own SMS credentials |

### VocaLoop: Voice vendors

| Tool | Description |
|---|---|
| `list_vendor_configs` | List a project's voice vendor setup |
| `list_vendor_assistants` | List the assistants in the vendor account (Vapi or DronaHQ) |
| `verify_vendor_setup` | Check that the saved tool and assistant still exist in the vendor account |
| `select_vendor` | Choose a voice vendor (Vapi or DronaHQ), or custom for your own code on the Loop API |
| `set_vendor_key` | Save and validate the vendor API key |
| `create_vendor_tool` | Create or update the VocaLoop tool in a Vapi account |
| `create_dronahq_agent_tool` | Save the VocaLoop tool on a new or existing DronaHQ voice agent in one step |
| `create_vendor_assistant` | Create a sample assistant that already carries the VocaLoop tool |
| `attach_vendor_assistant` | Add the VocaLoop tools to an existing assistant |

### VocaLoop: API keys

| Tool | Description |
|---|---|
| `list_api_keys` | List a project's Loop API keys. Secrets are never returned |
| `update_api_key` | Switch a key on or off, or change what it may do |
| `delete_api_key` | Revoke a key permanently. Integrations using it stop working |

### VocaLoop: Webhook

| Tool | Description |
|---|---|
| `list_webhook_events` | List the events the account webhook can subscribe to |
| `get_webhook` | Get the webhook URL and subscribed events |
| `set_webhook` | Set where VocaLoop posts events, and which ones |
| `send_webhook_test` | Post a sample submission.received event to the saved URL |

### VocaLoop: Usage

| Tool | Description |
|---|---|
| `get_usage_summary` | Get sends, captured responses, AI tokens, and AI cost per day |
| `list_activity` | List the activity log for the account or a project |
| `list_api_calls` | List Loop API and MCP calls with their request and response |

### VocaLoop: Credits

| Tool | Description |
|---|---|
| `get_credit_balance` | Get the credit balance, plan, trial end, and low-balance alert |
| `list_credit_grants` | List credit grants with remaining amount and expiry |
| `get_credit_ledger` | List what used credits, newest first |
| `list_purchases` | List credit purchases and their state |

## Call safeguards

Several tools place calls or send messages to real people. Apply these controls before you use the server with live numbers.

- **Approve write tools, allow read-only tools.** Set your client to ask before it runs any write or delete tool, and to run read-only tools without a prompt.
- **Treat contact tools as live actions.** `dispatch_outbound_calls`, `launch_campaign`, `send_whatsapp_form`, `send_whatsapp_loop`, and `send_secure_link` reach real people.
- **Treat live-call tools as interventions.** `transfer_live_call`, `end_live_call`, `speak_on_live_call`, and `mute_on_live_call` change a conversation in progress.
- **Limit credential tools.** `set_voice_provider_credentials`, `set_vendor_key`, and `set_channel_credentials` handle secrets. Keep them out of shared or unattended sessions.
- **Review before you delete.** `delete_*` tools remove agents, numbers, projects, and knowledge base content.
- **Disclose that the caller is an AI.** Set the agent's greeting so the first message says an AI assistant is calling, and on whose behalf.
- **Test with your own number first.** Use a number you control until the full flow works.
- **Check calling rules.** Confirm consent, recording, and do-not-call requirements for each region you dial.

## Example: run an overdue-payments call list

Attach a sheet with name, phone number, amount due, due date, and preferred language, then describe the job in one message:

> Call these customers tomorrow morning about the overdue amount. Be polite, confirm identity first, offer the payment link, and note any promise to pay with a date.

The client then works through the setup using the agent, phone number, and campaign tools:

1. Creates a voice agent from the sheet and your instruction.
2. Connects the agent to a verified calling number on your telephony provider, such as Plivo.
3. Shows a sample conversation so you can approve the tone before anything goes live.
4. Schedules the run for the permitted calling window.

Once the calls have run, ask the client for results instead of waiting for a report:

- How many answered, how many didn't, and what's the status?
- Show me everyone who promised to pay, with the date.
- Who disputed the amount or asked for a human?
- Send a WhatsApp message with the payment link to everyone who didn't pick up.

The same loop applies to other lists.

### Scenarios

| Scenario | What you upload | What the agent does | Follow-up |
|---|---|---|---|
| Vendor follow-up | Vendors with pending invoices or documents | Calls to confirm status and get a date | WhatsApp the checklist to anyone unreachable |
| Missing GST or tax number | Vendors whose records lack the number | Calls to request the number and read it back | WhatsApp a link to submit the number and certificate |
| Rescheduling | Appointments, deliveries, or site visits to move | Offers new slots and confirms one | WhatsApp the updated slot, flag no-answers |

## FAQ

### Do I need an API key or token?

No. The server uses OAuth. Your client signs you in with your DronaHQ account when it connects.

### Does a successful dispatch mean the call finished?

No. `dispatch_outbound_calls` queues the calls. Use `get_dispatch_status` to track the batch and `get_call` or `get_call_transcript` to read the outcome.

### Can I use the MCP server in CI or other headless automation?

OAuth sign-in needs a person to approve it in a browser. For unattended jobs, call the Outbound Call Dispatch API directly with an API key.

### Do I need to build my own MCP tool for outbound calls?

No. The hosted server already exposes dispatch, campaign, live-call, and reporting tools.

### Sign-in fails or keeps asking me to authenticate

Clear the saved authentication for `dronahq-voice` in your client and connect again. Make sure you can sign in to DronaHQ with the same account.

## References

- Outbound Call Dispatch
- Tools Overview
- API Keys
- Model Context Protocol