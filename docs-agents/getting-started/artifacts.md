---
sidebar_position: 13
title: "Artifacts"
pagination_prev: null
---
import VideoEmbed from "@site/src/components/VideoEmbed";
import Image from "@site/src/components/Image";
import VersionedLink from '@site/src/components/VersionedLink';
import ArrowRight from '@site/static/icons/arrow_right.svg';
import Thumbnail from '@site/src/components/Thumbnail';

# What are Artifacts?

Artifacts allows developers to dynamically create, render, and manage various document and code formats within the DronaHQ agentic platform. This component is essential for workflows requiring real-time content generation, such as automated reporting, CMS management, or live code sandboxing.

<figure align ="center">
  <Thumbnail src="/img/agent-artifacts/artifacts.png" alt="Adding Artifacts from the Agent" width="400px" />
  <figcaption align ="center"><i>Adding Artifacts </i></figcaption>
</figure>

## Supported Artifact Types

You can add any of these generators to your agent based on your workflow requirements: HTML, Markdown, React, Mermaid, SVG, DOCX, PPTX, XLSX, PDF and OpenUI.

### 1. HTML Generator

Generates modern, responsive HTML/CSS for UI components or landing pages.

| Property    | Type          | Description                                                                                |
| ----------- | ------------- | ------------------------------------------------------------------------------------------ |
| Model       | String (Enum) | Supported models: Claude Sonnet 5.5 (default), Claude Opus 4.7, Claude Opus 4.6, Claude Sonnet 4.6, Claude Haiku 4.5 |
| Description | String        | Describe the UI components you want to generate, or let the agent decide dynamically.      |

### 2. Markdown Generator

Generates well-structured markdown documents, README files, technical documentation, blogs, reports, or notes.

| Property    | Type          | Description                                                                               |
| ----------- | ------------- | ----------------------------------------------------------------------------------------- |
| Model       | String (Enum) | Supports all available LLM providers within the platform.                                 |
| Description | String        | Describe the markdown document you want to generate, or let the agent decide dynamically. |

### 3. React Generator

Generates React (`.jsx`) files, dashboards, Single Page Applications (SPAs), interactive components with state management, charts, games, tools, and calculators.

| Property    | Type          | Description                                                                                    |
| ----------- | ------------- | ---------------------------------------------------------------------------------------------- |
| Model       | String (Enum) | Supported models: Claude Sonnet 5.5 (default), Claude Opus 4.7, Claude Opus 4.6, Claude Sonnet 4.6, Claude Haiku 4.5 |
| Description | String        | Describe the react component or app you want to generate, or let the agent decide dynamically. |

### 4. Mermaid Generator

Generates Mermaid diagrams (`.mmd`): flowcharts, sequence, class, state, ER, gantt, journey, pie, mindmap, timeline and quadrant charts.

| Property    | Type          | Description                                                                         |
| ----------- | ------------- | ----------------------------------------------------------------------------------- |
| Model       | String (Enum) | Supports all available LLM providers within the platform.                           |
| Description | String        | Describe the diagram you want to generate, or let the agent decide dynamically.     |

### 5. SVG Generator

Generates SVG images: illustrations, infographics, icons, logos, custom diagrams or charts, and animated loaders or spinners.

| Property    | Type          | Description                                                                         |
| ----------- | ------------- | ----------------------------------------------------------------------------------- |
| Model       | String (Enum) | Supports all available LLM providers within the platform.                           |
| Description | String        | Describe the image you want to generate, or let the agent decide dynamically.       |

### 6. DOCX Generator

Generates Microsoft Word (`.docx`) documents: reports, proposals, letters, resumes, specs and templates.

| Property    | Type          | Description                                                                                |
| ----------- | ------------- | ------------------------------------------------------------------------------------------ |
| Model       | String (Enum) | Supported models: Claude Sonnet 5.5 (default), Claude Opus 4.7, Claude Opus 4.6, Claude Sonnet 4.6, Claude Haiku 4.5 |
| Description | String        | Describe the document you want to generate, or let the agent decide dynamically.          |

### 7. PPTX Generator

Generates Microsoft PowerPoint (`.pptx`) presentations: decks, pitch slides, reports and templates.

| Property    | Type          | Description                                                                                |
| ----------- | ------------- | ------------------------------------------------------------------------------------------ |
| Model       | String (Enum) | Supported models: Claude Sonnet 5.5 (default), Claude Opus 4.7, Claude Opus 4.6, Claude Sonnet 4.6, Claude Haiku 4.5 |
| Description | String        | Describe the presentation you want to generate, or let the agent decide dynamically.      |

### 8. XLSX Generator

Generates Microsoft Excel (`.xlsx`) workbooks: data exports, reports, trackers, models and templates.

| Property    | Type          | Description                                                                                |
| ----------- | ------------- | ------------------------------------------------------------------------------------------ |
| Model       | String (Enum) | Supported models: Claude Sonnet 5.5 (default), Claude Opus 4.7, Claude Opus 4.6, Claude Sonnet 4.6, Claude Haiku 4.5 |
| Description | String        | Describe the workbook you want to generate, or let the agent decide dynamically.          |

### 9. PDF Generator

Generates print-ready PDF documents: reports, proposals, letters, invoices, resumes and one-pagers.

| Property    | Type          | Description                                                                                |
| ----------- | ------------- | ------------------------------------------------------------------------------------------ |
| Model       | String (Enum) | Supported models: Claude Sonnet 5.5 (default), Claude Opus 4.7, Claude Opus 4.6, Claude Sonnet 4.6, Claude Haiku 4.5 |
| Description | String        | Describe the PDF document you want to generate, or let the agent decide dynamically.      |
| Password    | String        | Optional. Locks the generated PDF with a password (AES-256). Leave it empty for an unprotected document. |

### 10. OpenUI Generator

Generates structured OpenUI Lang documents that render rich, interactive chat interfaces—including cards, tables, charts, forms, and sections


| Property    | Type          | Description                                                                          |
| ----------- | ------------- | ------------------------------------------------------------------------------------ |
| Model       | String (Enum) | Supports all available LLM providers within the platform (not limited to Claude).    |
| Description | String        | Describe the UI structure you want to generate, or let the agent decide dynamically. |

## Share Setting

Every generator has a **Share Setting** that controls who can open the documents it generates:

- **Access:** **Private** (only the users you choose) or **Public** (anyone with the link). New artifacts are private by default.
- **Users & groups:** Pick users and groups from your workspace, or give access to all users.
- **From variables:** Grant access with a keyword such as `{{current_user.email}}`. It is resolved when the artifact is generated, and matching users in your workspace get access.
- **Set Expiry:** 1 day, 7 days or 30 days from generation, a custom date and time, or Never.

## Frequenty Answered Questions(FAQs)

<details>
<summary><strong>FAQ 1: How do I let the person chatting with my agent open the artifacts it generates?</strong></summary>

Keep the artifact private and, in the **Share Setting**, open the **From variables** tab and add `{{current_user.email}}`. When the artifact is generated, the signed-in user who is chatting gets access to it, provided they are a user in your workspace. To share it with anyone who has the link instead, set **Access** to **Public**.

</details>

<details>
<summary><strong>FAQ 2: Can an artifact link stop working after some time?</strong></summary>

Yes. Use **Set Expiry** in the **Share Setting** to choose 1 day, 7 days or 30 days from when the artifact is generated, or a custom date and time. The default is **Never**.

</details>

<details>
<summary><strong>FAQ 3: Why can't I preview a PDF that my agent generated?</strong></summary>

The PDF was generated with a **Password**. A password-protected PDF can't be shown in the in-app preview. Download it and open it with the password.

</details>
