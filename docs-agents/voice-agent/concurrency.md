---
sidebar_position: 6
title: "Concurrency Management"
---

# Concurrency Management

Concurrency is how many voice calls your workspace can have going at the same time. The **Concurrency Management** page sets how that capacity is split between campaigns, the public API and web calls, how long extra calls wait for a free slot, and which campaigns get slots of their own. The **Live Call Monitor** shows how much is in use right now.

To open it, choose **Concurrency Management** under **Voice** in the left menu.

## Total Capacity

The **Concurrent Call Capacity** card shows the most calls your workspace can run at once. It is your plan's capacity plus any active add-ons. When you have add-ons, the card shows both parts, for example `8 plan + 4 add-on`.

- **Manage add-ons** opens your plan page, where you can add capacity. See [Reserved Concurrency](/agents/workspace/billing#reserved-concurrency).
- **View live monitor** opens the [Live Call Monitor](#live-call-monitor).

These settings apply to campaign calls, API calls, test calls, web calls and inbound calls on SIP trunk numbers. Inbound calls on Plivo and Telnyx numbers are not held back by them.

:::note Before your first save
Until someone saves this page, your workspace uses the platform defaults, and a banner says so. The values on the page are those defaults. Save to keep your own.
:::

## Split Capacity Between Channels

The **Channel Capacity Allocation** card divides the total into three shares. Each is a percentage, and the three always add up to 100%. Under each slider you see the percentage and the number of calls it gives.

| Share | What it covers | When the share is full |
|---|---|---|
| **Campaigns** | Calls placed by [campaigns](/agents/voice-agent/campaigns/managing-campaigns), one-off and recurring. | Calls wait in the queue. |
| **Public API** | Calls from the [Outbound Call Dispatch API](/agents/voice-agent/api/dispatch), test calls, whether placed through the API or from the app, and [inbound calls on SIP trunk numbers](/agents/voice-agent/telephony/sip-trunks/manage-incoming-calls#call-capacity). | Dispatch calls wait in the queue. Test calls and inbound calls are refused straight away. |
| **Web Widget** | Web calls: the **Playground**, your published widget and shared pages, and [web call links](/agents/voice-agent/api/web-call-links). | Refused straight away. Web calls never queue. |

To change the split:

1. Drag a slider. The change is spread evenly over the other two shares.
2. To keep a share fixed while you move the others, click **Lock slider** under it. It then reads **Locked**. Locks are remembered in your browser only.
3. Optionally, write a **Change Note (optional)** to say why, for example "more API calls for the weekend".
4. Click **Save Changes**.

| Rule | Details |
|---|---|
| Whole calls | Each share's percentage is turned into a whole number of calls, and the three always add up to the total. |
| Added capacity | Capacity you add later is split by the same percentages. |
| Calls in progress | Lowering a share never ends a call. If more calls are running than the new limit allows, a banner says so, and the extra drains as calls end. |
| Reserved slots | The **Campaigns** share can't go below the slots reserved for campaigns. A warning appears under the slider and **Save Changes** is disabled until you free some slots. |
| Unsaved changes | Leaving the page with unsaved changes asks you to confirm. |

**Configuration History**, at the bottom of the page, lists the last 20 saves: **When**, **By**, **Total**, **Campaign %**, **API %**, **Web %** and **Reason**, the change note.

## Overflow Queue

When the **Campaigns** or **Public API** share is full, new calls for it wait in a queue for a slot to free up. The **Overflow Queue Settings** card controls that queue. It appears when either share is above 0%.

| Setting | What it does | Limits |
|---|---|---|
| **Maximum Queue Size** | The most calls that can wait at once in each queue. A call that arrives when its queue is full is refused instead of waiting. | At least 1 |
| **Queue Timeout (sec)** | How long each waiting call waits for a slot, counted from when it joined the queue. A call still waiting then fails. | At least 1 second |

- **Each queue has its own size.** The **Public API** has one queue, the shared campaign pool has one, and each campaign with [reserved slots](#reserved-slots-for-campaigns) has its own.
- **Each call has its own timeout.** It is not shared between calls, and it does not add up.
- **A call that times out is not retried.** It fails without being dialed. In a campaign, it counts under **Failed to Dial**. For a dispatch, send the number again once capacity frees up.
- **Campaigns pace their calls** to the share's limit, so one campaign rarely fills its queue.
- **A Public API batch joins the queue all at once.** With a short timeout, the calls at the end of a large batch can all time out together. Send smaller batches, raise the **Public API** share, or raise the timeout.

For how queued dispatch calls show up in the API, see [Dispatch limits](/agents/voice-agent/api/dispatch#limits).

## Reserved Slots for Campaigns

You can reserve part of the **Campaigns** share for one campaign or one recurring campaign. It then dials from its own slots, and every other campaign shares what's left, the **shared pool**. Use it so an important campaign isn't slowed down by others.

Open the **Campaign Allocations** panel in any of these ways:

- Click **Manage campaign allocations** under the **Campaigns** slider.
- Click **Allocations** on the **Campaigns** page.
- Click **Manage allocations** on a campaign's banner when it can't dial because every slot is reserved.

To add a reservation:

1. Under **Add an allocation**, pick a **Campaign**. The list has campaigns that are scheduled, queued, running or paused, and recurring campaigns that are active or paused.
2. Enter the number of **Slots**.
3. Click **Add**.

The **Campaign pool** bar shows how many slots are reserved, how many are shared and the total. The table lists each reservation with its **Status**, its **Active** calls and its **Reserved** slots. Under **Actions**, use **Edit slots** to change a reservation, or **Remove** to free it.

| Rule | Details |
|---|---|
| Where slots come from | Reservations come out of the **Campaigns** share, and the shared pool shrinks by the same amount. You can't reserve more slots than the shared pool has free. |
| New dials only | Calls already in progress when you set a reservation keep running until they end. Lowering a running campaign's reservation takes effect at once. Raising it reserves the slots now, but the campaign keeps its current dialing rate until it is next launched. |
| One-off campaigns | The reservation is released when the campaign completes or is stopped. |
| Recurring campaigns | Every run uses the reservation until you remove it or the recurring campaign ends. A single run can't have its own. You can also set it with **Reserve dedicated slots** in the recurring campaign's form. See [Recurring Campaigns](/agents/voice-agent/campaigns/recurring-campaigns#reserved-slots). |
| The API | Reservations can't be set through the API. |

:::warning Leave some slots in the shared pool
If reservations take up the whole **Campaigns** share, campaigns without a reservation can't dial. Their calls wait in the queue and time out. The campaign's page shows a banner with **Manage allocations**. Raise the **Campaigns** share, or reduce a reservation.
:::

If the **Campaigns** share later becomes smaller than the reserved total, for example because capacity was removed, the panel marks the pool **Over-committed**. Raise the **Campaigns** share or reduce a reservation.

## Live Call Monitor

Click **View live monitor** to open the **Live Call Monitor**. It shows how many calls are running now against each limit.

The banner at the top gives the overall state:

| State | Meaning |
|---|---|
| **System idle** | No calls are running. |
| **Healthy** | Calls are running, with room to spare. |
| **Near capacity** | A share, or the total, is at 80% or more. |
| **At capacity** | A share, or the total, is full. |
| **Paused** | Live updates are paused. Click **Resume**. |
| **Retrying** | The monitor couldn't load the numbers and will try again. |

Below it are four cards: **Active Calls** for the whole workspace, then **Campaign**, **Public API** and **Web Widget**. Each shows the calls running against the limit and the percentage used. **Campaign** and **Public API** also show how many calls are waiting in the queue. **Web Widget** shows **No queue**, because web calls don't wait. When slots are reserved, the **Campaign** card also shows how many are shared and how many are reserved.

The monitor refreshes every 5 seconds, and **Refresh** reloads it at once. After 15 minutes without activity on the page, live updates pause and **Still watching?** asks whether to continue. Click **Yes, keep watching** to resume, or **Stay paused**.

## What's Next

- [Managing Campaigns](/agents/voice-agent/campaigns/managing-campaigns): Pause, stop and relaunch campaigns.
- [Recurring Campaigns](/agents/voice-agent/campaigns/recurring-campaigns): Reserve slots for every run of a repeating campaign.
- [Outbound Call Dispatch API](/agents/voice-agent/api/dispatch): Place calls that use the **Public API** share.
