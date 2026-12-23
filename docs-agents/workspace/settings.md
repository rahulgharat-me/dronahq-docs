---
sidebar_position: 6
title: "Settings"
---

# Settings

The **Settings** page controls the address your workspace's app opens on and how it looks there. It has two tabs:

- **Custom Domain**: open the app on a DronaHQ sub-domain or on your own domain.
- **Branding**: your own name, logo, colours and sign-in options on that address.

To open it, click your avatar at the top right and choose **Settings**.

## Custom Domain

Pick one of two options.

| Option | What it is |
|--------|------------|
| **Sub-domain** | A name of your choice on a DronaHQ-managed domain. No DNS setup needed. |
| **Custom Domain** | An address on your own domain, such as `chat.example.com`. You add DNS records at your DNS provider. |

**Custom Domain** depends on your plan. If your plan doesn't include it, the option is locked and shows **Upgrade plan to enable**.

Your workspace can have either a sub-domain or a custom domain. To move from a custom domain to a sub-domain, delete the custom domain first.

### Set Up a Sub-domain

1. Select **Sub-domain**.
2. Enter a name in **Sub-domain**, for example `myagent`. Use only lowercase letters, digits and hyphens, up to 63 characters. The name can't start or end with a hyphen.
3. Click **Check availability**. The page shows **Available**, or **This sub-domain is already taken**. Some names are reserved and can't be used.
4. Click **Save**.

The **Preview URL** card shows the full address.

### Set Up a Custom Domain

1. Select **Custom Domain**.
2. Enter the domain in **Custom domain**, for example `chat.example.com`, and click **Save**.
3. Under **Proxy DNS Record Instructions**, copy the records into your DNS provider:
   - By default, add the **CNAME** record shown.
   - If your DNS provider can't use a CNAME for this name, click **Use A records instead?**. Add the **A** records shown, plus the **TXT** record that proves you own the domain.
4. Once the records are in place, click **Verify DNS Records Now**. The status changes from **Pending verification** to **Verified** when the check passes.

DNS changes can take a few minutes, sometimes longer, to reach the internet. If the check fails, wait and click **Verify DNS Records Now** again.

:::warning
Click **Verify DNS Records Now** yourself once your records are in place. Until a check passes, the domain stays **Pending verification** and your branding is not used on it.
:::

You can have one custom domain. When it is set, the tab shows **Custom domain is configured** with the domain name. To remove it, click **Delete** and confirm.

## Branding

Branding replaces the DronaHQ name, logo and colours with your own. It is used when someone opens the app on your workspace's sub-domain or verified custom domain. On other addresses, the app keeps the DronaHQ look.

Branding changes:

- The sign-in page and the reset-password page.
- The browser tab's title and icon.
- The logo and app name in the header.

### Set Up Branding

1. Open the **Branding** tab.
2. Turn off **Keep DronaHQ Branding**. The fields below are locked while it is on.
3. Fill in the fields you want. A live preview of the sign-in page shows your changes.
4. Click **SAVE**.

| Field | What it sets |
|-------|--------------|
| **Page title** | The browser tab title. Keep it under 60 characters. |
| **App Icon** | The logo on the sign-in page and in the header. Use a 256 × 256 px image, up to 2 MB. |
| **Favicon** | The icon in the browser tab. Use a 32 × 32 px image, up to 2 MB. |
| **Primary Color** | The colour of the buttons and the top bar on the sign-in and reset-password pages. |
| **Background Color** | The background of the sign-in and reset-password pages. |
| **Button Font Color** | The text colour on those buttons. |
| **App Name** | The name shown on the sign-in page and in the header. |

### Sign-in Options

| Toggle | What it does |
|--------|--------------|
| **Enable Google sign-in** | Shows **Continue with Google** on your branded sign-in page. |
| **Show "Don't have an account? Sign up"** | Shows the sign-up link on your branded sign-in page. |

These toggles apply only to your branded sign-in page. They have no effect while **Keep DronaHQ Branding** is on.
