export const revalidate = 300;

import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductImageRotator } from "@/components/product-image-rotator";
import { ProductPrice } from "@/components/product-price";
import { getProductImageSources } from "@/lib/images";
import { cn } from "@/lib/utils";
import { findProductById } from "@/lib/repositories/products";
import { productIdParamSchema } from "@/lib/validators/product";

interface PageParams {
  params: {
    id: string;
  };
}

const defaultMetadata: Metadata = {
  title: "Produk - WS Pricelist",
  description: "Detail produk WS Pricelist.",
};

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const parsed = productIdParamSchema.safeParse(params.id);

  if (!parsed.success) {
    return defaultMetadata;
  }

  try {
    const product = await findProductById(parsed.data);

    if (!product) {
      return defaultMetadata;
    }

    const description = product.description
      ? product.description.length > 160
        ? `${product.description.slice(0, 157)}...`
        : product.description
      : `Detail produk ${product.productName} dari WS Pricelist.`;

    const ogImage = product.imageUrl1 ?? product.imageUrl ?? undefined;

    return {
      title: `${product.productName} - WS Pricelist`,
      description,
      openGraph: {
        title: product.productName,
        description,
        images: ogImage ? [ogImage] : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title: product.productName,
        description,
        images: ogImage ? [ogImage] : undefined,
      },
    } as Metadata;
  } catch (error) {
    console.error("generateMetadata failed", error);
    return defaultMetadata;
  }
}

export default async function ProductDetailPage({ params }: PageParams) {
  const parsed = productIdParamSchema.safeParse(params.id);

  if (!parsed.success) {
    notFound();
  }

  const product = await findProductById(parsed.data);

  if (!product) {
    notFound();
  }

  const whatsappNumber = process.env.WA_NUMBER ?? process.env.NEXT_PUBLIC_WA_NUMBER ?? "";
  const message = `Halo, saya tertarik untuk memesan produk ${product.productName}.`;
  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : undefined;
  const isAvailable = (product.stockStatus ?? "").toLowerCase() !== "habis";
  const updatedAt = product.createdAt ? new Date(product.createdAt) : null;
  const imageSources = await getProductImageSources(product);
  const imagesForRotator = imageSources.map(({ src, alt }) => ({ src, alt }));

  return (
    <main className="mx-auto flex min-h-screen w-full flex-col gap-12 px-4 pb-16 pt-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <Link
          href="/"
          prefetch
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary focus-visible:text-primary"
        >
          <span aria-hidden>{"<"}</span>
          Kembali ke daftar produk
        </Link>
      </div>

      <article className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <ProductImageRotator images={imagesForRotator} interval={2500} />

        <div className="flex flex-col gap-6">
          {product.category ? (
            <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              {product.category}
            </span>
          ) : null}

          <header className="space-y-3">
            <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">{product.productName}</h1>
            <DetailStockBadge status={product.stockStatus} />
          </header>

          <ProductPrice price={product.price} priceAfterDisc={product.priceAfterDisc} emphasis="large" />

          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-primary" aria-hidden />
              <span>ID Produk: {product.id}</span>
            </div>
            {updatedAt ? (
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-primary" aria-hidden />
                <span>Diperbarui {new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(updatedAt)}</span>
              </div>
            ) : null}
          </div>

          <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-foreground">Deskripsi Produk</h2>
            <Description content={product.description} />
          </div>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <a
              href={isAvailable && whatsappLink ? whatsappLink : undefined}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                isAvailable && whatsappLink
                  ? "bg-accent text-accent-foreground hover:bg-accent/90"
                  : "cursor-not-allowed bg-muted text-muted-foreground",
              )}
              aria-disabled={!isAvailable || !whatsappLink}
            >
              Order via WhatsApp
            </a>
          </div>
        </div>
      </article>
    </main>
  );
}

function Description({ content }: { content: string | null | undefined }) {
  if (!content || !content.trim().length) {
    return <p className="mt-3 text-sm text-muted-foreground">Belum ada deskripsi untuk produk ini.</p>;
  }

  const paragraphs = content
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className="prose prose-neutral mt-3 text-sm text-muted-foreground">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}

function DetailStockBadge({ status }: { status: string | null }) {
  if (!status) {
    return null;
  }

  const normalized = status.toLowerCase();
  const isAvailable = normalized === "tersedia";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize",
        isAvailable ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700",
      )}
    >
      {status}
    </span>
  );
}
