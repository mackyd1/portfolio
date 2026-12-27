# Macdonald Nnadi

Personal site for Macdonald Nnadi. The homepage is a single scroll: about, experience, projects, and a blog section. Longer notes live at `/blog`.

The previous portfolio is on `main`. This redesign lives on `portfolio-redesign`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Where the content lives

| What | Where |
| --- | --- |
| Homepage copy, experience, projects | `app/page.tsx`, `lib/experience.ts`, `lib/projects.ts` |
| Skills | `lib/skills.ts` |
| Blog posts | `content/posts/*.md` |
| Site title and description | `app/layout.tsx` |

## Adding a post

Create a Markdown file in `content/posts`:

```md
---
title: A clear title
date: 2026-12-27
description: One sentence that shows up on the blog index.
---

The post starts here.
```

`content/posts/hybrid-retrieval.md` publishes at `/blog/hybrid-retrieval`.
