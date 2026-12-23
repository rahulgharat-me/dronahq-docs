---
sidebar_position: 2
title: "Public Access"
pagination_prev: null
---
import VideoEmbed from "@site/src/components/VideoEmbed";
import Image from "@site/src/components/Image";
import VersionedLink from '@site/src/components/VersionedLink';
import ArrowRight from '@site/static/icons/arrow_right.svg';
import Thumbnail from '@site/src/components/Thumbnail';

# Public Access

When you set your agent's access to **Public**, anyone with the link can open and interact with it — no DronaHQ account, no invite needed. This is the right mode when your agent is intended for broad audiences such as a website visitor, a customer, or an anonymous user.

<figure>
  <Thumbnail src="/img/agent-share-access/public-access.png" alt="Diagram of Secure Embed Sharing" width='100%'/>
  <figcaption align = "center"><i> Public Access</i>
  </figcaption>
</figure>

DronaHQ gives you three ways to share a public agent:

- **Chat URL** — a direct link you can share anywhere
- **Embed Code** — an `<iframe>` snippet to drop into any webpage
- **Chat bubble script** — a floating chat widget that overlays your site

To configure access, open your agent and click **Share** in the top bar. Under **Access**, select **Public — Anyone with the link can access**. A **Make agent public?** dialog explains that public agents can't require user logins: switching to Public turns off **Require User Login** for the tools attached to the agent. Click **Make Public & Disable Login** to confirm.

---

## Before you share

The **Share** panel works only when both of these are true:

- **The agent has been published at least once.** Until then, the panel shows "Please publish the agent to enable sharing." See [Publish Your Agent](/agents/getting-started/introduction#step-5-publish-your-agent).
- **The agent's Chat trigger is enabled.** Every agent has a **Chat** trigger. If it is disabled, the panel shows "The chat trigger is currently disabled" and greys out the Chat URL, access and embed settings. To enable it, click **Go to Triggers**, open the menu on the **Chat** row and click **Enable**.

:::warning
Disabling the Chat trigger doesn't take down a public chat you have already shared: the link, the embed code and the chat bubble keep working. To stop public access, set **Access** to **Private** before you disable the trigger.
:::

---

## Chat URL

The Chat URL is a direct, shareable link to your agent. You can copy it and send it via email, Slack, documentation, or any other channel.

```
https://agents.dronahq.com/chat/<chat-id>
```

### Setting a friendly name

By default the URL contains your agent's unique chat ID. You can replace it with a human-readable slug using **Set friendly name**:

1. In the Share panel, find the **Set friendly name** field
2. Enter a name — no spaces, no special symbols (e.g. `support-bot`, `onboarding-helper`)
3. Click **Save**

Your agent will then be accessible at:

```
https://agents.dronahq.com/chat/<your-friendly-name>
```

:::note
Friendly names must be unique across DronaHQ. If the name is taken, you see "Friendly name already exists" and need to choose another.
:::

The chat ID keeps working after you set a friendly name, so links you shared before still open the agent.

---

## Embed Code

The Embed Code lets you place the agent inside any webpage as an inline iframe. The Share panel generates the snippet automatically — just copy and paste it into your HTML. The snippet uses the chat ID; you can replace it with your friendly name.

```html
<iframe
  src="https://agents.dronahq.com/chat/<chat-id-or-friendly-name>"
  width="600"
  height="400"
  frameborder="0">
</iframe>
```

### Customising the iframe

You can adjust the `width` and `height` attributes to fit your layout. For a fully responsive embed, use CSS instead:

```html
<div style="position: relative; width: 100%; padding-bottom: 66%;">
  <iframe
    src="https://agents.dronahq.com/chat/<chat-id-or-friendly-name>"
    style="position: absolute; inset: 0; width: 100%; height: 100%; border: none;">
  </iframe>
</div>
```

---

## Chat Bubble Script

The Chat bubble script adds a floating chat button to your site. When a visitor clicks it, the agent opens as an overlay — without navigating away from the page.

Copy the script from the Share panel and paste it before the closing `</body>` tag on any page:

```html
<script
  src="https://agents.dronahq.com/chat-bubble.js"
  data-chat-id="<chat-id>"
  data-color="#000000"
  data-position="right"
  data-icon="">
</script>
```

### Script attributes

| Attribute       | Description                                                               |
| --------------- | ------------------------------------------------------------------------- |
| `data-chat-id`  | The chat ID from your agent's Chat URL, filled in by the Share panel. Your friendly name also works. |
| `data-color`    | Hex colour of the chat bubble button, filled in from **Chat bubble button color** |
| `data-position` | Position of the bubble on screen — `right` or `left`, filled in from **Align chat bubble button** |
| `data-icon`     | Image for the bubble button, filled in from **Chat Bubble Icon**          |

The Share panel fills these attributes from the **Style** tab of the [Chat Interface](/agents/getting-started/chat-interface#style) page. For all the options, see [Standard Embed](/agents/getting-started/share-and-access-overview/standard-embed#chat-bubble-script).


---
