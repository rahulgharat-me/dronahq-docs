---
sidebar_position: 2
title: "Standard Embed"
pagination_prev: null
---
import VideoEmbed from "@site/src/components/VideoEmbed";
import Image from "@site/src/components/Image";
import VersionedLink from '@site/src/components/VersionedLink';
import ArrowRight from '@site/static/icons/arrow_right.svg';
import Thumbnail from '@site/src/components/Thumbnail';

# Standard Embed Overview

 DronaHQ provides different ways in which public agents can be embedded in your own portals, applications, or websites. These agents work openly without any authentication — ideal for use cases like customer support widgets, lead capture bots, onboarding assistants, or any agent you want to surface directly on your site.

<figure>
  <Thumbnail src="/img/agent-share-access/public-access.png" alt="Diagram of Secure Embed Sharing" width='100%'/>
  <figcaption align = "center"><i>Standard Embed</i>
  </figcaption>
</figure>

You have the following options to embed a public agent:

- **iFrame** — embed the agent inline as part of a page layout
- **Chat bubble script** — add a floating chat button that overlays any page
- **Embed code** — copy a ready-to-use snippet directly from the Share panel

To access these options, open your agent, click **Share** in the top bar, and set **Access** to **Public**. The embed options will appear in the right-hand panel.

:::note
The Share panel works only for an agent that has been published and whose **Chat** trigger is enabled. See [Before you share](/agents/getting-started/share-and-access-overview/public-access#before-you-share).
:::

---

## iFrame

An iFrame embeds the agent directly inside your webpage as an inline element. The agent loads within a defined area of your page — useful for dedicated chat pages, sidebars, or support sections.

```html
<iframe
  src="https://agents.dronahq.com/chat/<chat-id-or-friendly-name>"
  width="600"
  height="400"
  frameborder="0">
</iframe>
```

Adjust `width` and `height` to fit your layout. For a fully responsive embed that scales with the page, use this CSS wrapper instead:

```html
<div style="position: relative; width: 100%; padding-bottom: 66%;">
  <iframe
    src="https://agents.dronahq.com/chat/<chat-id-or-friendly-name>"
    style="position: absolute; inset: 0; width: 100%; height: 100%; border: none;">
  </iframe>
</div>
```

:::tip
Use `frameborder="0"` and `border: none` together to avoid double borders across different browsers.
:::

---

## Chat Bubble Script

The Chat bubble script adds a floating chat button that sits fixed on your page. Visitors click it to open the agent as an overlay — without leaving the page they're on. This is the least intrusive way to surface an agent on an existing site or product.

Paste the script before the closing `</body>` tag on any page where you want the bubble to appear:

```html
<script
  src="https://agents.dronahq.com/chat-bubble.js"
  data-chat-id="<chat-id>"
  data-color="#000000"
  data-position="right"
  data-icon="">
</script>
```

Copy the script from the **Chat bubble script** box in the Share panel. The panel fills in the chat ID and copies the other attributes from the **Style** tab of the [Chat Interface](/agents/getting-started/chat-interface#style) page.

### Attributes

| Attribute       | Required | Description                                                             |
| --------------- | -------- | ----------------------------------------------------------------------- |
| `data-chat-id`  | Yes      | The chat ID from your agent's Chat URL. Your friendly name also works. Without it, the bubble doesn't load. |
| `data-color`    | No       | Hex colour of the bubble button. The Share panel fills it from **Chat bubble button color** (`#000000` unless you change it). If you remove the attribute, the button has no background colour. |
| `data-position` | No       | Screen position of the bubble — `right` (default) or `left`. The Share panel fills it from **Align chat bubble button**. |
| `data-icon`     | No       | Image shown inside the bubble button, as an image URL or data URI. The Share panel fills it from **Chat Bubble Icon**. When empty, the bubble shows a chat icon. |

:::note
The attributes are copied when you copy the script. If you later change the bubble colour, position or icon on the Chat Interface page, copy the script again and replace it on your site.
:::

### What visitors see

- A round button in the bottom corner of the page. A click opens the chat in a panel above it, and the button shows a close icon until the visitor closes the chat.
- If you turned on **Show suggestion chips on the bubble launcher**, up to 3 of your suggested messages appear as chips above the button before the visitor opens the chat. A click on a chip opens the chat and sends that prompt. See [Suggested Messages](/agents/getting-started/chat-interface#suggested-messages).

:::tip
Set **Chat bubble button color** to your brand's primary colour so the bubble blends into your site.
:::

---

## Embed Code

The Embed Code is a pre-filled snippet generated directly from the Share panel — it includes your agent's chat ID already filled in, so you can copy and paste it without any manual edits.

To get it:

1. Open your agent and click **Share**
2. Set **Access** to **Public**
3. Copy the snippet from the **Embed Code** box on the right

The snippet is an iFrame by default:

```html
<iframe
  src="https://agents.dronahq.com/chat/<chat-id>"
  width="600"
  height="400"
  frameborder="0">
</iframe>
```

This is the quickest way to get up and running — no configuration needed beyond pasting it into your page.

---

## Choosing the Right Embed Method

| | iFrame | Chat Bubble Script | Embed Code |
| --- | --- | --- | --- |
| **Placement** | Inline within page layout | Floating overlay on page | Inline (same as iFrame) |
| **Customisable size** | Yes | No (fixed bubble) | Yes |
| **Disrupts page layout** | No | No | No |
| **Best for** | Dedicated chat sections | Surfacing agent on existing pages | Quick copy-paste setup |
| **Setup effort** | Low | Low | Minimal |


