import { getContent } from "@/content";
import type { Locale } from "@/site";
import { SmartLink } from "./links";

export function RegisterButton({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <SmartLink href="form" locale={locale} className={`button ${className}`}>
      {getContent(locale).ui.register}
    </SmartLink>
  );
}
