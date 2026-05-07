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
