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
