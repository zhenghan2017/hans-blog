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
