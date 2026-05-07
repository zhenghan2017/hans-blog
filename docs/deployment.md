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
