import { getYoutubeEmbedUrl } from "@/lib/youtube";

type YoutubeEmbedProps = {
  url: string;
  title?: string;
  className?: string;
};

export function YoutubeEmbed({ url, title, className }: YoutubeEmbedProps) {
  const embedUrl = getYoutubeEmbedUrl(url);
  if (!embedUrl) return null;

  return (
    <div className={className}>
      {title ? (
        <p className="mb-3 text-sm font-semibold text-ink">{title}</p>
      ) : null}
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-ink/10 bg-ink">
        <iframe
          src={embedUrl}
          title={title || "Project video"}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
}
