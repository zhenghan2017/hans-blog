# hans-blog Astro 博客设计

## 概述

`hans-blog` 是一个使用 Astro 构建、通过 Cloudflare Pages 部署的个人博客。第一版聚焦一个小而完整的发布面：Editorial 风格首页、博客列表、文章详情页、关于页、RSS 订阅，以及基于 giscus 的评论功能。

仓库路径为 `/Users/hanzheng/project/hans-blog`。

## 目标

- 使用 Astro 构建一个易维护的个人博客。
- 通过 Cloudflare Pages 以静态站方式部署。
- 使用 Astro Content Collections 校验文章元数据。
- 支持从 Obsidian 手动筛选内容并复制到博客仓库发布。
- 支持基于 giscus 和 GitHub Discussions 的文章评论。
- 控制第一版范围，保证可以较快实现、构建和部署。
- 为后续 Codex skill 自动同步 Obsidian 笔记预留清晰扩展点。

## 非目标

- 第一版不包含 Quartz。
- 第一版不实现自动 Obsidian 同步。
- 不添加 CMS 或后台编辑界面。
- 不自建评论后端，不使用 Cloudflare Functions、D1 或 KV 存储评论。
- 第一版不实现站内搜索、标签详情页、评论管理界面、深色模式开关或复杂动效。

## 架构

站点是一个静态 Astro 应用。

- 源码目录：`/Users/hanzheng/project/hans-blog`
- 构建命令：`npm run build`
- 构建输出目录：`dist`
- 部署目标：Cloudflare Pages
- 运行时后端：无
- 第三方嵌入：giscus 评论
- 自定义域名配置前的默认站点 URL：`https://hans-blog.pages.dev`

Astro 负责整个公开站点。Quartz 明确不进入第一版范围。如果后续需要数字花园，可以作为单独阶段重新设计。

## 公开页面

### 首页：`/`

首页采用 Editorial 方向，整体感觉应接近个人刊物，而不是营销落地页。

首页包含：

- 简洁站点导航
- 简短的个人写作定位介绍
- 最新或精选文章强调区
- 最近文章列表
- 可见的主题或标签提示

### 博客列表：`/blog/`

博客列表展示所有非草稿文章，按发布时间倒序排列。

每篇文章展示：

- 标题
- 摘要
- 发布日期
- 标签，如存在

### 文章页：`/blog/<slug>/`

文章页渲染 Markdown 或 MDX 文章。

页面包含：

- 标题
- 发布日期
- 可选更新日期
- 摘要
- 标签
- 正文
- giscus 评论区

### 关于页：`/about/`

关于页用于介绍作者，并可包含联系方式或社交链接。

### RSS：`/rss.xml`

RSS feed 包含所有非草稿文章，不包含评论内容。

## 组件与布局

预期结构：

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

`BaseLayout` 负责文档外壳、通用 SEO 元信息、导航和页脚。`PostLayout` 负责文章页结构，并包含评论组件。

组件应保持小而聚焦。样式优先保证可读排版、稳定间距和响应式布局，不追求复杂视觉效果。

## 内容模型

博客文章位于 `src/content/blog/`，并使用 Astro Content Collections 管理。

必填 frontmatter：

```yaml
title: "文章标题"
description: "一句话摘要"
pubDate: 2026-05-07
tags: ["Astro", "AI"]
draft: false
featured: false
```

可选 frontmatter：

```yaml
updatedDate: 2026-05-07
```

规则：

- `draft: true` 的文章不出现在公开列表和 RSS 中。
- `featured: true` 的文章可在首页优先展示。
- `tags` 在列表页和文章页展示。
- 标签详情路由保留到后续版本。

## 发布流程

第一版采用手动发布流程：

1. 在 Obsidian 中写作或编辑笔记。
2. 选择已经适合公开发布的笔记。
3. 将选中的 Markdown 文件复制到 `src/content/blog/`。
4. 添加或规范化 Astro frontmatter。
5. 将需要发布的图片移动到 Astro 项目支持的路径。
6. 运行本地构建来校验内容。
7. 提交并部署。

这个手动流程刻意保持简单。后续可以由 Codex skill 自动化。

## 后续 Obsidian 同步 Skill

后续可以创建一个暂定名为 `obsidian-to-astro-blog` 的 skill，用于自动化发布流程。

潜在职责：

- 扫描 Obsidian 源目录
- 选择标记为可发布的笔记
- 将 frontmatter 规范化为 Astro schema
- 将 Markdown 复制到 `src/content/blog/`
- 复制图片或重写图片引用
- 避免发布草稿或私密笔记
- 同步后运行 Astro 内容校验

同步逻辑必须保持在 Astro 运行时之外。只要内容已经存在，博客站点构建不应依赖该 skill。

## 评论

第一版通过 giscus 支持评论。

要求：

- 文章页渲染 `GiscusComments` 组件。
- 评论数据存储在 GitHub Discussions。
- 站点不将评论存入 Astro 内容或 Cloudflare 存储。
- Cloudflare Pages 仍保持静态部署，不需要 Functions。
- RSS 不包含评论。

配置：

- 在 GitHub 仓库启用 Discussions。
- 在 giscus 中配置仓库。
- 将公开的 giscus 配置值放在已提交的站点配置模块中；giscus 的 repository ID 和 category ID 是公开嵌入配置，不属于密钥。
- 如果本地开发时 giscus 配置不完整，则不渲染评论嵌入。

## 部署

Cloudflare Pages 设置：

- Framework preset：Astro
- Build command：`npm run build`
- Output directory：`dist`
- Node 版本：通过 `.nvmrc` 或 `package.json` 的 `engines` 固定

Astro 的 `site` 值在绑定自定义域名前使用初始 Cloudflare Pages URL。

默认值：

```ts
site: "https://hans-blog.pages.dev"
```

## 错误处理

主要失败模式是内容不合法。文章元数据不合法时，站点应在构建阶段失败。

预期处理：

- Content Collections 校验必填字段和类型。
- 草稿文章从公开视图和 RSS 中过滤。
- 没有文章时页面显示干净的空状态。
- 缺少 giscus 配置不应导致站点失败。
- 无效文章 slug 或缺失文章使用 Astro 静态路由的默认行为。

## 测试与验收标准

第一版满足以下条件即可验收：

- Astro 项目可以通过 `npm run build` 构建。
- 首页渲染 Editorial 布局。
- `/blog/` 按发布时间倒序列出非草稿文章。
- `/blog/<slug>/` 渲染文章元数据、标签、正文和 giscus 区域。
- `/about/` 可以渲染。
- `/rss.xml` 可以渲染，并排除草稿。
- 示例草稿文章不会公开出现。
- 桌面和移动端视口下站点布局可用。
- Cloudflare Pages 可以按文档设置从仓库完成构建。

## 实施输入

- 自定义域名绑定前，Astro `site` 初始值使用 `https://hans-blog.pages.dev`。
- GitHub 仓库创建并启用 Discussions 后，再生成最终 giscus 的 `repo`、`repoId`、`category` 和 `categoryId`。
- 视觉风格先采用克制、适合阅读的 Editorial 方向；具体字体层级和颜色 token 可在实施时选择，不改变产品范围。
