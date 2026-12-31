import { Figtree, Marcellus } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { getContent } from "@/content";
import { localPath, site, type Locale } from "@/site";
import { Header } from "./Header";
import { Logo } from "./Logo";
import { SmoothScroll } from "./SmoothScroll";
import "@/app/globals.css";

const text = Figtree({ subsets: ["latin"], display: "swap", variable: "--font-text" });
// Letters cut like Roman inscriptions: Serica was the Romans' name for the land of silk.
const title = Marcellus({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-title" });
// Only the characters used in headings. See art/subset-font.py.
const titleCjk = localFont({
  src: "../fonts/noto-serif-sc-headings.woff2",
  weight: "600",
  display: "swap",
  preload: false,
  variable: "--font-title-cjk",
  adjustFontFallback: false,
});

/** The <html> document shared by both languages: header, page, footer. */
export function Shell({
  locale,
  isNotFound,
  children,
}: {
  locale: Locale;
  isNotFound?: boolean;
  children: ReactNode;
}) {
  const { ui, footer, htmlLang } = getContent(locale);
  return (
    <html lang={htmlLang} className={`${text.variable} ${title.variable} ${titleCjk.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          {ui.skip}
        </a>
        <Header
          locale={locale}
          homeLabel={ui.homeLabel}
          menuLabel={ui.menu}
          navLabel={ui.mainNav}
          nav={ui.nav}
          otherLanguage={ui.otherLanguage}
          registerLabel={ui.register}
          formUrl={site.formUrl}
          newTab={ui.newTab}
          languageLinkToHome={isNotFound}
        />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <Logo size={56} />
              <p>{footer.tagline}</p>
              <p>
                {footer.emailLabel}
                <br />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
            {footer.columns.map((column) => (
              <div key={column.title}>
                <h2>{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a href={localPath(locale, link.href)}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="site-footer__legal">
            <p>{footer.independence}</p>
            <ul>
              {ui.legalNav.map((item) => (
                <li key={item.slug}>
                  <a href={localPath(locale, `/${item.slug}`)}>{item.label}</a>
                </li>
              ))}
            </ul>
            <p>{footer.rights}</p>
          </div>
        </footer>
        <SmoothScroll />
      </body>
    </html>
  );
}
