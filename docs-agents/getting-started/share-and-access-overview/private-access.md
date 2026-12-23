---
sidebar_position: 2
title: "Private Access"
pagination_prev: null
---
import VideoEmbed from "@site/src/components/VideoEmbed";
import Image from "@site/src/components/Image";
import VersionedLink from '@site/src/components/VersionedLink';
import ArrowRight from '@site/static/icons/arrow_right.svg';
import Thumbnail from '@site/src/components/Thumbnail';

# Private Access

When your agent's access is set to **Private**, it is not accessible to the public. Only users you explicitly grant access to, either by invite or via a verified JWT, can open and interact with it.

<figure>
  <Thumbnail src="/img/agent-share-access/private-access.png" alt="Diagram of Secure Embed Sharing" width='100%'/>
  <figcaption align = "center"></figcaption>
</figure>

This is the right mode for internal tools, gated products, or any agent that should only be available to a known set of users.

To configure access, open your agent and click **Share** in the top bar. Under **Access**, select **Private — Only users you choose can access**.

The right-hand panel gives you two ways to grant access:

- **Invite Users** — manually invite individuals or groups by email
- **Secure Embed** — programmatically identify users via a signed JWT (no DronaHQ account needed)

---

## Before you share

The **Share** panel works only when both of these are true:

- **The agent has been published at least once.** Until then, the panel shows "Please publish the agent to enable sharing." See [Publish Your Agent](/agents/getting-started/introduction#step-5-publish-your-agent).
- **The agent's Chat trigger is enabled.** Every agent has a **Chat** trigger. If it is disabled, the panel shows "The chat trigger is currently disabled" and greys out the Chat URL, access and embed settings. To enable it, click **Go to Triggers**, open the menu on the **Chat** row and click **Enable**.

:::warning
Disabling the Chat trigger doesn't stop a chat link you have already shared from working. To stop people from using the agent, remove their access as described below.
:::

---

## Invite Users

The **Invite Users** tab lets you grant access to specific people or groups in your DronaHQ workspace.

### Inviting by email or group

1. Open the Share panel and go to the **Invite Users** tab.
2. Click the **Search email or group** field. A list of your workspace's users and groups opens.
3. Type to filter the list, then tick the users and groups you want. To give everyone in the workspace access, tick **Access to all users**.
4. Click **Provide Access**. The button shows how many users and groups you picked.

Access applies right away. People sign in with their DronaHQ account to use the agent.

:::warning
The **Invite** button next to the search field doesn't grant access. Pick users and groups from the list and click **Provide Access**.
:::

The list shows only people who are already in your workspace. To add someone new, click **User Management**: it opens **Manage Users** in a new tab, where you can add them to the workspace. Then come back and give them access.

### Managing existing users

The **Invite Users** tab lists **Users who have access** and **Groups who have access**. To remove a user or group, hover over its row and click the trash icon. If you gave access to all users, the tab shows a single **Access to all users** row instead; its trash icon removes that access.

:::tip
Use groups to manage access at scale. Give a team's group access once instead of adding people one by one.
:::

On a Private agent, Ready Tools such as Gmail or Slack can act with each user's own account. See [Require Individual User Login](/agents/getting-started/tool-options#require-individual-user-login).

---

## Secure Embed

The **Secure Embed** tab is for embedding the agent in your own product and identifying users via a signed JWT — without requiring them to have a DronaHQ account.

This is the right approach when:

- You want to embed the agent in your own application
- Your users have accounts in your system, not DronaHQ
- You need per-user conversation history scoped to your own identity

For the full Secure Embed setup — including how to generate your Identity Secret, sign a JWT, embed the agent via iframe, and handle token refresh — see the [Secure Embed documentation](/agents/getting-started/share-and-access-overview/secure-embed).

---

## Choosing Between Invite Users and Secure Embed

| | Invite Users | Secure Embed |
| --- | --- | --- |
| **User needs a DronaHQ account** | Yes | No |
| **Access is managed in DronaHQ** | Yes | No — managed in your app |
| **Best for** | Internal teams, org members | Customer-facing or embedded products |
| **Identity source** | DronaHQ account | Your own auth system (JWT) |
| **Per-user conversation history** | Yes | Yes |

---
