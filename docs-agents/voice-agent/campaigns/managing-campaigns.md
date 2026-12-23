---
sidebar_position: 3
title: "Managing Campaigns"
---

# Managing Campaigns

Once a campaign exists, you control it from the **Campaigns** page and from the campaign's own page. This page covers what each status means and the actions each status offers: pause, resume, stop, cancel, edit, relaunch, adding contacts and launching them. It also covers call notes.

To create a campaign, see the [Campaign Quickstart](/agents/voice-agent/campaigns/quickstart). For campaigns that repeat on a schedule, see [Recurring Campaigns](/agents/voice-agent/campaigns/recurring-campaigns).

## Where the Controls Are

- **The Campaigns page.** Each row ends with icons for the actions its status allows. Hover over an icon to see its name. Use the status filter, the type filter (**All types**, **Non recurring**, **Recurring**) and **Search by campaign name** to find a campaign.
- **The campaign's page.** Click a row to open it. The **Actions** group sits next to the **Status** chip. This page also has **Add contacts** and **Launch**, which the list does not.

Every action that changes a campaign asks you to confirm it first. If the action is no longer allowed, for example because the campaign started while the dialog was open, the message says what to do instead.

## Campaign Statuses

| Status | What it means | Actions |
|---|---|---|
| **Scheduled** | Has a start time. Nothing has been dialed yet. | **Edit**, **Cancel** |
| **Queued** | Launched, just before the first calls go out. | **Pause**, **Stop** |
| **Running** | Dialing, or waiting between auto-retry attempts. | **Pause**, **Stop** |
| **Paused** | Held. No new calls are placed. | **Resume**, **Stop** |
| **Completed** | Every contact reached a final outcome. | **Relaunch** |
| **Stopped** | Ended early with **Stop**. It can't be resumed. | **Relaunch** |
| **Cancelled** | Cancelled before it started. Nothing was dialed. | None |
| **Failed** | The campaign could not be started. | **Relaunch** |
| **Skipped** | A run of a recurring campaign that never dialed. The campaign's page shows why. | None |

**Configuration** is offered in every status. It opens the **Campaign Configuration** panel, a read-only view of the campaign's settings and contacts.

:::note Counts keep moving after a pause or stop
Calls that are already connected finish normally, so the numbers keep settling for a few minutes after the status changes. While that happens, the campaign's page shows how many calls are still in progress.
:::

## Pause and Resume

Pause holds a **Queued** or **Running** campaign.

1. Click **Pause**.
2. Click **Pause campaign** to confirm.

No new calls are placed. Calls already in progress finish on their own.

To continue, click **Resume**, then **Resume campaign**. Dialing continues with the contacts not yet called. Contacts that were waiting for an auto-retry are rescheduled. Contacts carried forward to the next day are dialed during the calling window.

## Stop

Stop ends a **Queued**, **Running** or **Paused** campaign early. A stopped campaign can't be resumed.

1. Click **Stop**.
2. To also end the calls that are connected right now, tick **Also disconnect calls already in progress**. The button changes to **Stop & disconnect**.
3. Click **Stop campaign** (or **Stop & disconnect**) to confirm.

Contacts not yet called are not called. This includes contacts waiting for a retry and contacts waiting for the next calling window. Without the option, calls in progress finish on their own. With it, they are hung up, and the person on the line hears the call end. Disconnecting is best effort, so a call can still finish on its own.

## Cancel a Scheduled Campaign

Cancel stops a **Scheduled** campaign before it starts.

1. Click **Cancel**.
2. Click **Cancel campaign** to confirm.

The campaign moves to **Cancelled** and no calls are placed. This can't be undone. To change a scheduled campaign instead of cancelling it, use **Edit**.

On a run of a recurring campaign, **Cancel** asks whether to skip only that run or end the recurring campaign. See [Cancel One Run](/agents/voice-agent/campaigns/recurring-campaigns#cancel-one-run).

## Edit a Scheduled Campaign

You can change a campaign while it is **Scheduled**.

1. Click **Edit**. The **Edit Campaign** panel opens with the campaign's current settings.
2. Change what you need:
   - The campaign name, phone number and agent.
   - The contacts. Choose **Replace** to swap the whole list for a new one and choose the dialed columns again. Choose **Append list** to add contacts to the ones already there. The dialed columns stay as they are.
   - The call settings: the variable mapping under **Properties** and auto-retry.
   - The schedule: **Timezone**, **Start date & time**, **Allowed time window** and **Carry forward remaining calls to the next day**.
3. Click **Save Changes**.

| Rule | Details |
|---|---|
| Start time | A changed start time must be at least **2 minutes** from now. |
| Schedule | **Campaign schedule** stays ticked. A scheduled campaign always has a start time. To stop it from running, cancel it. |
| Dialed columns | The columns that hold the phone number and the alternate number can't change unless you replace the contacts. |
| Too late | If the campaign starts before you save, the save is refused and nothing changes. |

On a run of a recurring campaign, the timezone and start time are set by the repeat rule, and carry forward isn't offered. To move the run, [edit the recurring campaign](/agents/voice-agent/campaigns/recurring-campaigns#edit-a-recurring-campaign), or cancel the run to skip it.

To edit a scheduled campaign through the API, see [Edit a scheduled campaign](/agents/voice-agent/api/campaigns#edit-a-scheduled-campaign) and [Replace contacts](/agents/voice-agent/api/campaigns#replace-contacts).

## Relaunch a Finished Campaign

Relaunch creates a new campaign from a **Completed**, **Stopped** or **Failed** one. The original campaign and its results don't change.

1. Click **Relaunch**. The **Relaunch Campaign** panel opens, filled in from the original campaign.
2. Check the prefilled values:
   - The name, with ` (relaunch)` added. A long name is shortened to keep within 50 characters.
   - The same agent, phone number and call settings.
   - The original contacts. A message under the upload button says how many came across.
3. Change what you need. To use a new list, choose **Replace** and upload a CSV. To add to the carried-over list, choose **Append list**.
4. The schedule starts off. Leave it off to start dialing straight away, or tick **Campaign schedule** to set a start time.
5. Click **Relaunch Campaign**. If you set a start time, the button reads **Schedule Campaign**.

:::warning Without auto-retry, only the phone numbers come back
A campaign keeps every column of its CSV only when it had auto-retry on. Otherwise, the relaunch gets each contact's phone number and alternate number, and variables mapped to other columns are left unmapped. The panel warns you when this happens. Upload the original CSV to get your variables back.
:::

If the original agent or phone number no longer exists, that field is left empty and you choose another one.

When you relaunch from a campaign's page, you are taken to the new campaign.

Through the API, the same copy is made with `duplicate_from_campaign_uuid`. See [Duplicate a campaign](/agents/voice-agent/api/campaigns#duplicate-a-campaign).

## Add Contacts to an Existing Campaign

You can add contacts to a campaign after it is created, even after it has finished. Open the campaign's page and use **Add contacts**. The button appears when the campaign can take contacts.

1. Click **Add contacts**. If the campaign is dialing its list, the **Pause to add contacts** dialog opens first. Click **Pause and continue**.
2. In the **Add contacts** panel, under **Contact file (CSV)**, click **Choose a CSV file**.
3. Pick the **Phone number column**, and the **Alternate number column (optional)** if your file has one.
4. Under **Agent variables**, point each variable at a column in the new file, or leave it unmapped to use the agent's own value.
5. Click the add button. It shows how many contacts will be added, for example **Add 12 contacts**.

What happens next depends on the campaign:

| Campaign | What happens to the new contacts |
|---|---|
| Dialing its list | The campaign is paused before you add them, and stays paused until you resume it. |
| Waiting between retry attempts | Nothing is dialing, so the new contacts are dialed straight away. |
| Scheduled | They are added and dialed when the campaign starts. |
| Finished | They are added but not called. Use **Launch** to dial them. |

A number that is already in the campaign is skipped, so uploading an overlapping list doesn't call anyone twice. An invalid number is added, but skipped when dialed.

Through the API, see [Add contacts](/agents/voice-agent/api/campaigns#add-contacts).

## Launch Added Contacts

**Launch** dials contacts that were added to a finished campaign. It appears on the campaign's page when the campaign is **Completed**, **Stopped**, **Failed** or **Cancelled** and has contacts nobody has dialed yet.

1. Click **Launch**.
2. Click **Launch campaign** to confirm.

The campaign goes back to **Running**, and its end time is cleared. Contacts that were already called are not dialed again. The campaign keeps its agent, phone number, auto-retry and calling window. On a cancelled campaign, nothing was ever dialed, so Launch dials the whole list.

## When a Campaign Isn't Dialing

If dialing is held up for a reason you can't see from the status, the campaign's page shows a banner that explains it. One case needs you to act: every campaign slot in your workspace is reserved for other campaigns. The banner then has a **Manage allocations** button. Free some reserved slots, or raise the **Campaigns** share. See [Concurrency Management](/agents/voice-agent/concurrency#reserved-slots-for-campaigns).

## Call Notes

A call note is a short note your team leaves on a campaign call, for example "Agent missed the price objection here."

1. Open the campaign's page and click a call in the call log.
2. In the call's details, type in the **Notes** box.
3. Click outside the box, or press **Ctrl+Enter** (**⌘+Enter** on a Mac), to save. Press **Esc** to discard what you typed.

| Detail | Behavior |
|---|---|
| Length | Up to **2,000** characters. A counter appears as you get close. |
| Who and when | After a save, the box shows who last edited the note and when. |
| Clearing | Delete the text and save to remove the note. |
| Reading | In the call log, the **Notes** column shows an icon on calls that have a note. Hover over it to read the note, or click **Copy note**. |
| Retention | Notes are kept for **30 days**, like the call itself. |

If a save fails, your text stays in the box and a **Retry** link appears.

Notes are written from the campaign's call log only. For everything else in the call's details, see [Call Logs](/agents/voice-agent/builder/call-logs#call-details). To set notes from code, see [Call note](/agents/voice-agent/api/campaigns#call-note).

## What's Next

- [Recurring Campaigns](/agents/voice-agent/campaigns/recurring-campaigns): Run the same list daily, weekly or monthly.
- [Concurrency Management](/agents/voice-agent/concurrency): Control how many campaign calls run at once.
- [Campaign Overview](/agents/voice-agent/campaigns/overview): Read a campaign's results.
- [Campaign API](/agents/voice-agent/api/campaigns): Do all of this from your own systems.
