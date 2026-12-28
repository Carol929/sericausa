import { Fragment, type ReactNode } from "react";
import { getContent } from "@/content";
import { localPath, site, type Locale } from "@/site";

/**
 * A link that works for pages of this site, other sites, mailto: and the interest form.
 * The whole site uses plain links, not next/link: its pages are small static files, and the
 * prefetch files next/link asks for go missing when the export is built on Windows.
 */
export function SmartLink({
  href,
  locale,
  className,
  children,
}: {
  href: string;
  locale: Locale;
  className?: string;
  children: ReactNode;
}) {
  const target = href === "form" ? site.formUrl : href;
  if (/^(\/|mailto:)/.test(target)) {
    return (
      <a href={target.startsWith("/") ? localPath(locale, target) : target} className={className}>
        {children}
      </a>
    );
  }
  return (
    <a href={target} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> ({getContent(locale).ui.newTab})</span>
    </a>
  );
}

/** Renders text in which links are written as [label](target). */
export function RichText({ text, locale }: { text: string; locale: Locale }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return (
      <Fragment key={i}>
        {link ? (
          <SmartLink href={link[2]} locale={locale}>
            {link[1]}
          </SmartLink>
        ) : (
          part
        )}
      </Fragment>
    );
  });
}
