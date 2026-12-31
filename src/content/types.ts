export type City = "shanghai" | "hangzhou" | "chengdu";

/** Text may contain links written as [label](https://...) or [label](/safety). */
export type Block =
  | string
  | { list: string[] }
  | { steps: { title: string; body: string }[] }
  /** Short answers side by side with what they are about. */
  | { rows: { label: string; value: string }[] }
  /** Cards side by side. */
  | { panels: Panel[] }
  | { price: Price };

export type Panel = {
  title: string;
  /** A short label above the title. */
  tag?: string;
  /** A sum of money, set large. */
  amount?: string;
  rows?: { label: string; value: string }[];
  list?: string[];
};

export type Price = { amount: string; unit: string; label: string; note: string };

/** `group` starts a new group of sections and names it. */
export type Section = { id: string; title: string; blocks: Block[]; group?: string };

export type ProsePage = {
  metaTitle: string;
  description: string;
  title: string;
  lead: string;
  sections: Section[];
};

/** The square drawings, see ExperienceArt. */
export type Art = "sachet" | "perfume" | "pipa" | "hanfu" | "go" | "lake" | "opera" | "tea" | "panda";

/** What sort of activity a day is about. */
export type Kind = "campus" | "youth" | "culture" | "science" | "city";

export type Day = {
  city: City;
  title: string;
  kinds?: Kind[];
  /** The day in a few lines, for the home page. */
  body: string;
  /** The day in full, for the program page. */
  plan: { time: string; what: string }[];
  art?: Art;
};

export const proseSlugs = [
  "yes-visa",
  "safety",
  "faq",
  "about",
  "contact",
  "privacy",
  "terms",
  "refunds",
] as const;
export type ProseSlug = (typeof proseSlugs)[number];

export const slugs = ["program", ...proseSlugs] as const;
export type Slug = (typeof slugs)[number];

export type Content = {
  htmlLang: string;
  ui: {
    skip: string;
    homeLabel: string;
    menu: string;
    mainNav: string;
    nav: { slug: Slug; label: string }[];
    legalNav: { slug: Slug; label: string }[];
    otherLanguage: string;
    register: string;
    registerNote: string;
    onThisPage: string;
    newTab: string;
  };
  footer: {
    tagline: string;
    independence: string;
    emailLabel: string;
    columns: { title: string; links: { label: string; href: string }[] }[];
    rights: string;
  };
  notFound: { title: string; body: string; home: string };
  days: Day[];
  kinds: Record<Kind, string>;
  cities: Record<City, { name: string; otherName: string; theme?: string; nights: string; host?: string; summary: string; arrive?: string }>;
  home: {
    metaTitle: string;
    description: string;
    /** A line above the title, naming the program. */
    kicker?: string;
    title: string[];
    lead: string;
    price: Price;
    itineraryLink: string;
    facts: { label: string; value: string }[];
    board: {
      title: string;
      label: string;
      hint: string;
      day: (n: number, city: string) => string;
      previous: string;
      next: string;
      /** Shown below the itinerary. */
      note: string;
    };
    experiences: {
      title: string;
      lead: string;
      previous: string;
      next: string;
      items: { art: Art; city: City; name: string; body: string; alt: string }[];
    };
    citiesTitle: string;
    why: { title: string; items: { title: string; body: string }[] };
    money: {
      title: string;
      lead: string;
      included: { title: string; list: string[]; not: string; more: string };
      awards: { title: string; body: string; items: { amount: string; name: string }[]; note: string; more: string };
    };
    campus: { title: string; lead: string; items: { tag: string; title: string; body: string }[]; more: string };
    parents: { title: string; items: { title: string; body: string }[]; more: string };
    status: {
      title: string;
      lead: string;
      groups: { title: string; rows: { label: string; value: string }[] }[];
    };
    closing: { title: string; body: string; email: string; more: string };
  };
  program: {
    metaTitle: string;
    description: string;
    title: string;
    lead: string;
    draft: string;
    dayLabel: (n: number) => string;
    /** Links to the parts of the page, and to the safety page. */
    jump: { label: string; links: { label: string; href: string }[] };
    pace: Section;
    cost: Section;
    included: Section;
    scholarship: Section;
  };
  pages: Record<ProseSlug, ProsePage>;
};
