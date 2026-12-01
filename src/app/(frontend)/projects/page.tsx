import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/sections/cta-banner";
import { getProjects } from "@/lib/cms/projects";
import { getServiceBySlug } from "@/lib/service-options";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Steel Fabrication Projects in Nigeria",
  description:
    "Madlas Global fabrication jobs in Nigeria: fuel tanker trailers, the Northwest filling station, warehouse frames, storage tanks, box van bodies, and elevated towers.",
  path: "/projects",
  keywords: ["steel fabrication projects", "filling station construction", "tanker trailer fabrication"],
});

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <script
        {...jsonLdScriptProps(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ])
        )}
      />

      <PageHero
        eyebrow="Our Portfolio"
        title="Fabrication Jobs Across Nigeria"
        description="Tankers, filling stations, roof trusses, storage tanks, truck bodies, and elevated towers Madlas Global has fabricated and erected."
        crumb="Projects"
      />

      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const service = getServiceBySlug(project.serviceSlug);

              return (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group overflow-hidden rounded-2xl border border-ink/10 bg-ink transition hover:border-gold/40"
                >
                  <article>
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-ink">
                        {project.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <h2 className="font-display text-lg font-bold text-cream group-hover:text-gold">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-xs uppercase tracking-wide text-gold/70">
                        {project.location} · {project.year}
                      </p>
                      {service && (
                        <p className="mt-2 text-xs text-cream/45">
                          Service: {service.title}
                        </p>
                      )}
                      <p className="mt-3 text-sm leading-relaxed text-cream/60">
                        {project.summary}
                      </p>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
