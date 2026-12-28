"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localPath, type Locale } from "@/site";
import { Logo } from "./Logo";

type Props = {
  locale: Locale;
  homeLabel: string;
  menuLabel: string;
  navLabel: string;
  nav: { slug: string; label: string }[];
  otherLanguage: string;
  registerLabel: string;
  formUrl: string;
  newTab: string;
  /** Set on the 404 page, which has no counterpart in the other language. */
  languageLinkToHome?: boolean;
};

export function Header(props: Props) {
  const { locale } = props;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const other: Locale = locale === "en" ? "zh" : "en";
  const samePage = locale === "zh" ? pathname.replace(/^\/zh(?=\/|$)/, "") || "/" : pathname;

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <a href={localPath(locale, "/")} className="site-header__logo" aria-label={props.homeLabel}>
          <Logo />
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {props.menuLabel}
        </button>
        <nav id="site-nav" className="site-nav" aria-label={props.navLabel} data-open={open}>
          <ul>
            {props.nav.map((item) => {
              const href = localPath(locale, `/${item.slug}`);
              return (
                <li key={item.slug}>
                  <a href={href} aria-current={`${pathname.replace(/\/$/, "")}/` === href ? "page" : undefined}>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <a
          className="language-link"
          href={localPath(other, props.languageLinkToHome ? "/" : samePage)}
          hrefLang={other === "zh" ? "zh-CN" : "en"}
          lang={other === "zh" ? "zh-CN" : "en"}
        >
          {props.otherLanguage}
        </a>
        <a className="button button--small" href={props.formUrl} target="_blank" rel="noopener noreferrer">
          {props.registerLabel}
          <span className="visually-hidden"> ({props.newTab})</span>
        </a>
      </div>
    </header>
  );
}
