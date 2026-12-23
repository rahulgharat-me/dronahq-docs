---
sidebar_position: 9
title: "Chat Interface"
pagination_prev: null
---

# Chat Interface

The chat interface is what people see when they chat with your agent: on its chat URL, in an embedded iframe and in the chat bubble on your site. You set its text, its options and its look on the **Chat Interface** page.

To open it, open your agent and click **Chat Interface** in the left menu. The page has two tabs, **Content** and **Style**. The preview on the right shows your changes as you make them.

## Customization Properties

The **Content** tab has these settings.

| Setting | What it does | Default / limits |
|---|---|---|
| **Display name** | The name at the top of the chat window. It is also the browser tab title. | Your agent's name |
| **Initial message** | The greeting in a new chat. See [Initial Message](#initial-message). | A short hello |
| **Show initial message as** | Shows the greeting as a **Banner** or as an **AI Response**. | **Banner** |
| **Enable dynamic greeting** | AI writes a personal greeting for each new chat. See [Dynamic greeting](#dynamic-greeting). | Off |
| **Suggested messages** | Prompts the user can click instead of typing. See [Suggested Messages](#suggested-messages). | "What can you do?", "Help me get started" |
| **Message placeholder** | The grey text in the empty message box. | "Ask anything" |
| **Show tool call** | Shows each tool call in the agent's replies. When off, the chat shows a loader while a tool runs. A tool call that waits for the user's approval still shows. | On |
| **Show SQL query** | Data agents only. Shows the SQL query the agent ran in its reply. | On |
| **Enable rich UI responses** | Renders replies as UI components such as charts, tables and forms, and lets the agent use its [widgets](/agents/widgets/introduction). This uses about 50% more credits per response. | Off for agents, on for data agents |
| **Enable Speech to Text** | Shows a microphone button in the message box. Speech is transcribed and inserted where the cursor is. | Off |
| **Collect user feedback** | Shows thumbs up and thumbs down buttons on the agent's messages. | Off |
| **Regenerate messages** | Shows a regenerate button on the agent's messages. | Off |
| **Allow file upload** | Lets users attach files to their messages. See [File upload](#file-upload). | Off |
| **DronaHQ Branding** | Shows the DronaHQ logo under the message box. Hiding it needs a paid plan that includes it; otherwise the option is locked and an **Upgrade** button is shown. | On |
| **Dismissible notice** | A notice shown in a new chat. See [Dismissible Notice](#dismissible-notice). | "I agree to the terms of use", up to 200 characters |
| **Footer** | Text shown at the bottom of the chat. See [Footer and Legal Disclaimers](#footer-and-legal-disclaimers). | "AI can make mistakes, please verify the information you receive.", up to 200 characters |

## Initial and Suggested Messages

You can greet users and give them prompts to start from.

### Initial Message

The initial message shows only in a new, empty chat. It goes away when the user sends the first message, and it isn't saved in the conversation.

**Show initial message as** sets how it looks:

| Option | What users see |
|---|---|
| **Banner** | Large text in the middle of the empty chat. |
| **AI Response** | A message at the top of the chat, formatted like an agent reply. Markdown works here. |

You can insert values about the signed-in user, such as `{{current_user.name}}` and `{{current_user.email}}`. Only these built-in values work in the initial message; agent variables don't.

:::warning
Visitors to a public chat aren't signed in. Don't put `current_user` values in the greeting of a public agent.
:::

:::note
Keep the initial message short and about what the agent can do. A clear next step helps, for example "Ask a question about our pricing" or "Share your order ID to track it."
:::

#### Dynamic greeting

Turn on **Enable dynamic greeting** to have AI write a greeting for each new chat. It uses the agent's name, description and instructions, and the user's name and email.

- With **Banner**, the greeting is one short line of 15 to 20 words.
- With **AI Response**, it is at most two sentences.

While the greeting is written, the chat shows a loading placeholder. When dynamic greeting is on, the **Initial message** field is labelled **Fallback message**: the chat shows it if the greeting can't be generated.

### Suggested Messages

Suggested messages are prompts that the user can click. A click sends the prompt as the user's message.

1. Under **Suggested messages**, click **Add suggested message**.
2. Type the prompt.
3. To remove a prompt, click the trash icon next to it.

| Option | What it does | Default |
|---|---|---|
| **Keep showing the suggested message after the user's first message** | Keeps the prompts on screen for the whole chat. When off, they show only in an empty chat. | Off |
| **Show suggestion chips on the bubble launcher** | Shows the first 3 prompts as chips above the [chat bubble](/agents/getting-started/share-and-access-overview/standard-embed#chat-bubble-script) on your site, before the visitor opens it. A click on a chip opens the chat and sends the prompt. | Off |

A visitor can hide the chips with their × button. Their browser remembers this, so the chips stay hidden for them on later visits.

:::tip
Keep showing suggested messages when they work as navigation, for example frequently asked questions that users may need at any point in the chat.
:::

## File upload

Turn on **Allow file upload** to show an attach button in the message box. Then pick the formats in **Allowed file types**:

| Formats | Default |
|---|---|
| PNG, JPEG, JPG, WEBP, PDF, DOC, DOCX, HTML, EPUB | PDF, JPG, JPEG, PNG |

If a user attaches a file of another type, the chat refuses it and lists the allowed types.

Turning on **Allow file upload** also adds the **File Parser** tool to the agent if it doesn't have it. The tool is part of the agent's draft, so [publish the agent](/agents/getting-started/introduction#step-5-publish-your-agent) for your published chat to read files.

## Dismissible Notice

The dismissible notice shows in a new, empty chat. The user can close it with its × button, and it goes away when they send a message. Use it for short, important information such as terms of use.

The notice and the footer have the same editor: Bold, Italic, Strikethrough and links. A counter shows how many of the 200 characters you have used.

## Footer and Legal Disclaimers

The footer is fixed text at the bottom of the chat. Use it for disclaimers or links to your terms of use and privacy policy.

:::warning Footer Character Limit
The footer takes up to 200 characters. Make sure all the text you need, especially legal text, fits.
:::

## Style

The **Style** tab sets the look of the chat.

| Setting | What it does | Default / limits |
|---|---|---|
| **Appearance** | **Auto**, **Light** or **Dark**. **Auto** follows the user's device setting. Users can still switch the theme from the chat header; their choice is kept in their browser and wins over this setting. | **Auto** |
| **Header Icon** | The icon in the chat header. | JPG, PNG and SVG up to 1MB |
| **Chat Bubble Icon** | The icon on the chat bubble button. | JPG, PNG and SVG up to 1MB. A chat icon when empty |
| **Favicon** | The icon in the browser tab. When empty, the chat uses the **Header Icon**. | JPG, PNG and SVG up to 1MB |
| **User message color** | The background of the user's messages. | `#F2F2F2` |
| **Sync user message color with agent header** | Uses the user message color for the chat header too. | Off |
| **Chat bubble button color** | The background of the chat bubble button. | `#000000` |
| **Align chat bubble button** | **Left align** or **Right align**: the corner of the page where the bubble sits. | **Right align** |

:::note
The chat bubble script copies **Chat Bubble Icon**, **Chat bubble button color** and **Align chat bubble button** into its attributes when you copy it from the Share panel. After you change them, copy the script again and replace it on your site. See [Standard Embed](/agents/getting-started/share-and-access-overview/standard-embed#chat-bubble-script).
:::

## Saving and Deployment

When you have unsaved changes, **Discard** and **Save & Publish** appear at the bottom of the page.

- Click **Save & Publish** to save. The changes apply to your agent's chat right away, on its chat URL, in embeds and in the chat bubble. You don't need to publish the agent again.
- Click **Discard** to drop the changes.

To share the chat, see [Public Access](/agents/getting-started/share-and-access-overview/public-access) and [Private Access](/agents/getting-started/share-and-access-overview/private-access).

These settings style the agent's chat. To put your own name, logo and colours on your workspace's sign-in page and app header instead, see [Branding](/agents/workspace/settings#branding).
