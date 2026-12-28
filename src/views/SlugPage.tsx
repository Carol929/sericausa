import { slugs, type Slug } from "@/content/types";
import type { Locale } from "@/site";
import { Program } from "./Program";
import { ProsePage } from "./ProsePage";

export type SlugParams = { params: Promise<{ slug: Slug }> };

export const slugParams = () => slugs.map((slug) => ({ slug }));

export function SlugPage({ locale, slug }: { locale: Locale; slug: Slug }) {
  return slug === "program" ? <Program locale={locale} /> : <ProsePage locale={locale} slug={slug} />;
}
