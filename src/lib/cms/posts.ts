import { getPayload } from "payload";
import config from "@payload-config";
import {
  blogPosts as staticPosts,
  type BlogPost as SiteBlogPost,
} from "@/lib/data";
import type { Post as PayloadPost } from "@/payload-types";

function toDateString(value: string | null | undefined): string {
  if (!value) return new Date().toISOString().slice(0, 10);
  return value.slice(0, 10);
}

function mapPost(doc: PayloadPost): SiteBlogPost {
  return {
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt,
    category: doc.category,
    date: toDateString(doc.publishedAt),
    readTime: doc.readTime,
    author: doc.author,
    content: doc.content ?? null,
  };
}

export async function getPosts(): Promise<SiteBlogPost[]> {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "posts",
      depth: 0,
      limit: 100,
      sort: "-publishedAt",
      overrideAccess: true,
    });

    if (result.docs.length === 0) {
      return staticPosts;
    }

    return result.docs.map((doc) => mapPost(doc));
  } catch (error) {
    console.error("[cms] Failed to load posts, using static data:", error);
    return staticPosts;
  }
}

export async function getPostBySlug(
  slug: string,
): Promise<SiteBlogPost | null> {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "posts",
      depth: 1,
      limit: 1,
      where: {
        slug: {
          equals: slug,
        },
      },
      overrideAccess: true,
    });

    if (result.docs[0]) {
      return mapPost(result.docs[0]);
    }
  } catch (error) {
    console.error("[cms] Failed to load post by slug, using static data:", error);
  }

  return staticPosts.find((post) => post.slug === slug) ?? null;
}
