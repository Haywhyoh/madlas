import { RichText as LexicalRichText } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";

type Props = {
  data: SerializedEditorState;
  className?: string;
};

export function RichText({ data, className }: Props) {
  return (
    <LexicalRichText
      data={data}
      className={
        className ??
        "prose-content max-w-none space-y-4 text-base leading-relaxed text-ink/70 [&_blockquote]:border-l-4 [&_blockquote]:border-gold [&_blockquote]:bg-white [&_blockquote]:p-6 [&_blockquote]:italic [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink [&_a]:text-gold-dark [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5"
      }
    />
  );
}
