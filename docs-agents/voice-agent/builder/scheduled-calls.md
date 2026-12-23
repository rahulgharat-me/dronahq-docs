---
sidebar_position: 10.5
title: "Scheduled Calls"
---

# Scheduled Calls

The **Scheduled Calls** tab of a voice agent lists the calls you scheduled for later through the Outbound Call Dispatch API, by sending `schedule_plan`. Use it to see what is waiting to dial and what happened once each dispatch's time came. Calls dispatched to dial at once don't appear here; find them in [Call Logs](/agents/voice-agent/builder/call-logs).

The tab is read-only. You schedule, move and cancel calls with the API: see [Scheduled dispatches](/agents/voice-agent/api/dispatch#scheduled-dispatches). The **API** button at the top of the tab shows those requests for this agent.

## The List

The tab has two lists:

| Tab | What it shows |
|-----|---------------|
| Scheduled | Dispatches still waiting for their time, soonest first |
| All | Every scheduled dispatch, before and after its time, latest first |

Times are shown in the agent's **Timezone**, or in your browser's time zone when the agent has none. Search by Dispatch ID or by phone number. The list doesn't update on its own, so reload it to see changes.

| Column | What it shows |
|--------|---------------|
| Scheduled For | When the calls dial. Hover over it to see what became of the numbers: how many are waiting, answered, unanswered, failed, still in progress or cancelled |
| Status | Where the dispatch is, as described below |
| Dispatch ID | The ID the API returned. Use the copy button next to it |
| Destination Numbers Count | How many numbers the dispatch calls |
| Created At | When the dispatch was sent |

### Status

| Status | Meaning |
|--------|---------|
| Scheduled | Waiting for its time |
| Overdue | Its time passed more than 15 minutes ago and the calls never started. They won't dial: dispatch these numbers again |
| In Progress | Its time came, and some calls are still dialing or live |
| Completed | Every number has a result |
| Missed | It started more than 15 minutes late, so nothing dialed. Each number failed with `SCHEDULE_MISSED` |
| Cancelled | Every call was cancelled before its time |

## A Dispatch's Details

Click a row to open the dispatch. The page shows its status with a short note (for example, when it dials or when it fired), its Dispatch ID, and these counts:

| Tile | What it counts |
|------|----------------|
| Total Numbers | Every number in the dispatch |
| Picked Up Calls | Calls someone answered. A call counts here as soon as it's answered |
| Unanswered Calls | Calls that ended without anyone answering |
| Voicemail Calls | Calls that reached voicemail |
| Failed Calls | Calls that couldn't be placed |

Apart from Picked Up Calls, a number counts in a tile only once its call has ended and shows in Call Logs. While calls are waiting, ringing or just ended, the tiles don't add up to the total.

Below the tiles, the dispatch's calls are listed with the same columns as [Call Logs](/agents/voice-agent/builder/call-logs). Each call appears once it ends; an answered call takes a few minutes. Click a call to open its details. While the dispatch is still changing, the page refreshes every 10 seconds.
