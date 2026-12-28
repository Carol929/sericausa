import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { getContent } from "@/content";
import { localPath, type Locale } from "@/site";

export const metadata: Metadata = { title: "Page not found | Serica", robots: { index: false } };

export default function NotFound() {
  const languages: Locale[] = ["en", "zh"];
  return (
    <Shell locale="en" isNotFound>
      <div className="wrap page-head not-found">
        {languages.map((locale) => {
          const { notFound, htmlLang } = getContent(locale);
          const Heading = locale === "en" ? "h1" : "h2";
          return (
            <section key={locale} lang={htmlLang}>
              <Heading>{notFound.title}</Heading>
              <p>{notFound.body}</p>
              <p>
                <a href={localPath(locale, "/")}>{notFound.home}</a>
              </p>
            </section>
          );
        })}
      </div>
    </Shell>
  );
}
