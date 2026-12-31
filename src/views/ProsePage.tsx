import { Fragment } from "react";
import { Blocks } from "@/components/Blocks";
import { RegisterButton } from "@/components/RegisterButton";
import { RichText } from "@/components/links";
import { getContent } from "@/content";
import type { ProseSlug } from "@/content/types";
import type { Locale } from "@/site";

const withRegister: ProseSlug[] = ["yes-visa", "safety", "faq", "about", "contact"];

export function ProsePage({ locale, slug }: { locale: Locale; slug: ProseSlug }) {
  const { pages, ui } = getContent(locale);
  const page = pages[slug];
  const grouped = page.sections.some((section) => section.group);

  return (
    <>
      <div className="page-head">
        <h1>{page.title}</h1>
        <p className="page-head__lead">
          <RichText text={page.lead} locale={locale} />
        </p>
      </div>
      <div className="wrap split prose-page">
        <nav aria-labelledby="toc">
          <p id="toc">{ui.onThisPage}</p>
          <ul>
            {page.sections.map((section) => (
              <li key={section.id}>
                {section.group && <strong>{section.group}</strong>}
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={grouped ? "prose prose--grouped" : "prose"}>
          {page.sections.map((section) => {
            // In a grouped page the group is the heading, and the questions sit under it.
            const Title = grouped ? "h3" : "h2";
            return (
              <Fragment key={section.id}>
                {section.group && <h2 className="prose__group">{section.group}</h2>}
                <section id={section.id}>
                  <Title>{section.title}</Title>
                  <Blocks blocks={section.blocks} locale={locale} />
                </section>
              </Fragment>
            );
          })}
          {withRegister.includes(slug) && (
            <div className="prose__register">
              <RegisterButton locale={locale} />
              <p className="fine-print">{ui.registerNote}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
