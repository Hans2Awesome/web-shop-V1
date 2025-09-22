import { type Product } from "@/db/schema/products";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ProductPriceProps {
  price: Product["price"];
  priceAfterDisc: Product["priceAfterDisc"];
  className?: string;
  emphasis?: "large" | "regular";
}

export function ProductPrice({ price, priceAfterDisc, className, emphasis = "regular" }: ProductPriceProps) {
  const numericPrice = toNumber(price);
  const numericDiscount = priceAfterDisc === null || priceAfterDisc === undefined ? null : toNumber(priceAfterDisc);

  const hasDiscount = numericDiscount !== null && !Number.isNaN(numericDiscount);
  const primaryClass = emphasis === "large" ? "text-3xl" : "text-xl";

  return (
    <div className={cn("space-y-1", className)}>
      {hasDiscount ? (
        <>
          <span className="text-sm text-muted-foreground line-through">{formatCurrency(numericPrice)}</span>
          <p className={cn("font-semibold text-primary", primaryClass)}>{formatCurrency(numericDiscount)}</p>
        </>
      ) : (
        <p className={cn("font-semibold text-primary", primaryClass)}>{formatCurrency(numericPrice)}</p>
      )}
    </div>
  );
}

function toNumber(value: number | string | null | undefined) {
  if (typeof value === "number") {
    return value;
  }

  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}