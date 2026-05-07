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
