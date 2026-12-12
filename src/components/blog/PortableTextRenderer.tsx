import { ReactNode } from "react";
import {
  PortableTextBlock,
  PortableTextMarkDef,
  PortableTextSpan,
} from "@/data/blogFallback";
import { urlForSanityRef } from "@/sanity/lib/image";

function renderSpan(
  span: PortableTextSpan,
  markDefs: PortableTextMarkDef[] = []
): ReactNode {
  let content: ReactNode = span.text;

  for (const mark of span.marks ?? []) {
    if (mark === "strong") {
      content = <strong className="font-semibold text-deep">{content}</strong>;
    } else if (mark === "em") {
      content = <em className="italic">{content}</em>;
    } else if (mark === "code") {
      content = (
        <code className="rounded-[6px] bg-deep/[0.07] px-1.5 py-0.5 text-[0.9em] text-royal">
          {content}
        </code>
      );
    } else {
      const def = markDefs.find((d) => d._key === mark);
      if (def?.href) {
        content = (
          <a
            href={def.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-royal underline decoration-royal/40 underline-offset-4 hover:decoration-royal"
          >
            {content}
          </a>
        );
      }
    }
  }

  return content;
}

export function PortableTextRenderer({
  blocks = [],
}: {
  blocks?: PortableTextBlock[];
}) {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div className="space-y-6 text-base leading-[1.78] text-body2 sm:text-[17px]">
      {blocks.map((block) => {
        if (block._type === "image") {
          const url = urlForSanityRef(block.assetRef, 1400);
          if (!url) return null;
          return (
            <figure key={block._key} className="my-8 space-y-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={block.alt ?? ""}
                className="w-full rounded-[12px] border border-deep/10 object-cover"
              />
              {block.caption && (
                <figcaption className="text-xs text-body2/80">
                  {block.caption}
                </figcaption>
              )}
            </figure>
          );
        }

        const children = (block.children ?? []).map((span) => (
          <span key={span._key}>{renderSpan(span, block.markDefs)}</span>
        ));

        if (block.listItem === "bullet") {
          return (
            <li
              key={block._key}
              className="ml-6 list-disc text-body2 marker:text-royal"
            >
              {children}
            </li>
          );
        }

        if (block.listItem === "number") {
          return (
            <li
              key={block._key}
              className="ml-6 list-decimal text-body2 marker:font-semibold marker:text-royal"
            >
              {children}
            </li>
          );
        }

        switch (block.style) {
          case "h2":
            return (
              <h2
                key={block._key}
                className="pt-4 font-display text-2xl font-semibold tracking-tight text-deep sm:text-3xl"
              >
                {children}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={block._key}
                className="pt-2 font-display text-xl font-semibold text-deep sm:text-2xl"
              >
                {children}
              </h3>
            );
          case "h4":
            return (
              <h4
                key={block._key}
                className="font-display text-lg font-semibold text-deep"
              >
                {children}
              </h4>
            );
          case "blockquote":
            return (
              <blockquote
                key={block._key}
                className="my-6 rounded-r-[12px] border-l-4 border-royal bg-white/80 px-6 py-5 font-display text-xl font-medium leading-snug text-deep shadow-[0_12px_30px_-20px_rgba(26,63,209,0.3)]"
              >
                {children}
              </blockquote>
            );
          default:
            return <p key={block._key}>{children}</p>;
        }
      })}
    </div>
  );
}
