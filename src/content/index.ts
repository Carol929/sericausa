import type { Locale } from "@/site";
import { en } from "./en";
import { zh } from "./zh";
import type { Content } from "./types";

const all: Record<Locale, Content> = { en, zh };

export const getContent = (locale: Locale): Content => all[locale];
