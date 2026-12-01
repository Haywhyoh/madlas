import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/data";

export function RelatedProjects({
  projects,
  serviceTitle,
}: {
  projects: Project[];
  serviceTitle?: string;
}) {
  if (projects.length === 0) return null;

  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
              <span className="h-px w-8 bg-gold-dark" />
              Related Projects
            </div>
            <h2 className="max-w-xl text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {serviceTitle
                ? `Jobs From Our ${serviceTitle}`
                : "Related Fabrication Jobs"}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/65">
              Real work Madlas Global has fabricated and erected for this line of
              service.
            </p>
          </div>
          <Button href="/projects" variant="ghost" className="hidden sm:inline-flex">
            View All Projects
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group overflow-hidden rounded-2xl border border-ink/10 bg-ink transition hover:border-gold/40"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-ink">
                  {project.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-bold text-cream group-hover:text-gold">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-wide text-gold/70">
                  {project.location} · {project.year}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 sm:hidden">
          <Button href="/projects" variant="ghost">
            View All Projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
