# hans-blog Astro Blog Design

## Summary

`hans-blog` is a personal blog built with Astro and deployed as a static site on Cloudflare Pages. The first version focuses on a small, complete publishing surface: an editorial homepage, blog list, article pages, about page, RSS feed, and giscus comments.

The repository will live at `/Users/hanzheng/project/hans-blog`.

## Goals

- Build a maintainable personal blog with Astro.
- Deploy the site through Cloudflare Pages as a static build.
- Use Astro Content Collections to validate blog post metadata.
- Support manual publishing from Obsidian by copying selected Markdown into the blog repository.
- Support article comments with giscus and GitHub Discussions.
- Keep the first version small enough to implement and deploy quickly.
- Leave a clean extension point for a future Codex skill that syncs selected Obsidian notes into Astro content.

## Non-Goals

- Do not include Quartz in the first version.
- Do not build an automatic Obsidian sync flow in the first version.
- Do not add a CMS or admin editing UI.
- Do not build custom server-side comments, Cloudflare Functions, D1, or KV storage.
- Do not add site search, tag detail pages, comments moderation UI, dark mode toggle, or complex animation in the first version.

## Architecture

The site is a static Astro application.

- Source code: `/Users/hanzheng/project/hans-blog`
- Build command: `npm run build`
- Build output: `dist`
- Deployment target: Cloudflare Pages
- Runtime backend: none
- Third-party embed: giscus for comments
- Default site URL before custom domain setup: `https://hans-blog.pages.dev`

Astro owns the whole public site. Quartz is intentionally excluded from the first version. If a digital garden is needed later, it can be designed as a separate phase.

## Public Pages

### Home: `/`

The homepage uses an editorial direction. It should feel like a personal publication rather than a marketing landing page.

The page includes:

- concise site navigation
- a short writing-positioning introduction
- latest or featured article emphasis
- recent articles
- visible topic/tag cues

### Blog List: `/blog/`

The blog list shows all non-draft articles sorted by publication date, newest first.

Each item shows:

- title
- description
- publication date
- tags, when present

### Article Page: `/blog/<slug>/`

Each article page renders a Markdown or MDX post.

The page includes:

- title
- publication date
- optional updated date
- description
- tags
- article body
- giscus comments section

### About: `/about/`

The about page introduces the author and can include contact links or social links.

### RSS: `/rss.xml`

The RSS feed includes all non-draft posts. It does not include comments.

## Components and Layouts

Expected structure:

```text
src/
  components/
    HeroEditorial.astro
    PostCard.astro
    SiteFooter.astro
    SiteHeader.astro
    TagList.astro
    GiscusComments.astro
  content/
    blog/
      example-post.md
    config.ts
  layouts/
    BaseLayout.astro
    PostLayout.astro
  pages/
    about.astro
    index.astro
    rss.xml.ts
    blog/
      index.astro
      [slug].astro
```

`BaseLayout` owns the document shell, shared SEO metadata, navigation, and footer. `PostLayout` owns article-specific structure and includes comments.

Components should stay small and focused. Styling should prioritize readable typography, stable spacing, and responsive layout over visual complexity.

## Content Model

Blog posts live in `src/content/blog/` and use Astro Content Collections.

Required frontmatter:

```yaml
title: "Post title"
description: "One-sentence summary"
pubDate: 2026-05-07
tags: ["Astro", "AI"]
draft: false
featured: false
```

Optional frontmatter:

```yaml
updatedDate: 2026-05-07
```

Rules:

- `draft: true` posts are excluded from production lists and RSS.
- `featured: true` posts can be prioritized on the homepage.
- `tags` are displayed in lists and article pages.
- Tag detail routes are reserved for a later version.

## Publishing Flow

The first version uses a manual publishing flow:

1. Write or edit notes in Obsidian.
2. Choose notes that are ready to publish.
3. Copy selected Markdown files into `src/content/blog/`.
4. Add or normalize Astro frontmatter.
5. Move publishable images into a path supported by the Astro project.
6. Run the local build to validate content.
7. Commit and deploy.

This manual flow is intentionally simple. A later Codex skill can automate it.

## Future Obsidian Sync Skill

A later skill, tentatively named `obsidian-to-astro-blog`, can automate the publishing flow.

Potential responsibilities:

- scan an Obsidian source directory
- select notes marked for publication
- normalize frontmatter into the Astro schema
- copy Markdown into `src/content/blog/`
- copy or rewrite image references
- avoid publishing drafts or private notes
- run Astro content validation after sync

This sync logic must remain outside the Astro runtime. The blog should not depend on the skill to build once content is present.

## Comments

The first version supports comments through giscus.

Requirements:

- Article pages render a `GiscusComments` component.
- Comments are backed by GitHub Discussions.
- The site does not store comments in Astro content or Cloudflare storage.
- Cloudflare Pages remains a static deployment with no Functions requirement.
- RSS excludes comments.

Configuration:

- Enable GitHub Discussions on the repository.
- Configure the repository in giscus.
- Store public giscus values in a checked-in site configuration module, because giscus repository IDs and category IDs are public embed configuration, not secrets.
- If giscus configuration is incomplete in local development, do not render the comments embed.

## Deployment

Cloudflare Pages settings:

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Node version: fixed through `.nvmrc` or `package.json` `engines`

The Astro `site` value should use the initial Cloudflare Pages URL until a custom domain is attached.

Default before custom domain setup:

```ts
site: "https://hans-blog.pages.dev"
```

## Error Handling

The main failure mode is invalid content. The site should fail at build time when post metadata is invalid.

Expected handling:

- Content Collections validate required fields and types.
- Draft posts are filtered from public views and RSS.
- Empty content states render cleanly.
- Missing giscus configuration does not break the site.
- Invalid article slugs or missing posts use Astro's static routing behavior.

## Testing and Acceptance Criteria

The first version is accepted when:

- The Astro project builds with `npm run build`.
- The homepage renders the editorial layout.
- `/blog/` lists non-draft posts in descending publication date.
- `/blog/<slug>/` renders an article with metadata, tags, body, and giscus area.
- `/about/` renders.
- `/rss.xml` renders and excludes drafts.
- A sample draft post does not appear publicly.
- The site works on desktop and mobile viewport checks.
- Cloudflare Pages can build from the repository using the documented settings.

## Implementation Inputs

- Use `https://hans-blog.pages.dev` as the initial Astro `site` value until a custom domain is attached.
- Generate final giscus `repo`, `repoId`, `category`, and `categoryId` after the GitHub repository exists and Discussions are enabled.
- Start with a restrained editorial visual identity optimized for reading; exact type and color tokens can be selected during implementation without changing the product scope.
