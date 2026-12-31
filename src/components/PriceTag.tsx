import type { Price } from "@/content/types";

export function PriceTag({ price }: { price: Price }) {
  return (
    <div className="price">
      <p className="price__amount">
        <strong>{price.amount}</strong> {price.unit}
      </p>
      <p className="price__about">
        <span>{price.label}</span> <span>{price.note}</span>
      </p>
    </div>
  );
}
