import type { Metadata } from "next";
import { getContent } from "@/content";
import type { Slug } from "@/content/types";
import { localPath, site, type Locale } from "@/site";

export function pageMetadata(locale: Locale, slug?: Slug): Metadata {
  const content = getContent(locale);
  const page = slug ? (slug === "program" ? content.program : content.pages[slug]) : content.home;
  const route = slug ? `/${slug}` : "/";
  const url = localPath(locale, route);
  return {
    metadataBase: new URL(site.url),
    title: page.metaTitle,
    description: page.description,
    alternates: {
      canonical: url,
      languages: {
        en: localPath("en", route),
        "zh-CN": localPath("zh", route),
        "x-default": localPath("en", route),
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: page.metaTitle,
      description: page.description,
      url,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      images: [{ url: `/og-${locale}.jpg`, width: 1200, height: 630, alt: content.home.title.join(locale === "zh" ? "" : " ") }],
    },
    twitter: { card: "summary_large_image" },
  };
}
