import Image from "next/image";
import Link from "next/link";

import { type Product } from "@/db/schema/products";
import { getProductImageSources } from "@/lib/images";
import { ProductPrice } from "@/components/product-price";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  whatsappNumber: string;
}

export async function ProductCard({ product, whatsappNumber }: ProductCardProps) {
  const isAvailable = (product.stockStatus ?? "").toLowerCase() !== "habis";
  const message = `Halo, saya tertarik untuk memesan produk ${product.productName}.`;
  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : undefined;
  const productHref = `/products/${product.id}`;

  const imageSources = await getProductImageSources(product);
  const primaryImage = imageSources[0];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-within:-translate-y-1 focus-within:shadow-lg">
      <Link href={productHref} className="relative block aspect-[4/3] w-full overflow-hidden bg-muted">
        {primaryImage ? (
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover"
            unoptimized={primaryImage.src.startsWith("http")}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 via-primary/5 to-primary/30 text-sm text-muted-foreground">
            Tidak ada gambar
          </div>
        )}
        {product.category ? (
          <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-primary shadow">
            {product.category}
          </span>
        ) : null}
        <span className="sr-only">Lihat detail {product.productName}</span>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <Link href={productHref} className="hover:text-primary focus-visible:text-primary focus-visible:underline">
            <h3 className="text-base font-semibold text-foreground line-clamp-2">{product.productName}</h3>
          </Link>
          <StockBadge status={product.stockStatus} />
        </div>

        <ProductPrice price={product.price} priceAfterDisc={product.priceAfterDisc} />

        <div className="mt-auto">
          <a
            href={isAvailable && whatsappLink ? whatsappLink : undefined}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              isAvailable && whatsappLink
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "cursor-not-allowed bg-muted text-muted-foreground",
            )}
            aria-disabled={!isAvailable || !whatsappLink}
          >
            Order Sekarang
          </a>
        </div>
      </div>
    </article>
  );
}

interface StockBadgeProps {
  status: Product["stockStatus"];
}

function StockBadge({ status }: StockBadgeProps) {
  if (!status) {
    return null;
  }

  const normalized = status.toLowerCase();
  const isAvailable = normalized === "tersedia";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-semibold capitalize",
        isAvailable ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700",
      )}
    >
      {status}
    </span>
  );
}
