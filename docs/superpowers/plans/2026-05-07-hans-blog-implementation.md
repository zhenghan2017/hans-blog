# hans-blog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个可部署到 Cloudflare Pages 的 Astro 个人博客，包含 Editorial 首页、博客列表、文章页、关于页、RSS 和 giscus 评论。

**Architecture:** 使用 Astro 静态站架构，Content Collections 管理 Markdown 文章，页面在构建时生成。评论通过 giscus 嵌入 GitHub Discussions，不引入服务端运行时或 Cloudflare Functions。

**Tech Stack:** Astro, TypeScript, Astro Content Collections, `@astrojs/rss`, giscus, Cloudflare Pages, npm。

---

## File Structure

实施完成后，仓库应包含以下核心文件：

- Create: `package.json`，定义 Astro、RSS 依赖和脚本。
- Create: `package-lock.json`，锁定 npm 依赖版本。
- Create: `astro.config.mjs`，配置 `site: "https://hans-blog.pages.dev"`。
- Create: `tsconfig.json`，继承 Astro strict TypeScript 配置。
- Create: `.nvmrc`，固定 Node 主版本。
- Modify: `.gitignore`，保留当前忽略项并确保 Astro 构建产物被忽略。
- Create: `src/content.config.ts`，定义 blog collection schema 和本地 Markdown loader。
- Create: `src/content/blog/example-post.md`，非草稿示例文章。
- Create: `src/content/blog/draft-post.md`，草稿示例，用于验证过滤。
- Create: `src/config/site.ts`，集中管理站点信息和 giscus 公开配置。
- Create: `src/utils/posts.ts`，提供非草稿文章查询、排序、精选文章选择和文章 URL 生成。
- Create: `src/utils/formatDate.ts`，统一日期格式。
- Create: `src/styles/global.css`，全站 Editorial 风格样式。
- Create: `src/layouts/BaseLayout.astro`，HTML shell、SEO、导航、页脚。
- Create: `src/layouts/PostLayout.astro`，文章页布局和评论区。
- Create: `src/components/SiteHeader.astro`，站点导航。
- Create: `src/components/SiteFooter.astro`，页脚。
- Create: `src/components/TagList.astro`，标签展示。
- Create: `src/components/PostCard.astro`，文章列表卡片。
- Create: `src/components/HeroEditorial.astro`，首页 Editorial 首屏。
- Create: `src/components/GiscusComments.astro`，giscus 嵌入组件。
- Create: `src/pages/index.astro`，首页。
- Create: `src/pages/blog/index.astro`，博客列表页。
- Create: `src/pages/blog/[slug].astro`，文章详情页。
- Create: `src/pages/about.astro`，关于页。
- Create: `src/pages/rss.xml.ts`，RSS feed。
- Create: `public/favicon.svg`，站点图标。

## Task 1: Scaffold Astro Project

**Files:**
- Create: `package.json`
- Create: `package-lock.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `.nvmrc`
- Create: `public/favicon.svg`
- Modify: `.gitignore`

- [ ] **Step 1: Verify current repository is clean before scaffolding**

Run:

```bash
git status --short
```

Expected: no output. If there is output, inspect it and do not overwrite unrelated user changes.

- [ ] **Step 2: Scaffold Astro into a temporary directory**

Run:

```bash
tmpdir="$(mktemp -d)"
npm create astro@latest "$tmpdir" -- --template minimal --no-install --no-git --yes --skip-houston
```

Expected: command exits 0 and creates an Astro minimal project in `$tmpdir`.

- [ ] **Step 3: Copy scaffolded files into this repository without overwriting docs**

Run:

```bash
cp "$tmpdir/package.json" ./package.json
cp "$tmpdir/astro.config.mjs" ./astro.config.mjs
cp "$tmpdir/tsconfig.json" ./tsconfig.json
mkdir -p ./public ./src
cp -R "$tmpdir/public/." ./public/
cp -R "$tmpdir/src/." ./src/
```

Expected: `package.json`, `astro.config.mjs`, `tsconfig.json`, `public/`, and `src/` now exist.

- [ ] **Step 4: Add Node version file**

Create `.nvmrc`:

```text
20
```

- [ ] **Step 5: Replace `package.json` with project scripts and dependencies**

Set `package.json` to:

```json
{
  "name": "hans-blog",
  "type": "module",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "astro": "astro"
  },
  "dependencies": {
    "@astrojs/check": "latest",
    "@astrojs/rss": "latest",
    "astro": "latest",
    "typescript": "latest"
  },
  "engines": {
    "node": ">=20 <23"
  }
}
```

- [ ] **Step 6: Configure Astro site URL**

Set `astro.config.mjs` to:

```js
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://hans-blog.pages.dev",
});
```

- [ ] **Step 7: Ensure TypeScript config is strict**

Set `tsconfig.json` to:

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

- [ ] **Step 8: Replace favicon with a simple local SVG**

Set `public/favicon.svg` to:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="10" fill="#1f2933"/>
  <path d="M18 18h6v12h16V18h6v28h-6V35H24v11h-6V18z" fill="#f8f4ec"/>
</svg>
```

- [ ] **Step 9: Install dependencies**

Run:

```bash
npm install
```

Expected: exits 0 and creates `package-lock.json`.

- [ ] **Step 10: Run baseline build and expect scaffold limitations**

Run:

```bash
npm run build
```

Expected: PASS if the scaffold page is still valid. If it fails because later tasks have not created content files yet, stop and fix only Task 1 files before proceeding.

- [ ] **Step 11: Commit scaffold**

Run:

```bash
git add .gitignore .nvmrc package.json package-lock.json astro.config.mjs tsconfig.json public src
git commit -m "feat: scaffold astro blog"
```

Expected: commit succeeds.

## Task 2: Add Content Collection and Post Utilities

**Files:**
- Create: `src/content.config.ts`
- Create: `src/content/blog/example-post.md`
- Create: `src/content/blog/draft-post.md`
- Create: `src/config/site.ts`
- Create: `src/utils/posts.ts`
- Create: `src/utils/formatDate.ts`

- [ ] **Step 1: Create site configuration**

Create `src/config/site.ts`:

```ts
export const siteConfig = {
  name: "Hans Blog",
  title: "Hans Blog",
  description: "关于技术、写作与个人知识系统的个人刊物。",
  url: "https://hans-blog.pages.dev",
  author: "Hans",
  nav: [
    { href: "/", label: "首页" },
    { href: "/blog/", label: "博客" },
    { href: "/about/", label: "关于" },
    { href: "/rss.xml", label: "RSS" },
  ],
  giscus: {
    repo: "",
    repoId: "",
    category: "",
    categoryId: "",
  },
} as const;

export function isGiscusConfigured() {
  const { repo, repoId, category, categoryId } = siteConfig.giscus;
  return Boolean(repo && repoId && category && categoryId);
}
```

- [ ] **Step 2: Define the blog content collection**

Create `src/content.config.ts`:

```ts
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
```

- [ ] **Step 3: Add a published example post**

Create `src/content/blog/example-post.md`:

```md
---
title: "第一篇博客文章"
description: "用一篇示例文章验证 Astro 内容集合、列表页、文章页和 RSS。"
pubDate: 2026-05-07
tags: ["Astro", "Blog"]
draft: false
featured: true
---

这是 `hans-blog` 的第一篇示例文章。它用于验证文章渲染、首页精选区域、博客列表和 RSS 输出。

后续从 Obsidian 手动复制文章时，保持 frontmatter 字段与这篇文章一致即可。
```

- [ ] **Step 4: Add a draft example post**

Create `src/content/blog/draft-post.md`:

```md
---
title: "不会公开的草稿"
description: "这篇文章用于验证 draft 过滤规则。"
pubDate: 2026-05-06
tags: ["Draft"]
draft: true
featured: false
---

这篇草稿不应出现在首页、博客列表或 RSS 中。
```

- [ ] **Step 5: Add date formatting utility**

Create `src/utils/formatDate.ts`:

```ts
export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
```

- [ ] **Step 6: Add post query utilities**

Create `src/utils/posts.ts`:

```ts
import { getCollection, type CollectionEntry } from "astro:content";

export function getPostSlug(post: CollectionEntry<"blog">) {
  return post.id.replace(/\.mdx?$/, "");
}

export function getPostUrl(post: CollectionEntry<"blog">) {
  return `/blog/${getPostSlug(post)}/`;
}

export async function getPublishedPosts() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

export async function getFeaturedPost() {
  const posts = await getPublishedPosts();
  return posts.find((post) => post.data.featured) ?? posts[0] ?? null;
}

export async function getRecentPosts(limit = 4) {
  const posts = await getPublishedPosts();
  return posts.slice(0, limit);
}
```

- [ ] **Step 7: Validate content types**

Run:

```bash
npm run astro -- check
```

Expected: PASS. If it fails on `astro:content` types, run `npm run astro -- sync` and then rerun the check.

- [ ] **Step 8: Commit content layer**

Run:

```bash
git add src/content src/config src/utils
git commit -m "feat: add blog content model"
```

Expected: commit succeeds.

## Task 3: Build Shared Layouts and Components

**Files:**
- Create: `src/styles/global.css`
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/layouts/PostLayout.astro`
- Create: `src/components/SiteHeader.astro`
- Create: `src/components/SiteFooter.astro`
- Create: `src/components/TagList.astro`
- Create: `src/components/PostCard.astro`
- Create: `src/components/HeroEditorial.astro`
- Create: `src/components/GiscusComments.astro`

- [ ] **Step 1: Create global styles**

Create `src/styles/global.css`:

```css
:root {
  color-scheme: light;
  --color-bg: #fbfaf7;
  --color-surface: #ffffff;
  --color-text: #1f2933;
  --color-muted: #667085;
  --color-border: #d8d5cd;
  --color-accent: #256f73;
  --color-accent-strong: #174f52;
  --font-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-serif: Georgia, "Times New Roman", serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-sans);
  line-height: 1.65;
}

a {
  color: var(--color-accent);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.18em;
}

a:hover {
  color: var(--color-accent-strong);
}

.site-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.site-main {
  flex: 1;
}

.container {
  width: min(100% - 32px, 1040px);
  margin-inline: auto;
}

.narrow {
  width: min(100% - 32px, 760px);
  margin-inline: auto;
}

.section {
  padding: 56px 0;
}

.eyebrow {
  color: var(--color-accent-strong);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
}

.page-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(2.1rem, 5vw, 4.5rem);
  line-height: 1.05;
  letter-spacing: 0;
}

.lede {
  max-width: 680px;
  color: var(--color-muted);
  font-size: 1.08rem;
}

.post-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
}

.post-list {
  display: grid;
  gap: 18px;
}

.prose {
  font-family: var(--font-serif);
  font-size: 1.08rem;
}

.prose img {
  max-width: 100%;
  height: auto;
}

@media (max-width: 720px) {
  .section {
    padding: 40px 0;
  }
}
```

- [ ] **Step 2: Create site header**

Create `src/components/SiteHeader.astro`:

```astro
---
import { siteConfig } from "../config/site";
---

<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label={`${siteConfig.name} 首页`}>{siteConfig.name}</a>
    <nav class="nav" aria-label="主导航">
      {siteConfig.nav.map((item) => (
        <a href={item.href}>{item.label}</a>
      ))}
    </nav>
  </div>
</header>

<style>
  .site-header {
    border-bottom: 1px solid var(--color-border);
    background: rgba(251, 250, 247, 0.92);
  }

  .header-inner {
    min-height: 68px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .brand {
    color: var(--color-text);
    font-weight: 800;
    text-decoration: none;
  }

  .nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 14px;
    font-size: 0.95rem;
  }

  .nav a {
    color: var(--color-muted);
    text-decoration: none;
  }

  .nav a:hover {
    color: var(--color-text);
  }

  @media (max-width: 560px) {
    .header-inner {
      align-items: flex-start;
      flex-direction: column;
      justify-content: center;
      padding: 16px 0;
    }
  }
</style>
```

- [ ] **Step 3: Create site footer**

Create `src/components/SiteFooter.astro`:

```astro
---
const year = new Date().getFullYear();
---

<footer class="site-footer">
  <div class="container footer-inner">
    <p>&copy; {year} Hans Blog</p>
    <p><a href="/rss.xml">RSS</a></p>
  </div>
</footer>

<style>
  .site-footer {
    border-top: 1px solid var(--color-border);
    color: var(--color-muted);
  }

  .footer-inner {
    min-height: 84px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    font-size: 0.92rem;
  }
</style>
```

- [ ] **Step 4: Create tag list component**

Create `src/components/TagList.astro`:

```astro
---
interface Props {
  tags: string[];
}

const { tags } = Astro.props;
---

{tags.length > 0 && (
  <ul class="tags" aria-label="文章标签">
    {tags.map((tag) => (
      <li>{tag}</li>
    ))}
  </ul>
)}

<style>
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 12px 0 0;
    padding: 0;
    list-style: none;
  }

  .tags li {
    border: 1px solid var(--color-border);
    border-radius: 999px;
    color: var(--color-muted);
    font-size: 0.82rem;
    line-height: 1;
    padding: 7px 10px;
  }
</style>
```

- [ ] **Step 5: Create post card component**

Create `src/components/PostCard.astro`:

```astro
---
import type { CollectionEntry } from "astro:content";
import { formatDate } from "../utils/formatDate";
import { getPostUrl } from "../utils/posts";
import TagList from "./TagList.astro";

interface Props {
  post: CollectionEntry<"blog">;
  featured?: boolean;
}

const { post, featured = false } = Astro.props;
---

<article class:list={["post-card", { featured }]}>
  <p class="date">{formatDate(post.data.pubDate)}</p>
  <h2><a href={getPostUrl(post)}>{post.data.title}</a></h2>
  <p>{post.data.description}</p>
  <TagList tags={post.data.tags} />
</article>

<style>
  .post-card {
    border-top: 1px solid var(--color-border);
    padding-top: 18px;
  }

  .post-card.featured {
    border: 1px solid var(--color-border);
    border-radius: 8px;
    background: var(--color-surface);
    padding: 22px;
  }

  .date {
    margin: 0 0 8px;
    color: var(--color-muted);
    font-size: 0.9rem;
  }

  h2 {
    margin: 0;
    font-family: var(--font-serif);
    font-size: 1.55rem;
    line-height: 1.18;
  }

  h2 a {
    color: var(--color-text);
    text-decoration: none;
  }

  p {
    color: var(--color-muted);
  }
</style>
```

- [ ] **Step 6: Create Editorial hero component**

Create `src/components/HeroEditorial.astro`:

```astro
---
import type { CollectionEntry } from "astro:content";
import PostCard from "./PostCard.astro";

interface Props {
  featuredPost: CollectionEntry<"blog"> | null;
}

const { featuredPost } = Astro.props;
---

<section class="hero section">
  <div class="container hero-grid">
    <div>
      <p class="eyebrow">Personal Publication</p>
      <h1 class="page-title">记录技术、写作与个人知识系统。</h1>
      <p class="lede">
        这里收集我对软件工程、AI 工具、工作流和长期思考的公开文章。
      </p>
    </div>
    <div>
      {featuredPost ? (
        <PostCard post={featuredPost} featured />
      ) : (
        <p class="empty">还没有公开文章。</p>
      )}
    </div>
  </div>
</section>

<style>
  .hero {
    border-bottom: 1px solid var(--color-border);
  }

  .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr);
    gap: 42px;
    align-items: end;
  }

  .empty {
    color: var(--color-muted);
  }

  @media (max-width: 820px) {
    .hero-grid {
      grid-template-columns: 1fr;
      align-items: start;
    }
  }
</style>
```

- [ ] **Step 7: Create giscus comments component**

Create `src/components/GiscusComments.astro`:

```astro
---
import { isGiscusConfigured, siteConfig } from "../config/site";

const configured = isGiscusConfigured();
const giscus = siteConfig.giscus;
---

{configured && (
  <section class="comments" aria-label="评论">
    <script
      is:inline
      src="https://giscus.app/client.js"
      data-repo={giscus.repo}
      data-repo-id={giscus.repoId}
      data-category={giscus.category}
      data-category-id={giscus.categoryId}
      data-mapping="pathname"
      data-strict="0"
      data-reactions-enabled="1"
      data-emit-metadata="0"
      data-input-position="bottom"
      data-theme="light"
      data-lang="zh-CN"
      crossorigin="anonymous"
      async
    ></script>
  </section>
)}

<style>
  .comments {
    margin-top: 56px;
    border-top: 1px solid var(--color-border);
    padding-top: 32px;
  }
</style>
```

- [ ] **Step 8: Create base layout**

Create `src/layouts/BaseLayout.astro`:

```astro
---
import SiteFooter from "../components/SiteFooter.astro";
import SiteHeader from "../components/SiteHeader.astro";
import { siteConfig } from "../config/site";
import "../styles/global.css";

interface Props {
  title?: string;
  description?: string;
}

const {
  title = siteConfig.title,
  description = siteConfig.description,
} = Astro.props;
const pageTitle = title === siteConfig.title ? title : `${title} | ${siteConfig.name}`;
---

<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>{pageTitle}</title>
    <meta name="description" content={description} />
    <link rel="alternate" type="application/rss+xml" title={siteConfig.name} href="/rss.xml" />
  </head>
  <body>
    <div class="site-shell">
      <SiteHeader />
      <main class="site-main">
        <slot />
      </main>
      <SiteFooter />
    </div>
  </body>
</html>
```

- [ ] **Step 9: Create post layout**

Create `src/layouts/PostLayout.astro`:

```astro
---
import { render, type CollectionEntry } from "astro:content";
import GiscusComments from "../components/GiscusComments.astro";
import TagList from "../components/TagList.astro";
import { formatDate } from "../utils/formatDate";
import BaseLayout from "./BaseLayout.astro";

interface Props {
  post: CollectionEntry<"blog">;
}

const { post } = Astro.props;
const { Content } = await render(post);
---

<BaseLayout title={post.data.title} description={post.data.description}>
  <article class="section">
    <div class="narrow">
      <p class="eyebrow">Article</p>
      <h1 class="page-title">{post.data.title}</h1>
      <p class="meta">
        {formatDate(post.data.pubDate)}
        {post.data.updatedDate && ` · 更新于 ${formatDate(post.data.updatedDate)}`}
      </p>
      <p class="lede">{post.data.description}</p>
      <TagList tags={post.data.tags} />
      <div class="prose">
        <Content />
      </div>
      <GiscusComments />
    </div>
  </article>
</BaseLayout>

<style>
  .meta {
    color: var(--color-muted);
  }

  .prose {
    margin-top: 36px;
  }
</style>
```

- [ ] **Step 10: Run Astro check**

Run:

```bash
npm run astro -- check
```

Expected: PASS.

- [ ] **Step 11: Commit layouts and components**

Run:

```bash
git add src/styles src/layouts src/components
git commit -m "feat: add blog layouts and components"
```

Expected: commit succeeds.

## Task 4: Implement Pages and RSS

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/pages/blog/index.astro`
- Create: `src/pages/blog/[slug].astro`
- Create: `src/pages/about.astro`
- Create: `src/pages/rss.xml.ts`

- [ ] **Step 1: Create homepage**

Set `src/pages/index.astro` to:

```astro
---
import HeroEditorial from "../components/HeroEditorial.astro";
import PostCard from "../components/PostCard.astro";
import BaseLayout from "../layouts/BaseLayout.astro";
import { getFeaturedPost, getRecentPosts } from "../utils/posts";

const featuredPost = await getFeaturedPost();
const recentPosts = await getRecentPosts(4);
---

<BaseLayout>
  <HeroEditorial featuredPost={featuredPost} />
  <section class="section">
    <div class="container">
      <p class="eyebrow">Recent Writing</p>
      <h2 class="section-title">最近文章</h2>
      {recentPosts.length > 0 ? (
        <div class="post-grid">
          {recentPosts.map((post) => <PostCard post={post} />)}
        </div>
      ) : (
        <p class="lede">还没有公开文章。</p>
      )}
    </div>
  </section>
</BaseLayout>

<style>
  .section-title {
    margin: 0 0 24px;
    font-family: var(--font-serif);
    font-size: 2rem;
  }
</style>
```

- [ ] **Step 2: Create blog index page**

Create `src/pages/blog/index.astro`:

```astro
---
import PostCard from "../../components/PostCard.astro";
import BaseLayout from "../../layouts/BaseLayout.astro";
import { getPublishedPosts } from "../../utils/posts";

const posts = await getPublishedPosts();
---

<BaseLayout title="博客" description="Hans Blog 的全部公开文章。">
  <section class="section">
    <div class="container">
      <p class="eyebrow">Archive</p>
      <h1 class="page-title">博客</h1>
      <p class="lede">按时间倒序整理的公开文章。</p>
      {posts.length > 0 ? (
        <div class="post-list">
          {posts.map((post) => <PostCard post={post} />)}
        </div>
      ) : (
        <p class="lede">还没有公开文章。</p>
      )}
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 3: Create dynamic article page**

Create `src/pages/blog/[slug].astro`:

```astro
---
import type { GetStaticPaths } from "astro";
import PostLayout from "../../layouts/PostLayout.astro";
import { getPostSlug, getPublishedPosts } from "../../utils/posts";

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({
    params: { slug: getPostSlug(post) },
    props: { post },
  }));
};

const { post } = Astro.props;
---

<PostLayout post={post} />
```

- [ ] **Step 4: Create about page**

Create `src/pages/about.astro`:

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
---

<BaseLayout title="关于" description="关于 Hans Blog 和作者。">
  <section class="section">
    <div class="narrow">
      <p class="eyebrow">About</p>
      <h1 class="page-title">关于 Hans Blog</h1>
      <p class="lede">
        这里用于整理我对技术、AI 工具、写作和个人知识系统的长期思考。
      </p>
      <div class="prose">
        <p>
          第一版站点先保持简单：公开文章、RSS 和评论。后续可以逐步加入标签页、站内搜索和从 Obsidian 自动同步的发布流程。
        </p>
      </div>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 5: Create RSS feed**

Create `src/pages/rss.xml.ts`:

```ts
import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { siteConfig } from "../config/site";
import { getPostUrl, getPublishedPosts } from "../utils/posts";

export const GET: APIRoute = async (context) => {
  const posts = await getPublishedPosts();
  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: context.site ?? siteConfig.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: getPostUrl(post),
    })),
  });
};
```

- [ ] **Step 6: Run build**

Run:

```bash
npm run build
```

Expected: PASS and `dist/` contains `index.html`, `blog/index.html`, `blog/example-post/index.html`, `about/index.html`, and `rss.xml`.

- [ ] **Step 7: Verify draft filtering in build output**

Run:

```bash
rg "不会公开的草稿|draft-post" dist || true
```

Expected: no output.

- [ ] **Step 8: Commit pages and RSS**

Run:

```bash
git add src/pages
git commit -m "feat: add blog pages and rss"
```

Expected: commit succeeds.

## Task 5: Add Publishing and Deployment Documentation

**Files:**
- Create: `README.md`
- Create: `docs/publishing.md`
- Create: `docs/deployment.md`

- [ ] **Step 1: Create README**

Create `README.md`:

````md
# hans-blog

Astro 个人博客，部署目标为 Cloudflare Pages。

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

构建输出目录为 `dist`。

## 内容

博客文章位于 `src/content/blog/`。从 Obsidian 发布文章时，先手动复制 Markdown，再补齐 frontmatter。

## 评论

文章评论使用 giscus。GitHub Discussions 启用并配置 giscus 后，在 `src/config/site.ts` 填入公开配置值。
````

- [ ] **Step 2: Create publishing documentation**

Create `docs/publishing.md`:

````md
# 发布流程

第一版采用手动发布流程。

## 文章 frontmatter

```yaml
title: "文章标题"
description: "一句话摘要"
pubDate: 2026-05-07
tags: ["Astro", "AI"]
draft: false
featured: false
```

`updatedDate` 可选。

## 从 Obsidian 发布

1. 在 Obsidian 中选择可公开发布的笔记。
2. 将 Markdown 文件复制到 `src/content/blog/`。
3. 补齐或规范化 frontmatter。
4. 将图片移动到 Astro 项目可引用的位置。
5. 运行 `npm run build`。
6. 构建通过后提交并部署。

## 草稿

`draft: true` 的文章不会出现在首页、博客列表、文章页路由和 RSS 中。

## 后续自动化

后续可以创建 `obsidian-to-astro-blog` skill，将筛选、frontmatter 转换、图片复制和构建校验自动化。该 skill 不应成为 Astro 运行时依赖。
````

- [ ] **Step 3: Create deployment documentation**

Create `docs/deployment.md`:

````md
# Cloudflare Pages 部署

## Pages 设置

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Node version: `20`

## 站点 URL

自定义域名绑定前，Astro `site` 使用：

```ts
site: "https://hans-blog.pages.dev"
```

绑定自定义域名后，更新 `astro.config.mjs` 和 `src/config/site.ts` 中的 URL。

## giscus

1. 在 GitHub 仓库启用 Discussions。
2. 打开 `https://giscus.app/` 配置仓库和 discussion category。
3. 将生成的公开配置填入 `src/config/site.ts` 的 `giscus` 字段。
4. 重新构建并部署。

未配置 giscus 时，文章页不会渲染评论嵌入。
````

- [ ] **Step 4: Commit documentation**

Run:

```bash
git add README.md docs/publishing.md docs/deployment.md
git commit -m "docs: add publishing and deployment guides"
```

Expected: commit succeeds.

## Task 6: Final Verification and Visual Check

**Files:**
- Modify only if verification exposes a defect in files created by earlier tasks.

- [ ] **Step 1: Run full build**

Run:

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 2: Verify required output files**

Run:

```bash
test -f dist/index.html
test -f dist/blog/index.html
test -f dist/blog/example-post/index.html
test -f dist/about/index.html
test -f dist/rss.xml
```

Expected: all commands exit 0.

- [ ] **Step 3: Verify draft content is excluded**

Run:

```bash
rg "不会公开的草稿|draft-post" dist || true
```

Expected: no output.

- [ ] **Step 4: Start local preview**

Run:

```bash
npm run dev -- --host 127.0.0.1
```

Expected: dev server starts and prints a localhost URL, commonly `http://127.0.0.1:4321/`.

- [ ] **Step 5: Inspect pages in browser**

Open the local dev URL and verify:

- `/` shows the Editorial homepage and latest/featured article.
- `/blog/` lists the published example article only.
- `/blog/example-post/` renders the article body and does not show giscus until configuration is filled.
- `/about/` renders.
- `/rss.xml` renders XML.

- [ ] **Step 6: Check responsive layout**

Use browser viewport checks for desktop width and mobile width. Verify navigation wraps cleanly, text does not overlap, and article content remains readable.

- [ ] **Step 7: Commit verification fixes if any**

If any fixes were needed, run:

```bash
git add src README.md docs package.json package-lock.json astro.config.mjs tsconfig.json .nvmrc public
git commit -m "fix: address blog verification issues"
```

Expected: commit succeeds only if files changed. If no fixes were needed, do not create an empty commit.

## Self-Review

- Spec coverage: the plan covers Astro static deployment, Editorial homepage, blog list, article page, about page, RSS, Content Collections, manual Obsidian publishing, giscus comments, Cloudflare Pages settings, draft filtering, and future sync skill documentation.
- Red-flag scan: no placeholder markers or unspecified implementation steps are intentionally left in the executable tasks.
- Type consistency: content collection fields are `title`, `description`, `pubDate`, `updatedDate`, `tags`, `draft`, and `featured` throughout; post utilities return `CollectionEntry<"blog">` values and expose `getPostSlug()` plus `getPostUrl()` for routes and links.
