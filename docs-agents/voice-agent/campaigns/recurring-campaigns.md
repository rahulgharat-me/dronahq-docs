---
sidebar_position: 4
title: "Recurring Campaigns"
---

# Recurring Campaigns

A recurring campaign dials the same contact list on a repeat: every day, on chosen weekdays, or on chosen dates each month, at a set time. Each time it repeats, it creates a **run**, an ordinary campaign with its own call log and results.

This page covers creating a recurring campaign, the repeat rule, runs, pausing, resuming and ending, cancelling one run, editing, and reserved slots.

## How It Works

| | Recurring campaign | Run |
|---|---|---|
| What it is | A template (contacts, agent, phone number, call settings) plus the repeat rule. It never dials by itself. | One dial of the list on one date. |
| Where you find it | The **Recurring** tab of the **Campaigns** page. | The **Campaigns** tab, next to your other campaigns. |
| Statuses | **Active**, **Paused**, **Ended** | The [campaign statuses](/agents/voice-agent/campaigns/managing-campaigns#campaign-statuses), plus **Skipped** |

- There is **one upcoming run at a time.** The first is scheduled when you create the recurring campaign. Each next one is scheduled when the previous run starts.
- Each run is a copy of the template at the time it was created. Its results stay on the run.
- On the **Campaigns** tab, a run shows its date next to the name and a repeat icon. Set the type filter to **Recurring** to list only runs.
- A run's page says **Part of a recurring campaign** with the run's date, and links to it with **View recurring campaign →**.

## Create a Recurring Campaign

1. Go to **Campaigns**, open the **Recurring** tab, and click **Add Campaign**.
2. Fill in the campaign name, phone number, agent, contacts and call settings, as in the [Campaign Quickstart](/agents/voice-agent/campaigns/quickstart).
3. Tick **Campaign schedule** and choose the **Timezone**.
4. Make sure **Repeat this campaign** is ticked. It is already ticked when you start from the **Recurring** tab. The start date picker is replaced by the repeat rule.
5. Set the [repeat rule](#the-repeat-rule).
6. Optionally, tick **Allowed time window** and set the hours calls may go out.
7. Optionally, set **Reserve dedicated slots**. See [Reserved Slots](#reserved-slots).
8. Check the summary at the bottom of the rule. It describes the rule in words and lists the next runs.
9. Click **Create Recurring Campaign**.

You can also tick **Repeat this campaign** when you [relaunch](/agents/voice-agent/campaigns/managing-campaigns#relaunch-a-finished-campaign) a finished campaign. If the carried-over list has phone numbers only, the form warns you, because every future run would use that list. Upload the original CSV to keep your variables.

:::warning Set the time inside the calling window
**Carry forward remaining calls to the next day** is not offered for recurring campaigns. A contact that isn't dialed before the window closes is skipped for that run. A run that starts outside its window skips every contact, so set **At** to a time inside the window.
:::

## The Repeat Rule

| Setting | What it does | Default and limits |
|---|---|---|
| **Repeat every** | **Day**, **Week** or **Month**. | **Day** |
| **At** | The time each run starts, in the campaign's timezone. Minutes are offered in 5-minute steps. | 09:00 AM |
| **On these days** | Week only. The weekdays to run on. **Every day** and **Mon–Fri** select a whole set at once. | Mon–Fri |
| **Only in these weeks of the month** | Week only. Narrows the weekdays to their 1st, 2nd, 3rd, 4th, 5th or **Last** occurrence in the month. For example, Saturday with 2nd and 4th runs on the 2nd and 4th Saturday. | Empty: every week |
| **On these dates** | Month only. The dates to run on, 1 to 31. **1st**, **15th** and **1st & 15th** select common sets. | 1st |
| **Last day of month** | Month only. Runs on the last day of each month, whatever its date. It can't be combined with specific dates. | Off |
| **Starts on a date** | No run before this date. | Off: runs start from the next matching time |
| **Ends on a date** | No run after this date. | Off: no end |
| **Skip a run if the previous one is still in progress** | See [Overlapping Runs](#overlapping-runs). | On |

- At most **one run per day**. There is no hourly repeat.
- **A date a month doesn't have is skipped, not moved.** A rule on the 31st doesn't run in February or in 30-day months. Use **Last day of month** to run every month.
- A 5th occurrence of a weekday exists only in some months. The other months have no run for it.
- Start and end dates count as part of the range, in the campaign's timezone.
- A recurring campaign ends by itself once its rule has no runs left and its last run has finished.

## Overlapping Runs

With **Skip a run if the previous one is still in progress** ticked, a run whose start time comes while the previous run is still queued, running or paused doesn't dial. This includes a previous run that is waiting between retry attempts. The skipped run is recorded as **Skipped**, and the recurring campaign's page shows the reason.

Untick it to let runs overlap. A long contact list can then leave several runs dialing at once, all sharing the same call capacity.

## The Recurring Tab

The **Recurring** tab lists your recurring campaigns.

| Column | What it shows |
|---|---|
| **Recurring campaign** | The name. A tag shows reserved slots, if any. |
| **Repeats** | The rule in words. |
| **Agent** | The voice agent. |
| **Contacts** | How many contacts each run dials. |
| **Next run** | When the upcoming run starts. |
| **Status** | **Active**, **Paused** or **Ended**. |

The icons at the end of each row edit, pause, resume or end the recurring campaign. Filter by status (**All**, **Active**, **Paused**, **Ended**) or use **Search by name**.

Click a row to open the recurring campaign's page. It shows the status, the rule, the next run, the contact count and any reserved slots, with **Edit**, **Pause** or **Resume**, and **End**. Below are two tables, **Upcoming run** and **Past runs**:

| Column | What it shows |
|---|---|
| **Date** | The run's date. |
| **Start** | When it starts or started. |
| **Status** | The run's campaign status. |
| **Contacts** | The run's total calls, as on its campaign page. |
| **Picked up** | Answered calls. For a skipped run, or one cancelled by a pause, end or rule change, the reason is shown instead. |
| **Actions** | The same actions as any campaign in that status. |

Click a run to open its campaign page.

## Pause, Resume and End

| Action | What happens |
|---|---|
| **Pause** | No further runs start. The upcoming run is withdrawn and shows as **Cancelled**. A run that is dialing carries on. To stop it, open the run and click **Stop**. |
| **Resume** | Runs are scheduled again. A run the pause withdrew comes back if its time is still ahead. A run whose time passed while paused doesn't dial late. The next date is scheduled instead. |
| **End** | Permanent. No further runs are created, and the upcoming run is cancelled. Runs already in progress finish normally. Any reserved slots return to the shared pool. To dial the list again, create a new recurring campaign. |

1. On the **Recurring** tab or the recurring campaign's page, click **Pause**, **Resume** or **End**.
2. Confirm with **Pause recurring campaign**, **Resume recurring campaign** or **End recurring campaign**.

:::warning Pausing a run is not pausing the recurring campaign
**Pause** and **Stop** on a run act on that run only. The recurring campaign keeps creating runs. To stop new runs, pause or end the recurring campaign itself.
:::

## Cancel One Run

To skip the upcoming run, click **Cancel** on it. The **Cancel this run** dialog asks how far to go:

| Option | Button | What happens |
|---|---|---|
| **Cancel this run only** | **Skip this run** | No calls are placed for this run. The recurring campaign continues, and its following run is scheduled right away. |
| **Cancel this run and all future runs** | **End recurring campaign** | Ends the recurring campaign. No further runs are created. |

**Cancel this run only** is selected by default. Click **Keep this run** to close the dialog without changes. A run that has already started dialing may not be cancelled immediately.

## Change One Run

The upcoming run is an ordinary scheduled campaign, so you can [edit it](/agents/voice-agent/campaigns/managing-campaigns#edit-a-scheduled-campaign) on its own. The change applies to that run only. Its timezone and start time are set by the repeat rule. To move it, edit the recurring campaign, or cancel the run to skip it.

## Edit a Recurring Campaign

1. Click **Edit** on the recurring campaign's page, or the pencil icon on its row.
2. In the **Edit Recurring Campaign** panel, change what you need: **Name**, **Voice agent**, **Outbound number**, **Contacts**, call settings, **Timezone**, the repeat rule, **Allowed time window** and **Reserve dedicated slots**.
3. To apply the changes to the run already scheduled too, tick **Also apply to the already-scheduled run**. On a paused recurring campaign, the box reads **Also apply to the run that comes back when you resume**.
4. Click **Save Changes**.

Where your changes land:

- **A change to the repeat rule reschedules the upcoming run** to the new rule's next date and time.
- **Every other change**, including a new contact file and new call settings, **applies to runs created after you save**. The run already scheduled keeps its old settings, unless you tick the box in step 3, or open that run and edit it.
- A run that is already dialing is never changed.
- An ended recurring campaign can't be edited.

**Contacts** shows how many contacts are in every run. Click **Replace contact file** to upload a new list. Replacing the file also lets you choose the dialed columns again. Keeping it leaves the contacts and the phone number columns unchanged.

## Reserved Slots

A recurring campaign can have call slots of its own, so its runs don't compete with other campaigns. Set **Reserve dedicated slots** when you create or edit it.

- Every run dials from the reserved slots instead of the shared pool, until the recurring campaign ends.
- Leave the field empty to use the shared pool.
- The hint under the field shows how many slots are free to reserve.
- A single run can't have a reservation of its own. It uses the recurring campaign's.
- Ending the recurring campaign returns its slots to the shared pool.

Reserved slots can also be added, changed and removed from **Allocations** on the **Campaigns** page. See [Reserved Slots for Campaigns](/agents/voice-agent/concurrency#reserved-slots-for-campaigns).

## From the API

Every action on this page is available in the [Campaign API](/agents/voice-agent/api/campaigns#recurring-campaigns): [create](/agents/voice-agent/api/campaigns#create-a-recurring-campaign), the [repeat rule](/agents/voice-agent/api/campaigns#the-repeat-rule), [edit](/agents/voice-agent/api/campaigns#edit-a-recurring-campaign), [replace contacts](/agents/voice-agent/api/campaigns#replace-a-recurring-campaigns-contacts), and [pause, resume and end](/agents/voice-agent/api/campaigns#pause-resume-and-end). Reserved slots can't be set through the API.

## What's Next

- [Managing Campaigns](/agents/voice-agent/campaigns/managing-campaigns): Control each run like any campaign.
- [Concurrency Management](/agents/voice-agent/concurrency): Share call capacity between campaigns.
- [Campaign Overview](/agents/voice-agent/campaigns/overview): Read a run's results.
