---
sidebar_position: 4.6
title: "Memory"
pagination_prev: null
---

# Memory

Memory controls what a chat agent remembers. **Long-term memory** keeps facts across conversations: what a user has told the agent about themselves, and the business details that came up while helping them. **Short-term memory** controls how much of the current conversation the agent sees with each new message.

This page describes memory in chat agents.

## Where to Find It

In the agent builder, open the **Memory** section. It has two parts, **Long-Term Memory** and **Short-Term Memory**. Changes save on their own about two seconds after you stop editing.

## Long-Term Memory

| Setting | What it does | Default |
|---------|--------------|---------|
| Remember User Preferences | Remembers lasting facts the user shares about themselves and uses them to personalize replies. These memories belong to the user and are available to every agent in your workspace. | Off |
| Remember Agent Context | Remembers lasting business facts from the agent's own replies to this user. These memories are kept for this user and this agent only, and are not shared with other agents. | Off |
| Custom Memory Instructions for Agent Context (Optional) | Shown when **Remember Agent Context** is on. Your own rules for what the agent should remember, added to its built-in rules for agent context. | Empty |

### What Gets Remembered

The agent keeps only facts that are likely to still be true and useful a month from now.

**User preferences** come only from the user's own words:

- Who they are: name, location, family and close relationships
- Lasting likes and dislikes, stated as general preferences
- Their job, company, industry and skills
- Ongoing health and lifestyle facts, such as allergies or dietary needs
- Regular commitments and long-running projects
- How they like to be spoken to: language, tone, format
- Values they state as their own

It skips one-time requests, passing moods, hypotheticals, facts about other people, and anything the agent said that the user only agreed with.

**Agent context** comes only from the agent's own replies:

- Business rules and policies
- Step-by-step procedures
- Limits, thresholds, prices and deadlines
- How cases are routed or escalated
- Product and service details
- Systems and tools the business uses
- Business terms and categories
- Compliance standards

It skips greetings, one-time confirmations, status updates and anything true only for one conversation. Use **Custom Memory Instructions for Agent Context** to tell the agent what else matters to your business, for example which data points to always keep.

### When Memory Is Saved and Used

- **Saved:** after each reply, the agent reviews the user's last message and its own reply, and saves any facts worth keeping.
- **Used:** before it answers, the agent looks up the memories that relate to the user's new message and reads them along with the conversation.

### Who the User Is

Memories are tied to the person chatting with the agent:

| How the agent is shared | Whose memories are used |
|-------------------------|-------------------------|
| Private access | The signed-in user |
| Secure Embed | The user named by `user_email` in your identity token |
| Test chat in the builder | You, the builder |

:::warning
With **Public** access, visitors don't sign in, so memory treats every visitor as one user: the account that made the agent public. Facts one visitor shares can then come up in another visitor's chat, and in that account's own chats. If the agent remembers users, share it with [Private Access](/agents/getting-started/share-and-access-overview/private-access) or [Secure Embed](/agents/getting-started/share-and-access-overview/secure-embed).
:::

## Short-Term Memory

| Setting | What it does | Default | Limits |
|---------|--------------|---------|--------|
| Recent Context Window | How many of the user's earlier messages, with the agent's replies to them, are sent along with each new message. Older messages are left out. Higher values keep more of the conversation in view but use more tokens. | 3 | 1 to 10 |
| Summarize past messages | Condenses the messages that fall outside **Recent Context Window** into a running summary, which the agent reads with each new message. This keeps older context while using fewer tokens. | Off | |

## View and Delete Memories

When either long-term option is on, the builder's test chat shows a **Memory** button (brain icon). It opens your memories:

- **User Memories**, shown when **Remember User Preferences** is on.
- **Agent Memories**, shown when **Remember Agent Context** is on.

The list shows the memories saved for you, the signed-in builder, with the date of each. Use the refresh button to load new ones.

To delete a memory, click its delete icon, then **Yes, delete**. This can't be undone. Memories can't be edited; delete a wrong one and the agent can learn the right fact again.

## What's Next

- [Knowledge Base](/agents/getting-started/knowledge-base) — Give the agent your own content to answer from.
- [Private Access](/agents/getting-started/share-and-access-overview/private-access) — Share the agent with signed-in users.
- [Secure Embed](/agents/getting-started/share-and-access-overview/secure-embed) — Embed the agent in your app with each user's identity.
