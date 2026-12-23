---
sidebar_position: 4.2
title: "REST API Tool"
pagination_prev: null
---

# REST API Tool

The REST API tool lets an agent call an HTTP endpoint without writing code. You set the URL, method, headers, query parameters and body. For each field you either give a fixed value or let the agent fill it in. You choose which parts of the response go back to the agent, and you can encrypt the request body.

This page covers adding the tool, setting up the request and authentication, mapping the response, encryption and testing.

## Add the Tool

1. In the agent builder, click **Add Tools** and open the **Code** tab.
2. Click **RestAPI**. A tool named `api_request` is added to the agent's **Tools** section. If that name is taken, the next one is `api_request_1`, and so on.
3. Expand the tool's card and click **Edit** to open the editor.
4. Set up the tool as described below, then click **Save**.

At the top of the editor:

| Field | What it's for |
|-------|---------------|
| Name | The tool's name, as the agent sees it. Use letters, numbers, `_` and `-`, with no spaces, for example `get_order_status`. |
| Description | Tells the agent what the tool does and when to use it. A tool without a description is flagged in the **Tools** section. |
| Require user confirmation before use | The agent asks the user before each call. See [Tool Options](/agents/getting-started/tool-options#require-user-confirmation). |

## Set Up the Request

### Base Configuration

- **Request URL:** the endpoint, for example `https://api.example.com/users`. You can insert keywords, such as `{{variable.base_url}}`. See [Keywords](/agents/getting-started/keywords) and [Variables](/agents/getting-started/variables).
- **Request HTTP Method:** **GET**, **POST**, **PUT**, **PATCH**, **DELETE** or **HEAD**. The default is GET.

If you paste a URL with a query string, the parameters move to **Query Params** when you leave the field.

**Import cURL** fills in the URL, method and headers from a cURL command. Paste the command and click **Import**.

:::warning
**Import cURL** doesn't keep the request body. After an import, add the body under **Request Body** or **Static Body Fields**.
:::

### Fixed or Agent-Filled Fields

**Query Params**, **Request Headers** and **Request Body** hold the fields the request sends. Each field has a key, a type and a value. Click the robot icon on a field to choose who sets its value:

- **Agent-filled:** the agent fills in the value each time it calls the tool. The field shows `-- let agent decide --`. Write a **Description** so the agent knows what to put there.
- **Fixed:** you type the value. It can include keywords, such as `{{variable.api_key}}` or `{{current_user.email}}`.

| Setting | What it does |
|---------|--------------|
| Type | String, Number, Boolean, Object, Array, Enum or Datetime. For **Enum**, list the choices in **Allow Values (comma-separated)**. **Object** and **Array** fields can have nested properties. |
| Required | An agent-filled field must be filled in by the agent. A fixed field must have a value. |
| Nullable | Lets you save a required field without a value. |

A field whose value is empty when the request is built isn't sent.

You can also use the value of an agent-filled field in the URL, by its key, for example `https://api.example.com/users/{{user_id}}`. The field is still sent in its own place as well.

### Request Headers

Click **Add Header** and fill in **Header Name** (for example `Authorization`), **Value**, **Type** and **Description**. Each header name can be used once.

Every request also sends the header `user-agent: Dronahq/Agents (https://www.dronahq.com/agents)`.

### Request Body and Static Body Fields

- **Request Body:** the body fields, fixed or agent-filled, as above.
- **Static Body Fields:** fields that are always sent with a fixed value. They support nested objects but not arrays. If a static field has the same key as a **Request Body** field, the static value is sent.

The body is sent as JSON, with `Content-Type: application/json`, unless you add your own `Content-Type` header.

## Authentication

The tool has no separate authentication step. Send your credentials the way the API expects them, in a header or a query parameter. For example:

| Header Name | Value |
|-------------|-------|
| `Authorization` | `Bearer {{variable.api_secret_key}}` |
| `x-api-key` | `{{variable.api_secret_key}}` |

Store the secret in a [variable](/agents/getting-started/variables) rather than typing it into the tool. Variable values are stored encrypted, and a fixed field's value is filled in only when the request is sent, so the agent's model never sees it.

## Map the Response

By default, the agent gets the whole response. When the API sends JSON (a `Content-Type` of `application/json`), the agent gets the parsed JSON. Otherwise it gets the response as text. The agent gets the body whatever the HTTP status, so it can read an API's error message.

### Response Body

To send the agent only part of the response, add variables under **Response Body**. Each variable has a **Variable Name**, a **Type** and **Required**.

- The **Variable Name** must match a top-level key in the JSON response.
- For an **Object** variable, add the nested properties you want. Only those are kept.
- If a **Required** variable is missing from the response, the tool call fails.

Once you add a variable, the agent gets only the variables you listed. The section shows them, for example `{{customer}}`.

:::note
Response Body variables need a JSON object at the top level of the response. If the API returns a list or plain text, leave **Response Body** empty so the agent gets the full response.
:::

### Aliases

Aliases rename values or bring nested values up to the top level. Add at least one **Response Body** variable first.

1. Open **Aliases** and click **Add Alias**.
2. In the first box, type the alias name, for example `customerId`.
3. In the second box, type the path to the value, starting from a **Response Body** variable. Use dots for objects and `[0]` for list items, for example `customer.id` or `items[0].name`. Suggestions appear as you type.

| Path | Result |
|------|--------|
| A variable name, such as `customer_name` | The variable is renamed to the alias. |
| A nested path, such as `customer.id` | The value is added under the alias. The variable it came from stays. |

## Encrypt the Request Body

Under **Encryption Settings**, select **Enable encryption (applied at runtime only)**. Only the request body is encrypted. The URL, query parameters and headers are sent as they are.

### Encryption Type

| Type | What it does | Key |
|------|--------------|-----|
| AES | AES-256-CBC with PKCS#7 padding. The 32-byte key is the SHA-256 hash of your secret key. The output is base64 of a random 16-byte IV followed by the ciphertext. | **Secret Key**, a shared secret |
| RSA | RSA-OAEP (SHA-1) with your public key. The output is base64. RSA can only encrypt short values, so use it for field-wise encryption of small fields. | **Public Key (PEM)** |
| HYBRID | A new AES-256 key is generated for every request and used to encrypt the data, as with AES. That key is then encrypted with your RSA public key, using RSA-OAEP (SHA-1). The output is an object: `data` holds the encrypted data and `key` holds the encrypted AES key, both base64. The AES key is never stored. | **Public Key (PEM)** |

The public key is an RSA key in PEM format, for example one that starts with `-----BEGIN PUBLIC KEY-----`.

The AES **Secret Key** is encrypted in your browser before it is sent, and it is never shown again. Once it is saved, the field shows that a key is stored. Leave it blank to keep the saved key.

### Encryption Scope

| Scope | What is encrypted |
|-------|-------------------|
| Full Payload | The whole JSON body. With AES and RSA, the request body becomes the base64 text. With HYBRID, it becomes the `data` and `key` object. |
| Field-wise | Only the fields listed under **Field Paths**. Click **Add Path** and type a dot-path, for example `bank.cardNumber`. Each value is replaced by its encrypted form. Text values are encrypted as they are; other values are converted to JSON first. Paths not in the body are skipped. |

The default scope is **Field-wise**.

:::warning
If encryption fails, for example because the public key isn't a valid PEM key, the request is currently sent without encryption. After you set up or change encryption, check on your server that it receives encrypted values.
:::

## Test the Tool

The right side of the editor has two panels.

- **Test Value** lists the agent-filled fields. Enter a test value for each. Required fields must have a value.
- **Test Response** shows the result after you click **Test**: the **Status**, the response headers, **Mapped output** (what the agent would get) and **Raw response**.

The test uses the settings in the editor, including changes you haven't saved yet, your agent's variables and your own user details. It applies encryption too.

To test with AES encryption, save the tool first. The test uses the saved **Secret Key**.

Response headers that carry credentials, such as cookies and tokens, are hidden from the test result. The agent never sees response headers.

## Limits

| Limit | Value |
|-------|-------|
| Time for one tool call | 60 seconds |
| Body format | JSON |
| Response headers | Not passed to the agent |
