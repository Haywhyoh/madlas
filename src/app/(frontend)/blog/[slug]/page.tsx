import type { Metadata } from "next";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { articleJsonLd, breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/json-ld";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/icons/icon";
import { Button } from "@/components/ui/button";
import { RichText } from "@/components/cms/rich-text";
import { getPostBySlug, getPosts } from "@/lib/cms/posts";
import { whatsappUrl } from "@/lib/site-config";

export const dynamic = "force-dynamic";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: [post.category],
  });
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function hasLexicalContent(content: unknown): content is SerializedEditorState {
  return Boolean(
    content &&
      typeof content === "object" &&
      "root" in content &&
      (content as SerializedEditorState).root?.children?.length,
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const posts = await getPosts();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const showCmsBody = hasLexicalContent(post.content);

  return (
    <>
      <script
        {...jsonLdScriptProps(
          articleJsonLd({
            title: post.title,
            description: post.excerpt,
            path: `/blog/${post.slug}`,
            image: "/images/og-cover.jpg",
            datePublished: post.date,
            author: post.author,
          })
        )}
      />
      <script
        {...jsonLdScriptProps(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ])
        )}
      />

      <article className="relative overflow-hidden bg-ink pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-cream/50">
            <Link href="/" className="hover:text-gold">Home</Link>
            <Icon name="arrow-right" className="h-3 w-3" />
            <Link href="/blog" className="hover:text-gold">Blog</Link>
            <Icon name="arrow-right" className="h-3 w-3" />
            <span className="text-gold">{post.category}</span>
          </nav>

          <span className="inline-flex rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-ink">
            {post.category}
          </span>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-cream sm:text-4xl md:text-5xl">
            {post.title}
          </h1>

          <div className="mt-6 flex items-center gap-4 text-sm text-cream/60">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 font-display text-xs font-bold text-gold">
              {post.author
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
            <span>{post.author}</span>
            <span>·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
        </Container>
      </article>

      <section className="bg-cream py-16 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-[1fr_0.4fr]">
          <div className="prose-content max-w-none">
            {showCmsBody ? (
              <>
                <RichText data={post.content as SerializedEditorState} />
                <div className="mt-8">
                  <Button href={whatsappUrl()}>Contact Our Team</Button>
                </div>
              </>
            ) : (
              <>
                <p className="text-lg leading-relaxed text-ink/75">{post.excerpt}</p>

                <p className="mt-6 leading-relaxed text-ink/70">
                  Madlas Global Investment Company is a steel fabrication company
                  in Nigeria. The notes on this page come from workshop and site
                  work: tankers, tanks, structures, filling station canopies,
                  truck bodies, and elevated towers, built in Ogun State and
                  erected for companies in more than 20 states.
                </p>

                <h2 className="mt-10 font-display text-2xl font-bold text-ink">
                  Why This Matters for Your Project
                </h2>
                <p className="mt-4 leading-relaxed text-ink/70">
                  Getting these decisions right upfront prevents costly delays,
                  structural risk, and compliance issues later in a
                  project&apos;s lifecycle. Our team is available to review your
                  drawings and specifications at no cost — reach out and
                  we&apos;ll respond within one business day.
                </p>

                <blockquote className="mt-8 border-l-4 border-gold bg-white p-6 text-base italic text-ink/70">
                  &ldquo;We fabricate the steel and we erect it. That is the work
                  Madlas Global Investment Company does for companies across
                  Nigeria.&rdquo; — {post.author}
                </blockquote>

                <h2 className="mt-10 font-display text-2xl font-bold text-ink">
                  Talk to Our Engineering Team
                </h2>
                <p className="mt-4 leading-relaxed text-ink/70">
                  Have a fabrication job to discuss? Send the drawings and the
                  site, and Madlas Global will quote the workshop work and the
                  erection.
                </p>

                <div className="mt-8">
                  <Button href={whatsappUrl()}>Contact Our Team</Button>
                </div>
              </>
            )}
          </div>

          <aside>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold-dark">
              More Articles
            </h3>
            <ul className="mt-5 space-y-5">
              {related.map((item) => (
                <li key={item.slug} className="border-b border-ink/10 pb-5 last:border-0">
                  <Link href={`/blog/${item.slug}`} className="group">
                    <p className="font-display text-sm font-bold leading-snug text-ink group-hover:text-gold-dark">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-ink/50">
                      {formatDate(item.date)} · {item.readTime}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>
    </>
  );
}
