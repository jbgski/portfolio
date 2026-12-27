---
title: 'Maintaining the Official Obsidian OneNote Importer'
description: 'Building a reliable OAuth and Microsoft Graph REST API pipeline in TypeScript to migrate nested OneNote vaults into Markdown.'
pubDate: '2025-11-04'
heroImage: '../../assets/projects/obsidian-importer-banner.png'
tags: ['Obsidian', 'TypeScript', 'OAuth', 'Microsoft Graph']
readingTime: '4 min read'
---

Migrating years of personal notes out of **Microsoft OneNote** into clean, local Markdown files inside **Obsidian** sounds simple until you hit real-world notebooks in production.

While building and maintaining the OneNote integration in the official [obsidianmd/obsidian-importer](https://github.com/obsidianmd/obsidian-importer) repository, a huge part of the engineering work came down to handling the messy edges of external cloud APIs.

## Key pieces of the OneNote pipeline

1. **OAuth authentication inside a desktop plugin**: Guiding users cleanly through Microsoft login flows and token handling directly from Obsidian’s desktop environment.
2. **Microsoft Graph REST API quirks**: Fetching notebooks, section groups, sections, pages, and embedded assets while respecting API throttling and transient errors across large accounts.
3. **Resilient HTML-to-Markdown conversion**: Preserving headings, attachments, and structure cleanly so imported notes actually feel native inside a Markdown vault.

Real bug reports from users—tracked across issues like [#11](https://github.com/obsidianmd/obsidian-importer/issues/11), [#105](https://github.com/obsidianmd/obsidian-importer/issues/105), and [#177](https://github.com/obsidianmd/obsidian-importer/issues/177)—turned edge cases into rock-solid migrations for thousands of people moving to local-first notes.
