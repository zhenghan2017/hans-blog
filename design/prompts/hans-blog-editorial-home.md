# Hans Blog Editorial Homepage

Create a desktop homepage design for `Hans Blog`, an Astro personal blog.

Design direction:

- restrained editorial publication, not a marketing landing page
- light background, high readability, calm typography
- Chinese-first content
- no decorative gradient blobs or oversized product-style hero
- clear navigation: 首页, 博客, 关于, RSS
- first viewport should show the editorial intro and one featured article

Content:

- Site name: Hans Blog
- Eyebrow: Personal Publication
- Main headline: 记录技术、写作与个人知识系统。
- Supporting copy: 这里收集我对软件工程、AI 工具、工作流和长期思考的公开文章。
- Featured article:
  - title: 第一篇博客文章
  - date: 2026年5月7日
  - description: 用一篇示例文章验证 Astro 内容集合、列表页、文章页和 RSS。
  - tags: Astro, Blog
- Recent section title: 最近文章

Layout requirements:

- desktop canvas around 1440px wide
- max content width similar to 1040px
- hero uses a two-column editorial composition
- recent posts section appears below the hero
- mobile adaptation should stack the featured card below the intro

Use the existing implementation in `src/` as context, but produce a design file rather than code changes.
