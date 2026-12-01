import Image from "next/image";
import { Drill, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import type { WorkshopMachine } from "@/lib/data";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

const placeholderIcons: Partial<Record<string, LucideIcon>> = {
  "drilling-machine": Drill,
};

const hireMessage =
  "Hello Madlas Global, I would like to rent a workshop machine for my project.";

type WorkshopMachinesProps = {
  machines: WorkshopMachine[];
};

export function WorkshopMachines({ machines }: WorkshopMachinesProps) {
  return (
    <section id="workshop-machines" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Workshop Hire"
            title="Rent a Machine for Your Project"
            description="Come to the Ilepa workshop and rent a machine for your own steelwork."
          />
          <div className="hidden shrink-0 sm:block">
            <Button href={whatsappUrl(hireMessage)}>Book a Machine</Button>
          </div>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {machines.map((machine) => {
            const PlaceholderIcon = placeholderIcons[machine.slug] ?? Drill;
            return (
              <li
                key={machine.slug}
                id={machine.slug}
                className="scroll-mt-28 flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-cream"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e7e2d8]">
                  {machine.images.length > 0 ? (
                    <div
                      className={`grid h-full ${machine.images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}
                    >
                      {machine.images.map((image) => (
                        <div key={image.src} className="relative h-full min-h-0">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-contain"
                            sizes={
                              machine.images.length > 1
                                ? "(max-width: 640px) 50vw, 16vw"
                                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            }
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="relative flex h-full flex-col items-center justify-center">
                      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
                      <PlaceholderIcon
                        className="relative h-12 w-12 text-gold"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="relative mt-4 rounded-full border border-gold/30 bg-ink/80 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold">
                        Image coming soon
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-xl font-bold text-ink">{machine.name}</h3>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">
                    Capacity
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-gold-dark">
                    {machine.capacity}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{machine.description}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-ink/10 bg-cream p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="max-w-xl text-sm leading-relaxed text-ink/70">
            The machines are at the workshop on {siteConfig.address.street}, {siteConfig.address.city}.
            Tell us which one you need and when you want to come.
          </p>
          <Button href={whatsappUrl(hireMessage)}>Book a Machine</Button>
        </div>
      </Container>
    </section>
  );
}
