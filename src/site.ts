/** Facts used across the whole site. Change them here once. */
export const site = {
  url: "https://sericausa.com",
  name: "Serica",
  legalName: "Serica LLC",
  email: "serica.officialcn@gmail.com",
  formUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSepa2In1UixwnUhalztodcMsDig6gPTp6zNmjpbkrocQvjWsQ/viewform",
} as const;

export type Locale = "en" | "zh";

type HostName = Record<Locale, string>;

/** Host universities. While a name is null, the site says "a university in ...". */
export const hosts: Record<"shanghai" | "hangzhou", HostName | null> = {
  shanghai: null,
  hangzhou: null,
};

/** Turns "/safety#advisory" into "/zh/safety/#advisory" for the Chinese site. */
export function localPath(locale: Locale, path: string): string {
  const [route, hash] = path.split("#");
  const base = locale === "zh" ? `/zh${route}` : route;
  const withSlash = base.endsWith("/") ? base : `${base}/`;
  return hash ? `${withSlash}#${hash}` : withSlash;
}
