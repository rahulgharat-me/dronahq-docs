---
sidebar_position: 8
title: "Sharing and Web Calls"
---

# Sharing and Web Calls

A voice agent can take **web calls**. People talk to it from a browser, with their microphone, and no phone number is needed. The **Share** panel controls who can open the agent and gives you a link, an embed code and a voice bubble for your website.

Shared pages always run the agent's **published** version. To try your latest edits before you publish, use the [Playground](/agents/voice-agent/builder/testing).

:::info Publish first
Sharing is available once the agent has been published. Before that, the Share panel shows *Please publish the agent to enable sharing.* See [Publish and Versions](/agents/voice-agent/builder/publish-and-versions).
:::

---

## Open the Share Panel

Click **Share** in the top bar of the builder. The panel has two sides:

| Part | What it's for |
|---|---|
| **Voice Agent URL** | The link to the agent's page. Open it in a new tab or copy it. |
| **Set friendly name** | A readable name to use in the URL instead of the agent's ID. |
| **Access** | Choose **Private** or **Public**. |
| Right side | For **Public**: **Embed Code** and **Voice bubble script**. For **Private**: the **Invite Users** and **Secure Embed** tabs. |

---

## Voice Agent URL

Each voice agent has its own page. The URL uses the agent's ID, or its friendly name if you set one:

```
https://<app-domain>/voice/<agent-id>
https://<app-domain>/voice/<friendly-name>
```

The page shows the agent's name and icon and a **Talk to agent** button. During the call visitors can mute their microphone, show the transcript and end the call. **New call** starts another call, and a toggle switches between the light and dark themes.

Visitors don't see the details of your tools. While a tool runs they see *Executing tool...*. If a tool fails, they see its name marked as failed, without its arguments or result.

### Set a Friendly Name

1. In **Set friendly name**, type a name after the URL prefix. Use no spaces and no special symbols.
2. Click **Save**.

You'll see *Friendly name updated successfully*, and the **Voice Agent URL** changes to use the name. The URL with the agent's ID keeps working. The **Embed Code** and **Voice bubble script** always use the agent's ID.

If the name is already taken, you'll see *Friendly name already exists*. Choose a different name.

---

## Choose Who Can Access

Under **Access**, pick one of two options. New agents start as **Private**.

| Option | Label in the panel | Who can talk to the agent |
|---|---|---|
| **Private** | *Only users you choose can access* | Signed-in users you've given access to under **Invite Users**, and your own site's users through **Secure Embed**. |
| **Public** | *Anyone with the link can access* | Anyone who has the URL. No sign-in is needed. |

When you choose **Public**, a **Make agent public?** dialog asks you to confirm. Click **Make Public & Disable Login** to switch, or **Cancel** to stay Private. You'll see *Share access updated successfully* when the change is saved.

:::warning Public calls are billed to you
Anyone with the link can start calls on a Public agent. Each call uses your workspace's credits and counts toward your workspace's limit on simultaneous web calls. When the limit is reached, new calls don't start until one ends.
:::

---

## Public Access

With **Public** access, share the **Voice Agent URL**, or add the agent to your website with one of the two snippets on the right side of the panel. Each snippet has a copy button.

### Embed Code

The Embed Code puts the agent on your page in an iframe:

```html
<iframe src="https://<app-domain>/voice/<agent-id>" width="600" height="400" frameborder="0" allow="microphone; autoplay"></iframe>
```

Keep `allow="microphone; autoplay"` on the iframe. Without microphone access, visitors can't talk to the agent. You can change `width` and `height` to fit your layout.

### Voice Bubble Script

The Voice bubble script adds a round button to the bottom corner of your page. Clicking it opens the agent in a panel above your page. Clicking it again, or the panel's close button, hides the panel.

```html
<script src="https://<app-domain>/voice-bubble.js" data-agent-id="<agent-id>" data-color="" data-position="" data-icon=""></script>
```

| Attribute | Description |
|---|---|
| `data-agent-id` | Required. The agent's ID, filled in for you. |
| `data-color` | The button's background color, as a hex value. Default `#000000`. |
| `data-position` | `right` or `left`. Default `right`. |
| `data-icon` | Optional. An image for the button. Without one, the button shows a microphone icon. |

Paste the script into the pages where the bubble should appear.

---

## Private Access

With **Private** access, the right side of the panel has two tabs.

### Invite Users

Give access to people in your DronaHQ workspace.

1. Click the **Search email or group** box and type a name, an email or a group.
2. Select the users and groups to add. Choose **Access to all users** to let everyone in the workspace in.
3. Click **Provide Access**.

The panel lists **Users who have access** and **Groups who have access**. Remove someone from these lists to take their access away. To add people to the workspace or manage groups, click **User Management**.

When an invited user opens the **Voice Agent URL**, they're asked to sign in and then return to the agent. If they're already signed in to the same workspace, they go straight in. The page shows their name and email and a **Log Out** button.

### Secure Embed

Secure Embed lets your own site's signed-in users talk to the agent without a DronaHQ account. Your server signs a short token for each user, and the agent page checks it.

1. Open the **Secure Embed** tab and click **Generate Secret**.
2. The **Secret Key** appears masked. Copy it with the copy button next to it and store it on your server.
3. On your server, sign an HS256 JWT with the secret. It must include `user_email`. It can include `variables` to set the agent's [variables](/agents/voice-agent/builder/variables) for that user's calls, and `exp` to make it expire.
4. Load the agent page in an iframe with the token in the URL:

```html
<iframe id="dronahq-agent" src="https://<app-domain>/voice/<agent-id>?IDENTITY_TOKEN=<jwt>&HIDE_LOGIN=true" allow="microphone; autoplay" style="width:100%;height:600px;border:none;"></iframe>
```

You can use the friendly name in place of the agent's ID. For the claims, code samples and the token refresh listener, see [Secure Embed](/agents/getting-started/share-and-access-overview/secure-embed). The protocol is the same for voice agents.

:::warning Keep the secret on your server
Never put the Secret Key in your website's code or your repository. **Regenerate key** replaces the secret. Tokens signed with the old secret stop working right away.
:::

What visitors see when the token is a problem:

| Situation | What the page shows |
|---|---|
| No token in the URL, with `HIDE_LOGIN=true` | **Authentication Required**: *Identity token is missing or expired.* The page also sends `DHQ_IDENTITY_TOKEN_REFRESH_NEEDED` to your page. Reply with `DHQ_IDENTITY_TOKEN_REFRESHED` and a new token. |
| No token, without `HIDE_LOGIN=true` | The visitor is sent to the DronaHQ sign-in page. |
| The token is invalid, expired or signed with an old secret | An error page: *Invalid or expired identity token*. |

:::note
The **Integration Guide** button in the panel shows an iframe example that points to a `/chat/` URL. For a voice agent, use the `/voice/` URL shown above.
:::

---

## Web Call Links

A web call link is a one-time URL for a single web call. Send it to someone, and they open it in a browser and talk to the agent. They don't need to sign in, and the agent's **Access** setting doesn't apply.

- You create links with the API or the Voice MCP. There is no button for them in the builder. See [Web Call Links](/agents/voice-agent/api/web-call-links).
- A link expires **15 minutes** after it's created and works for **one call**.
- A link runs the **published** version, or the **draft** if it was created for the draft. A draft link shows a **Draft** badge on its page.

What the person sees on the link's page:

| Message | Meaning |
|---|---|
| *This link works for one call.* | The link is ready. |
| *Call ended. This link can't be used again.* | The call has happened. The link is used up. |
| *The call didn't start, so the link still works.* | The call failed to connect. **Try again** retries with the same link. |
| *This link has expired or was already used.* | The link is no longer valid. Send a new one. |

---

## What's Next

- [Testing](/agents/voice-agent/builder/testing): try the draft in the Playground or with a test call before you publish.
- [Publish and Versions](/agents/voice-agent/builder/publish-and-versions): publish the version that shared pages run.
- [Call Logs](/agents/voice-agent/builder/call-logs): review web calls from your shared pages, along with phone calls.
- [Web Call Links API](/agents/voice-agent/api/web-call-links): create one-time links from your own code.
- [Secure Embed](/agents/getting-started/share-and-access-overview/secure-embed): JWT claims, code samples and token refresh.
