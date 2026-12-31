import type { Block } from "@/content/types";
import type { Locale } from "@/site";
import { PriceTag } from "./PriceTag";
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
    if ("rows" in block) return <Rows key={i} rows={block.rows} locale={locale} />;
    if ("price" in block) return <PriceTag key={i} price={block.price} />;
    if ("panels" in block) {
      return (
        <div key={i} className="panels">
          {block.panels.map((panel) => (
            <div key={panel.title}>
              {panel.tag && <p className="panels__tag">{panel.tag}</p>}
              <h3>{panel.title}</h3>
              {panel.amount && <p className="panels__amount">{panel.amount}</p>}
              {panel.rows && <Rows rows={panel.rows} locale={locale} />}
              {panel.list && (
                <ul>
                  {panel.list.map((item) => (
                    <li key={item}>
                      <RichText text={item} locale={locale} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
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

function Rows({ rows, locale }: { rows: { label: string; value: string }[]; locale: Locale }) {
  return (
    <dl className="rows">
      {rows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>
            <RichText text={row.value} locale={locale} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
