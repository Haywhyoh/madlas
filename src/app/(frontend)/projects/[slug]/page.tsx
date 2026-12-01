import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/json-ld";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/icons/icon";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/sections/cta-banner";
import { YoutubeEmbed } from "@/components/youtube-embed";
import { getProjectBySlug, getProjects, getProjectsByService } from "@/lib/cms/projects";
import { getServiceBySlug, getServiceLabel } from "@/lib/service-options";
import { whatsappUrl } from "@/lib/site-config";

type Params = { slug: string };

export const dynamic = "force-dynamic";

export async function generateStaticParams(): Promise<Params[]> {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return buildMetadata({
    title: `${project.title} — Fabrication Project`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    keywords: [project.category, project.location, "steel fabrication Nigeria"],
    image: project.image,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const service = getServiceBySlug(project.serviceSlug);
  const serviceLabel = getServiceLabel(project.serviceSlug);

  const sameServiceProjects = project.serviceSlug
    ? await getProjectsByService(project.serviceSlug)
    : [];
  const relatedFromService = sameServiceProjects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);
  const allProjects = relatedFromService.length > 0 ? [] : await getProjects();
  const related =
    relatedFromService.length > 0
      ? relatedFromService
      : allProjects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <>
      <script
        {...jsonLdScriptProps(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.title, path: `/projects/${project.slug}` },
          ])
        )}
      />

      <article className="relative overflow-hidden bg-ink pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
        <Container className="relative">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-cream/50"
          >
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <Icon name="arrow-right" className="h-3 w-3" />
            <Link href="/projects" className="hover:text-gold">
              Projects
            </Link>
            <Icon name="arrow-right" className="h-3 w-3" />
            <span className="text-gold">{project.category}</span>
          </nav>

          <span className="inline-flex rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-ink">
            {project.category}
          </span>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-cream sm:text-4xl md:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-sm uppercase tracking-wide text-cream/60">
            {project.location} · {project.year}
          </p>
        </Container>
      </article>

      <section className="bg-cream py-16 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-[1fr_0.4fr]">
          <div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-ink/10 bg-ink">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 65vw"
              />
            </div>

            {project.gallery && project.gallery.length > 0 ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.gallery.map((item) => (
                  <figure
                    key={item.src}
                    className="overflow-hidden rounded-2xl border border-ink/10 bg-white"
                  >
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
                      />
                    </div>
                    {item.caption ? (
                      <figcaption className="px-4 py-3 text-sm text-ink/65">
                        {item.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            ) : null}

            {project.videos && project.videos.length > 0 ? (
              <div className="mt-10 space-y-8">
                <h2 className="font-display text-2xl font-bold text-ink">
                  Project Videos
                </h2>
                {project.videos.map((video) => (
                  <YoutubeEmbed
                    key={video.url}
                    url={video.url}
                    title={video.title}
                  />
                ))}
              </div>
            ) : null}

            <h2 className="mt-10 font-display text-2xl font-bold text-ink">
              Project Overview
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              {project.summary}
            </p>

            <p className="mt-6 leading-relaxed text-ink/70">
              Madlas Global fabricated and erected this job from the Ilepa
              workshop in Ogun State. The same yard builds tankers, storage
              tanks, steel structures, filling-station canopies, truck bodies,
              and elevated towers for companies across Nigeria.
            </p>

            <div className="mt-8">
              <Button href={whatsappUrl()}>Discuss a Similar Job</Button>
            </div>
          </div>

          <aside className="space-y-10">
            <div className="rounded-2xl border border-ink/10 bg-white p-6">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold-dark">
                Project Details
              </h3>
              <dl className="mt-5 space-y-4 text-sm">
                {service && (
                  <div>
                    <dt className="text-ink/45">Service</dt>
                    <dd className="mt-1 font-medium text-ink">
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-gold-dark hover:underline"
                      >
                        {serviceLabel}
                      </Link>
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-ink/45">Category</dt>
                  <dd className="mt-1 font-medium text-ink">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-ink/45">Location</dt>
                  <dd className="mt-1 font-medium text-ink">{project.location}</dd>
                </div>
                <div>
                  <dt className="text-ink/45">Year</dt>
                  <dd className="mt-1 font-medium text-ink">{project.year}</dd>
                </div>
              </dl>
            </div>

            {related.length > 0 && (
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold-dark">
                  More Projects
                </h3>
                <ul className="mt-5 space-y-5">
                  {related.map((item) => (
                    <li
                      key={item.slug}
                      className="border-b border-ink/10 pb-5 last:border-0"
                    >
                      <Link href={`/projects/${item.slug}`} className="group">
                        <p className="font-display text-sm font-bold leading-snug text-ink group-hover:text-gold-dark">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-ink/50">
                          {item.location} · {item.year}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
