---
sidebar_position: 4.5
title: "Knowledge Base"
pagination_prev: null
---

# Knowledge Base

A knowledge base holds your own content (documents, Q&A pairs, text, web pages and Google Drive files) so your agents can answer from it. You build a knowledge base once and attach it to any chat or voice agent. When an agent has a knowledge base, it searches it before answering questions about your business.

This page covers creating a knowledge base, adding content to it, and using it in a chat agent. For voice agents, see [Knowledge Base for voice agents](/agents/voice-agent/builder/knowledge-base).

## Create a Knowledge Base

1. Open the **Knowledge Base** page and click **Add Knowledge Base**.
2. Enter a **Name**. Use letters, numbers, `_` and `-`, up to 255 characters. Other characters, such as spaces, are turned into `_`.
3. Pick a **Default embedding model**. This is the model that turns your content into searchable form. The workspace's default model is selected for you.
4. Click **Generate Knowledge Base**. The new knowledge base opens in a new tab, ready for content.

:::warning
The name and the embedding model can't be changed later. To change either one, create a new knowledge base and add your content to it again.
:::

:::tip
An agent can only use knowledge bases that share the same embedding model. If you plan to attach several knowledge bases to one agent, create them all with the same model.
:::

The **Knowledge Base** page lists your knowledge bases with their **Name**, **Files/Links**, **Size** and **Last Modified** date. Click a row to open it in a new tab.

## Add Content

Open a knowledge base, click **Add** and pick a source type. The menu on the left filters the list by type: **All**, **Files**, **Q&A**, **Text**, **Links** and **Google Drive**. The **Sources** panel on the right shows how many sources of each type you have, their size, and the **Total Size**.

| Source type | Use it for |
|-------------|------------|
| Files | Documents, spreadsheets and images you upload |
| Q&A | Answers to questions your users ask, written by you |
| Text | Any text you paste or type |
| Links | A single web page, or a website crawled page by page |
| Google Drive Files | Files picked from a connected Google Drive account |

### Files

Upload up to 5 files at a time. Supported types: PDF, DOC, DOCX, XLS, XLSX, TXT, MD, JPG, JPEG, PNG and WEBP.

- TXT and MD files must use UTF-8 encoding.
- PDFs, Office files and images are converted to text before they are added.
- A file with the same name as one already in the knowledge base is refused. Delete the old file first, or rename the new one.

Under **Advanced options**:

| Option | What it does | Default |
|--------|--------------|---------|
| Chunk size | See [Chunk Size and Overlap](#chunk-size-and-overlap). | 2500 |
| Chunk overlap | See [Chunk Size and Overlap](#chunk-size-and-overlap). | 375 |
| Force OCR | Runs text recognition (OCR) on every page of a PDF. It's slower, but helps when a PDF has poor-quality text. | Off |

Click **Add Files** to start processing.

### Q&A

| Field | What to enter |
|-------|---------------|
| Title | A short name for the entry, for example "Refund requests". Required. |
| Question | A question your users ask. Click **Add another question** to add more ways of asking it. Required. |
| Answer | The answer, in the rich-text editor. Required. |

Each question is saved together with the title and the answer, so the agent can find the answer whichever way the user asks. The title, questions and answer together can be up to 5 MB. **Advanced options** has **Chunk size** and **Chunk overlap**.

Click **Add Q&A**. The form clears so you can add the next entry.

### Text

Enter a **Title** and the **Text**, then click **Add Text**. The text can be up to 5 MB. Each text entry in a knowledge base needs its own title. **Advanced options** has **Chunk size** and **Chunk overlap**.

### Links

Enter the **URL** and pick `https://` or `http://`. There are two tabs:

- **Crawl Links** (default): starts at the URL and follows links to other pages.
- **Individual Link**: adds only the page at the URL.

Options under **Advanced options**:

| Option | What it does | Default | Tab |
|--------|--------------|---------|-----|
| Include Only Paths | Crawl only pages whose URL matches these patterns, for example `blog/*, docs/*`. | Empty | Crawl Links |
| Exclude Only Paths | Skip pages whose URL matches these patterns. | Empty | Crawl Links |
| Crawl Depth | How many links deep the crawler goes from the starting URL. | 2 | Crawl Links |
| Max URLs | The most pages the crawl fetches. | 5 | Crawl Links |
| Enable Sitemap Discovery | Uses the website's sitemap to find pages. When off, the crawler starts at the URL and finds pages by following links. | On | Crawl Links |
| Scrape Only Main Content | Keeps the main content of each page and drops headers, menus and footers. | On | Both |
| Chunk size, Chunk overlap | See [Chunk Size and Overlap](#chunk-size-and-overlap). | 2500, 375 | Both |

Click **Add Link** or **Add Links**. The same URL can't be added twice to one knowledge base.

A crawled source shows how many pages it holds, for example "(12 Links)". Expand it to see each page. To drop a page you don't want, open its menu and click **Exclude Link**.

If a crawl ends before it reaches **Max URLs**, the source shows a warning, for example "Crawl stopped early: 3 of up to 10 pages fetched. Recrawl to get the rest." If a re-crawl fails, the knowledge base keeps the content from the last crawl that worked.

### Google Drive Files

1. Under **Select account for accessing Google Drive**, pick a connected Google Drive account. To connect one, click **Manage accounts**.
2. Under **Select Google Drive**, pick the drive.
3. Browse or search the folders and select files. The **Selected Files** panel lists your choice; **Remove all** clears it.
4. Click **Add Google Drive Files**.

The file browser shows the types you can add: Google Docs, Sheets and Slides, PDF, Word, Excel, PowerPoint, HTML, EPUB, JPEG, PNG and WebP. **Advanced options** has **Chunk size**, **Chunk overlap** and **Force OCR**, which work as they do for uploaded files.

### Chunk Size and Overlap

Before content is stored, it is split into smaller pieces called chunks. A search returns the chunks that best match the question.

| Option | What it does | Default |
|--------|--------------|---------|
| Chunk size | How long each chunk can be, in characters. About 4 characters make 1 token, so 2500 characters is about 625 tokens. | 2500 |
| Chunk overlap | How many characters each chunk shares with the one before it. | 375 |

## Processing Status

Files, links and Google Drive files are processed in the background. While a source is processing, a message at the top of the list tells you so, and the list refreshes on its own until processing is done.

If processing fails, the source shows **Failed**. Hover over it to see the reason, then delete the source and add it again.

## Edit and Delete Content

- **Links**: open the source's menu and click **Edit** to change its options. The URL can't be changed; to use a different URL, delete the source and add it again. Click **Update Links** to save and crawl again. **Re-crawl** fetches the pages again with the current options.
- **Files, Q&A and Text** can't be edited. Delete the source and add it again.

To delete a source, open its menu and click **Delete**, then **Yes, I am sure**. This can't be undone.

## Delete a Knowledge Base

On the **Knowledge Base** page, open the row's menu, click **Delete**, then **Yes, Delete**. This can't be undone.

Deleting a knowledge base doesn't remove it from the agents that used it. Those agents show it with the warning "This knowledge base has been deleted." Remove it from each agent.

## Use a Knowledge Base in a Chat Agent

1. In the agent builder, open the **Knowledge Base** section.
2. Click **Add Knowledge**.
3. In **Add Knowledge Base**, select one or more knowledge bases. The list shows each one's **Name**, **Embedding Model** and **No. of Assets**. You can only pick knowledge bases that use the same embedding model; the others can't be selected.
4. Click **Add Knowledge Base**.

To create a knowledge base from here, click **New Knowledge Base**.

To remove a knowledge base from the agent, click its delete icon, then **Yes, I am sure**. This only removes it from the agent; the knowledge base itself stays.

### How the Agent Uses It

With a knowledge base attached, the agent can search it, and it is told to:

- Search the knowledge base first for questions about your products, procedures and facts, before any other tool.
- Not answer those questions from its own general knowledge.
- Reuse results it already found earlier in the conversation instead of searching again.
- Search again with different wording when the user says an answer is wrong.
- Say plainly, in the user's language, when it doesn't have the information, and offer a next step.

One search covers every knowledge base on the agent.

### Retrieval Settings

Click the settings (gear) button next to **Add Knowledge**. These settings apply to every knowledge base on the agent. They are saved when you close the panel.

| Setting | What it does | Default | Limits |
|---------|--------------|---------|--------|
| Top K Results | How many results one search gives the agent. The agent collects matches from each knowledge base, ranks them all by how well they answer the question, and keeps this many. More results give more context but can add noise and slow down replies. | 7 | 1 or more |
| Retrieval Type | How results are retrieved. Options: **Basic**, **MMR** and **HyDE**. | Basic | |
| Score Threshold | The lowest match score (0 to 1) a chunk needs to be returned. Higher values return fewer, closer matches. | 0.3 | 0 to 1, in steps of 0.1 |

:::tip
If the agent says it can't find answers that are in the knowledge base, lower **Score Threshold** or raise **Top K Results**. If its answers pick up unrelated content, do the opposite.
:::

## Credits

- Creating a knowledge base and adding content need credits in your workspace. If you've run out, you'll see **Credits Required!**.
- Processing content into the knowledge base uses credits. A crawl is also charged for each page it fetches.
- Each search an agent makes uses credits to read the question and rank the results.
- Usage that runs on your workspace's own provider API key is billed by that provider, not in credits.

See [Credit Usage](/agents/getting-started/credit-usage) for how credits work.

## API

You can also manage knowledge bases through the API. Click **API** on the **Knowledge Base** page, or see the [Knowledge Bases API](/agents/developer/knowledge-bases).

## What's Next

- [Knowledge Base for voice agents](/agents/voice-agent/builder/knowledge-base) — Attach knowledge bases to a voice agent and set what it says while it searches.
- [Memory](/agents/getting-started/memory) — Let a chat agent remember users and context across conversations.
- [Knowledge Bases API](/agents/developer/knowledge-bases) — Create knowledge bases and add content from your own code.
