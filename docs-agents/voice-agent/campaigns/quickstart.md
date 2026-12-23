---
sidebar_position: 1
title: "Quickstart"
pagination_prev: null
---
import VideoEmbed from "@site/src/components/VideoEmbed";
import Image from "@site/src/components/Image";
import VersionedLink from '@site/src/components/VersionedLink';
import ArrowRight from '@site/static/icons/arrow_right.svg';
import Thumbnail from '@site/src/components/Thumbnail';



Learn how to create and launch a personalized outbound campaign in DronaHQ agentic platform for post-service feedback and follow-up calls. This guide covers campaign setup, recipient management, scheduling, and launch.

:::tip Prefer to do this from code?
Everything on this page is also available programmatically — see the [Campaign API](/agents/voice-agent/api/campaigns) to create campaigns from your CRM or scheduler, add contacts as leads arrive, and pause, resume, or stop a run from your own systems.
:::

## Prerequisites

Before you begin, ensure you have:

- A DronaHQ account with access to the agentic platform.
- A phone number added to your organization (**Phone Number** dropdown → **Add number** if none exist).
- An existing voice **Agent** configured and ready to handle calls (see the [Builder Overview](/agents/voice-agent/builder/overview)). Note that only **published agents** and **published changes** to the voice agent will be reflected during calls (see [Publish and Versions](/agents/voice-agent/builder/publish-and-versions)).
- Recipient information ready as a CSV file (up to **5 MB**), or the contacts' numbers to type in one at a time.

<figure align ="center">
  <Thumbnail src="/img/agent-campaign/add-campaign.png" alt="Add Campaign" />
  <figcaption align ="center"><i>Add Campaign</i></figcaption>
</figure>

## 1. Create a Campaign

### Open New Campaign

Navigate to **Campaigns** and click **Add Campaign** to open the **New Campaign** setup panel.

### Enter campaign details

Provide the following information:

- **Campaign name***: Give the campaign a descriptive name (e.g., **"DHQ Campaign"**).
- **Phone Number***: Select the number the calls will be placed from, or click **+ Add number** to register a new one.
- **Select Agent***: Choose the voice agent that will conduct the calls.

### Add your contacts

Upload a CSV, type contacts in, or both.

- Under **Upload CSV**, click **Choose a CSV file** and select your file.
- Use **Download template** to get a correctly formatted starter CSV if you don't have one.
- Once uploaded, a **CSV Preview** panel appears on the right showing the parsed contacts (e.g., `contact_number`, `name`, `another_var`) along with a row count.
- To type a contact in, click **Add contact** in the panel on the right. Enter the **Number**, an optional **Alternate number**, and values for the agent's variables, then click **Add contact**. Typed contacts join the list alongside any uploaded rows, and can be removed before you launch.
- Only valid rows are triggered—rows with malformed data are skipped automatically.

Through the [Campaign API](/agents/voice-agent/api/campaigns#json-contacts), contacts can also be sent as JSON instead of a CSV file.

:::info 
While adding phone numbers in the CSV, mobile number column must be in **E.164** format, with a leading `'+` and country code. For example, prefix Indian phone numbers with `'+91` (e.g., `'+919876543210`).
:::


## 2. Configure Call Settings

### Map properties

Under **Properties***, map each variable your agent expects (e.g., `mobile_number`) to the corresponding **Select CSV column**. To add or change the agent's variables, see [Variables](/agents/voice-agent/builder/variables).

Click **+ Add More** to map additional columns—for example, mapping a `greeting` column so the agent can personalize each call.

### Set up auto-retry

Enable **Auto-retry unconnected calls** to automatically redial contacts who weren't reached.

Configure the following options:

- **Retry on**: Choose the outcomes that should trigger a retry: **No Answer**, **Busy**, **Failed**, and **Voicemail**.
- **Maximum retry attempts**: Set how many times a contact should be redialed after the first call, up to **3**.
- **Retry number & intervals**: For each retry (Retry #1, Retry #2, …), choose which number to dial — `mobile_number` or `alternate_number` — and how many minutes to wait before it. `alternate_number` can be chosen only when an alternate number column is mapped under **Properties**.

## 3. Schedule the Campaign

Configure when the campaign should run:

- **Timezone**: Select the appropriate timezone (e.g., **IST: India Standard Time (UTC +5:30)**).
- **Start date & time**: Pick when the campaign should begin.
- **Allowed time window**: Tick it, then set the daily **Set a time from** and **To** times during which calls are allowed to go out (e.g., **08 AM to 08 PM**). Contacts not dialed when the window closes are skipped, unless **Carry forward remaining calls to the next day** is ticked (offered for one-time campaigns, not recurring ones). With it ticked, they are called from the window's start the next day, and every day after until the list is done or you stop the campaign.

:::note 
If scheduling is left disabled, the campaign launches immediately after creation instead of waiting for a start time.
:::

## 4. Launch the Campaign

- Review the campaign name, phone number, agent, contact count, and settings.
- Click the button at the bottom of the form to confirm. Its label depends on the form: **Launch Campaign** when no schedule is set, **Schedule Campaign** when a start time is set, **Create Recurring Campaign** when **Repeat this campaign** is ticked (see [Recurring Campaigns](/agents/voice-agent/campaigns/recurring-campaigns)), and **Relaunch Campaign** when relaunching an earlier campaign (see [Relaunch a Finished Campaign](/agents/voice-agent/campaigns/managing-campaigns#relaunch-a-finished-campaign)).

If a start date and time were set, the campaign queues and begins dialing automatically at that time within the configured calling window. Otherwise, calling starts immediately.

## Adding contacts later

You don't have to finalize the list before launching. Contacts can be added to a campaign that already exists — including one that has already finished — from the campaign's detail page or through the API.

What happens next depends on where the campaign is:

- **Still dialing its original list** — the campaign is paused so the list can be extended safely, and stays paused until you resume it.
- **Between retry attempts** — nothing is dialing, so the new contacts start right away.
- **Scheduled, or already finished** — the contacts are only staged. A scheduled campaign picks them up when it fires; a finished one dials nothing until you explicitly launch them.

Duplicates are detected against the contacts already in the campaign and withheld, so re-uploading an overlapping list will not call anyone twice.

For the steps, see [Add Contacts to an Existing Campaign](/agents/voice-agent/campaigns/managing-campaigns#add-contacts-to-an-existing-campaign).

## What's Next

- [Campaign Overview](/agents/voice-agent/campaigns/overview) — read results, recordings, transcripts, and per-call costs
- [Managing Campaigns](/agents/voice-agent/campaigns/managing-campaigns) — pause, stop, edit, relaunch, and add notes to calls
- [Recurring Campaigns](/agents/voice-agent/campaigns/recurring-campaigns) — run the same list daily, weekly, or monthly
- [Concurrency Management](/agents/voice-agent/concurrency) — control how many calls run at once
- [Campaign API](/agents/voice-agent/api/campaigns) — do all of this programmatically