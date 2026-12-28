import type { MetadataRoute } from "next";
import { slugs } from "@/content/types";
import { localPath, site } from "@/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...slugs.map((slug) => `/${slug}`)].flatMap((route) => {
    const languages = {
      en: site.url + localPath("en", route),
      "zh-CN": site.url + localPath("zh", route),
    };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
