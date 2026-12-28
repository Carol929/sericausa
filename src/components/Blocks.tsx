import type { Block } from "@/content/types";
import type { Locale } from "@/site";
import { RichText } from "./links";

export function Blocks({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  return blocks.map((block, i) => {
    if (typeof block === "string") {
      return (
        <p key={i}>
          <RichText text={block} locale={locale} />
        </p>
      );
    }
    if ("list" in block) {
      return (
        <ul key={i}>
          {block.list.map((item) => (
            <li key={item}>
              <RichText text={item} locale={locale} />
            </li>
          ))}
        </ul>
      );
    }
    return (
      <ol key={i} className="steps">
        {block.steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>
              <RichText text={step.body} locale={locale} />
            </p>
          </li>
        ))}
      </ol>
    );
  });
}
