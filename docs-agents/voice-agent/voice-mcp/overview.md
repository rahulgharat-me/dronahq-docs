---
sidebar_position: 1
title: Overview
toc_min_heading_level: 2
toc_max_heading_level: 4
---

The DronaHQ Voice MCP server exposes your voice agents as tools via the Model Context Protocol (MCP), so you can manage agents, phone numbers, and calls from any MCP-compatible AI assistant (like Claude) or agent framework.

Use this server to connect your AI workflows to real-world telephony, automate voice tasks, and build richer conversational agents.

In Claude, the connector is named **DronaHQ Communications**. Claude also shows calls and campaigns as [interactive cards](#interactive-cards-in-claude) that update by themselves.

Looking to give a DronaHQ agent access to external MCP tools instead? See [Tools Overview](../../getting-started/tools-overview.mdx).

Connect your assistant or coding agent directly to the hosted MCP server using its native MCP settings.

## Server URL and sign-in

The hosted server uses Streamable HTTP at:

`https://mcp.dronahq.com/voice/mcp`

You sign in with your DronaHQ account over OAuth. No token is needed.

1. **Add the server.** Add `https://mcp.dronahq.com/voice/mcp` to your MCP client using the steps on your client's page under [Connect your client](#connect-your-client).
2. **Sign in.** Your client signs you in with your DronaHQ account when it connects.

### Two ways to add it in Claude

In Claude you can add the server in one of two ways. **Add one, not both:**

- **Custom connector.** You paste the MCP server URL above. This gives Claude every tool, including creating and launching campaigns.
- **Claude's connector directory.** Anthropic reviews the listing, so you add it with no URL to paste. This version runs a reduced set of tools: no listening in on a live call, campaigns can only be viewed, paused, stopped, cancelled, or ended (create, launch, and resume them in DronaHQ Agents), and calls go one number at a time.

See [Claude and Claude Code](./clients/claude.md) for the steps.

### What you allow at sign-in

When you sign in you choose which voice agents the connection may use, and grant it the permissions shown on the consent screen, such as:

| Permission | What it allows |
|---|---|
| Agents | See your voice agents' settings, and create, edit, publish or delete agents. |
| Calls | Read call logs and transcripts, place outbound calls, start web calls with your agents or create one-time links to them, and steer calls in progress. |
| Campaigns | See campaigns and their results, and create, launch, pause, stop or edit them, recurring ones included. |

A connection added from Claude's connector directory is tagged **Directory** in **DronaHQ Agents > Developers > Manage OAuth Apps**, and its consent screen describes that version's reduced permissions: **Calls** dials one number at a time from the call card, and **Campaigns** can be viewed, paused, stopped, cancelled, or ended but not created, launched, or resumed (do those in DronaHQ Agents). To change what a connection may reach later, open Manage OAuth Apps and select **Change access**.

## Connect your client

Pick your MCP client and follow its page to add the server and sign in:

- [Claude and Claude Code](./clients/claude.md)
- [Cursor](./clients/cursor.md)
- [Windsurf](./clients/windsurf.md)
- [VS Code](./clients/vs-code.md)
- [Other clients (HTTP)](./clients/other-clients.md)

Once connected, try asking your agent: “List my DronaHQ voice agents.”

## Available tools

The DronaHQ Voice MCP server exposes the tools below, grouped by area. Tools declare whether they are read-only or destructive, so most clients let you set approvals per tool. Groups prefixed with VocaLoop collect structured data from a recipient through a secure form link, a WhatsApp question loop, or a WhatsApp form.

### Agents

| Tool | Description |
|---|---|
| `list_voice_agents` | List the voice agents this connection can use, with agent_uuid, name, description, whether each is published, and the folder it is in. Pass folder_uuid to list one folder's agents |
| `get_voice_agent` | Get a voice agent's full configuration. Pass query to return only part of it |
| `create_voice_agent` | Create a voice agent as a draft from instructions, tools, and config. Set publish to make it usable by phone numbers, dispatch, and campaigns |
| `update_voice_agent` | Change a voice agent's draft: name, instructions, tools, config, variables, knowledge bases, and structured outputs. Set publish to publish |
| `delete_voice_agent` | Permanently delete a voice agent. Its phone numbers are unlinked |
| `duplicate_voice_agent` | Copy a voice agent's draft into a new, unpublished agent. Knowledge bases and structured outputs are shared, phone numbers are not copied |
| `test_agent_webhook` | Send one sample request to the draft's pre-call or post-call webhook. No call is placed and nothing is billed |
| `get_voice_agent_config_schema` | Get the JSON Schema for an agent's config, one section at a time |
| `list_agent_variables` | List the variables on a voice agent's draft. Values are masked |
| `set_agent_variable` | Create an agent variable, or replace its value, on the draft |
| `delete_agent_variable` | Delete an agent variable from the draft |

Changes to an agent are saved to its draft. Publish the agent before phone numbers, dispatch, and campaigns use the change.

Agent variables fill `{{variable.NAME}}` placeholders in the instructions, the greeting, and webhook settings.

### Agent folders

| Tool | Description |
|---|---|
| `list_agent_folders` | List the folders that group voice agents on the Voice Agents page, with folder_uuid, name, and how many agents each holds |
| `create_agent_folder` | Create an empty folder. A name another folder already has is refused, naming that folder |
| `rename_agent_folder` | Rename a folder |
| `delete_agent_folder` | Delete a folder. Its agents are not deleted: they go back to the top level |
| `move_agent_to_folder` | Move one voice agent into a folder, and out of any folder it was in |
| `remove_agent_from_folder` | Move one voice agent out of its folder, back to the top level |

Folders only organise the Voice Agents page: moving an agent changes nothing about its draft, versions, or calls. A connection approved for specific agents sees every folder, and can rename or delete one only when every agent in it is one of its own. See the [Folders API](../api/folders.mdx).

### Agent versions

| Tool | Description |
|---|---|
| `list_agent_versions` | List a voice agent's versions, newest first, and which one calls run now |
| `get_agent_version` | Get one version's instructions, tools, variables, and config. Pass query to return only part of it |
| `rollback_voice_agent` | Replace the draft with an earlier version. Set publish to make it live, for example to undo a bad publish |
| `delete_agent_version` | Permanently delete a version. The version calls run now can't be deleted |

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
| `search_knowledge_base` | Search a knowledge base the way an agent's lookup does, to tune its settings before you attach it. Uses workspace AI credits |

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
| `list_sip_trunks` | List the workspace's SIP trunks with their gateway and the numbers on each. Passwords are never shown |
| `get_sip_trunk` | Get one SIP trunk by sip_trunk_uuid |
| `create_sip_trunk` | Add a SIP trunk for `sip` phone numbers to call over. Its credentials are checked when the first number is added |
| `update_sip_trunk` | Change a SIP trunk. Numbers that use it get the change |
| `delete_sip_trunk` | Permanently delete a SIP trunk. Delete its phone numbers first |

To add a SIP number, create its SIP trunk first, then add the number with provider `sip` and the trunk's `sip_trunk_uuid`.

### Voice providers

| Tool | Description |
|---|---|
| `list_voice_providers` | List text-to-speech and speech-to-text providers and whether the workspace can use each |
| `get_voice_provider` | Get a provider's models and the workspace's saved key, with secrets redacted |
| `set_voice_provider_credentials` | Save or update the workspace's own key for a provider and switch it on |
| `set_voice_provider_enabled` | Turn the workspace's saved key for a provider on or off |
| `delete_voice_provider_credentials` | Permanently remove the workspace's saved key for a provider |

### LLM providers

| Tool | Description |
|---|---|
| `list_llm_providers` | List language-model providers and whether the workspace can use each: a managed key, its own key, or none |
| `get_llm_provider` | Get a provider's models and the workspace's saved key, with secrets redacted |
| `set_llm_provider_credentials` | Save or update the workspace's own key for a provider and switch it on. Most keys are checked with the provider first |
| `set_llm_provider_enabled` | Turn the workspace's saved key for a provider on or off |
| `delete_llm_provider_credentials` | Permanently remove the workspace's saved key for a provider |

An LLM key belongs to the workspace, not to one agent. Chat agents, knowledge bases, structured outputs, and the agent builder's copilot use it too.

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
| `get_call_actions` | List what was done to a call through its live controls (say, context, mute, transfer, end), whether from a card, the chat, the app, or the API |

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
| `place_test_call` | Place one call on a voice agent's unpublished draft, to your own phone. Returns a dispatch_id |

`dispatch_outbound_calls` dials real people and uses workspace credits. A successful response means the calls were queued, not that the conversations finished.

Reuse the same `idempotency_key` when you retry, so calls are not placed twice.

`dispatch_outbound_calls` always runs the agent's published version. To hear an unpublished change, use `place_test_call`. It is a real, billed call.

### Web calls

| Tool | Description |
|---|---|
| `create_web_call_link` | Make a one-time link to talk to a voice agent in a browser, with no phone number and no sign-in. One call, within 15 minutes. Runs the published version or the draft, with optional variables |

A link works for anyone who has it, even for a private agent, and its call uses workspace credits. A link that has been used, or is older than 15 minutes, doesn't start a call.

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

### Interactive cards

| Tool | Description |
|---|---|
| `prepare_calls` | Open the call form for one number or a list. You pick the voice agent and start the calls in the form |
| `prepare_test_call` | Open the call form for one test call of an agent's draft to your own phone |
| `prepare_campaign` | Open the new-campaign form for a contact list, one-off or recurring. You pick the agent and the number to call from, and start it in the form |
| `show_call` | Show a call as a live card. Other clients get its live status as text |
| `show_calls` | Show finished calls as a list card; select one for its recording and transcript. Other clients get the calls as text |
| `show_campaign` | Show a campaign as a live card. Other clients get its summary as text |
| `show_recurring_campaign` | Show a recurring campaign as a card, with its schedule and runs. Other clients get its summary as text |
| `talk_to_agent` | Open a card to talk to a voice agent in the conversation, with your microphone. You pick the published version or the draft, and the variables. In other clients, use `create_web_call_link` instead |

These tools write nothing. In a client without cards, the client confirms the agent and the numbers with you in the chat instead, then places the calls or creates the campaign. See [Interactive cards in Claude](#interactive-cards-in-claude).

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

## Interactive cards in Claude

In Claude on the web and in Claude Desktop, call and campaign tools show a card in the conversation. The card updates by itself and has its own buttons. Clients that don't show interactive cards get the same information as text.

### Requests that open a card

| You ask Claude to | Tool | What you see |
|---|---|---|
| Call one number or a list now | `prepare_calls` | A call form with the numbers. Pick the voice agent, and the number to call from if the agent has no number of its own, then select **Start**. The card then follows the calls |
| Test an agent's draft on your own phone | `prepare_test_call` | The same form, for one test call of the agent's draft. Claude asks for your number first |
| Run a campaign, call at a set time or within calling hours, or call a list where each contact has their own details | `prepare_campaign` | A campaign form with the contacts. Pick the agent and the number to call from, then select **Start**. The card then shows the campaign |
| Run a campaign that repeats daily, weekly, or monthly | `prepare_campaign` | The same form, with **Repeat this campaign** on and the schedule filled in. Check when it repeats, then select **Create recurring campaign**. The card then shows the recurring campaign and its runs |
| Watch or listen to a call | `show_call` | The call's card |
| See your calls, for example today's or one agent's | `show_calls` | A list of the newest calls. Select one to see its details |
| See how a campaign is doing | `show_campaign` | The campaign's card |
| See a recurring campaign and its runs | `show_recurring_campaign` | The recurring campaign's card |
| Talk to an agent yourself, without a phone | `talk_to_agent` | A card with the version to run and the agent's variables. Select **Start talking** and allow the microphone. The card then holds the call |

Above 10 numbers, the call form suggests a campaign instead. More than 500 numbers always go to the campaign form. The form leaves out numbers that aren't in international format (`+` and the country code) and names them.

`dispatch_outbound_calls`, `place_test_call`, `create_campaign`, `duplicate_campaign`, and `launch_campaign` also show the call or campaign card when Claude runs them, and `create_recurring_campaign` shows the recurring campaign's card.

### The call card

In the conversation, the card shows the call's status and timer, with **Listen** and **End call**. **Listen** plays the call's live audio with captions. Once the call ends, the card shows how long it lasted, why it ended, and the credits it used, with **Open details**.

Select the card's expand button to see everything:

- The live transcript.
- The controls the call allows: **Say**, **Add context**, **Transfer**, **Mute agent** on web calls, and **End call** with an optional goodbye line.
- **Done on this call**: every action sent to the call, from the card, the chat, the app, or the API.
- Each call of a batch, with **Cancel** for calls not dialed yet.
- **Call again** once the call is over, with the same agent, number, and variables.
- The call's details: summary, recording, transcript, structured outputs, latency, and cost.

A test call's card says that it runs the agent's draft, and **Call again** places another test call.

### The campaign card

In the conversation, the card shows the campaign's status and call counts, with the actions the campaign allows now: **Pause**, **Resume**, **Stop**, or **Cancel**. Expanded, it shows every count, the list of calls, and each call's details.

On a run of a recurring campaign, select **Part of a recurring campaign** to open the recurring campaign's card.

### The recurring campaign card

In the conversation, the card shows the recurring campaign's status, its schedule and calling hours, the next run, the number of contacts, and the last run's outcome, with **Pause** or **Resume**. Select the last run to open its campaign card. Expanded, it also offers **End**, **Refresh**, and **Open in DronaHQ**, and lists the upcoming and past runs with their status and how many people picked up. A skipped or cancelled run says why. Select a run to open its campaign card, and **All runs** to come back. **Pause**, **Resume**, and **End** each ask you to confirm in the card first.

### The call list

In the conversation, the card shows the newest five calls, each with the number, the voice agent, why the call ended, how long it lasted, and when. Select a call, or **Show all**, to expand the list: every call, with **Load more** and **Refresh**, and a call's details (summary, recording, transcript, structured outputs, latency, and cost). When the list is one agent's, **Open call logs** opens that agent's call logs in DronaHQ Agents. A call shows in the list a few minutes after it ends; to follow a call in progress, ask Claude to show the call.

### Talking to an agent in the card

Pick **Published** or **Draft** and select **Start talking**, then allow the microphone when asked. During the call, the card shows the latest line of the conversation, with **Mute** and **End call**. Expanded, it shows the whole transcript, and before the call it lets you change the variables. When the call ends, the card shows its outcome, and its details once they arrive, with **Talk again**.

Where the card can't use a microphone, as in the Claude Android app or after a blocked prompt, or can't connect the call, it offers **Open in browser**. That opens a one-time link to the same agent in your browser. When every line for web calls is busy, the card says so: try again in a few seconds.

Each call uses workspace credits like any web call. When the workspace has no credits left, the call doesn't start.

### WhatsApp after a call

When VocaLoop's WhatsApp channel is on in your workspace:

- The call form has a **WhatsApp (VocaLoop)** switch, with **Send the call summary on WhatsApp after the call** and **Follow up on WhatsApp if the call isn't answered**. The card sends them through the VocaLoop project you pick, using VocaLoop credits. Keep the chat open until they're sent, because the card is what sends them. The card doesn't send by itself more than 30 minutes after a call ends; select **Send now** in the expanded card instead.
- **Follow up on WhatsApp** shows on a call nobody answered, and in the campaign's list of calls for contacts nobody reached. It puts a message about the call in Claude's message box. Send it, and Claude drafts the WhatsApp message and asks you before sending it.

Test calls get no WhatsApp. The card doesn't show replies.

### Expand and the side panel

The card's expand button opens it in Claude's side panel. Where the side panel isn't available, the card opens full screen. Where it is, Claude also shows its own expand button above the card, and both do the same.

### What Claude is told

Claude isn't told what you select in a card. If you end a call or pause a campaign from a card, Claude sees the change the next time it reads the call or campaign. `get_call_actions` lists everything done on a call, including from a card. Calls started from a form show in `list_calls` a few minutes after they end, and campaigns in `list_campaigns`.

The cards also use `get_listen_seat`, `get_call_recording_link`, `get_campaign_summary`, `get_recurring_campaign_summary`, and `get_web_call_seat`. Claude doesn't use these itself, and some other clients list them.

## Call safeguards

Several tools place calls or send messages to real people. Apply these controls before you use the server with live numbers.

- **Approve write tools, allow read-only tools.** Set your client to ask before it runs any write or delete tool, and to run read-only tools without a prompt.
- **Expect cards to confirm for themselves.** Claude doesn't ask before a tool that a card runs, so the card asks you instead: **Start** in a form, **End call**, **Cancel**, **Pause**, **Resume** and **End** on a recurring campaign, **Stop**, and **Call again** each need a confirm in the card.
- **Treat contact tools as live actions.** `dispatch_outbound_calls`, `place_test_call`, `create_campaign`, `duplicate_campaign`, `launch_campaign`, `create_recurring_campaign`, `send_whatsapp_form`, `send_whatsapp_loop`, and `send_secure_link` reach real people.
- **Share web-call links with care.** A `create_web_call_link` link lets whoever has it talk to the agent, even a private one, and use your credits, until it's used or 15 minutes pass.
- **Treat live-call tools as interventions.** `transfer_live_call`, `end_live_call`, `speak_on_live_call`, and `mute_on_live_call` change a conversation in progress.
- **Limit credential tools.** `set_voice_provider_credentials`, `set_llm_provider_credentials`, `create_sip_trunk`, `add_phone_number`, `set_vendor_key`, and `set_channel_credentials` handle secrets. Keep them out of shared or unattended sessions.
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
4. Schedules the run for the permitted calling window. In Claude, this opens the campaign form: check the agent, the number to call from, and the start time, then select **Start**.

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

OAuth sign-in needs a person to approve it in a browser. For unattended jobs, call the [Outbound Call Dispatch](../api/dispatch.mdx) API directly with an [API key](../../developer/api-keys.mdx).

### Do I need to build my own MCP tool for outbound calls?

No. The hosted server already exposes dispatch, campaign, live-call, and reporting tools.

### How do I test a change before publishing it?

Ask for a test call. `prepare_test_call` (in Claude) or `place_test_call` calls your own phone with the agent's draft. Dispatches and campaigns always run the published version.

To test without a phone, ask to talk to the agent and pick **Draft**: `talk_to_agent` holds the call in Claude's card, and `create_web_call_link` gives a link for a browser.

### Sign-in fails or keeps asking me to authenticate

Clear the saved authentication for `dronahq-voice` in your client and connect again. Make sure you can sign in to DronaHQ with the same account.

### A voice agent I expected isn't listed

You choose which voice agents the connection may use when you sign in. To change them, go to DronaHQ Agents > Developers > Manage OAuth Apps and select Change access. Then ask your client to list your voice agents again.

### No card shows in the conversation

Cards need a client that shows interactive connectors, such as Claude on the web or in Claude Desktop. Other clients get text replies. If Claude says it opened a form and you don't see one, tell Claude. It then confirms the details with you in the chat.

### Expand opens full screen, not the side panel

Claude's side panel isn't available in every organization or conversation, and a narrow window opens full screen too. The card works the same either way.

## References

- [Outbound Call Dispatch](../api/dispatch.mdx)
- [Tools Overview](../../getting-started/tools-overview.mdx)
- [API Keys](../../developer/api-keys.mdx)
- [Model Context Protocol](https://modelcontextprotocol.io)
- [Privacy policy](https://www.dronahq.com/privacy/)
- Support: [inquiries@dronahq.com](mailto:inquiries@dronahq.com)