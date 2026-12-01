import { services } from "@/lib/data";

/** Shared service choices for Payload select fields and UI links. */
export const serviceOptions = services.map((service) => ({
  label: service.title,
  value: service.slug,
}));

export function getServiceBySlug(slug: string | null | undefined) {
  if (!slug) return undefined;
  return services.find((service) => service.slug === slug);
}

export function getServiceLabel(slug: string | null | undefined) {
  return getServiceBySlug(slug)?.title;
}
