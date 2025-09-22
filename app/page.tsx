import { CatalogueControls } from "@/components/catalogue-controls";
import { MarqueeHero } from "@/components/marquee-hero";
import { ProductCard } from "@/components/product-card";
import { listProducts, type ProductSort } from "@/lib/repositories/products";
import { productListQuerySchema } from "@/lib/validators/product";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 24;
export const revalidate = 300;

const DEFAULT_SORT: ProductSort = "popular";

interface PageProps {
  searchParams?: Record<string, string | string[]>;
}

export default async function Home({ searchParams }: PageProps) {
  const whatsappNumber = process.env.WA_NUMBER ?? process.env.NEXT_PUBLIC_WA_NUMBER ?? "";

  const plainParams = Object.fromEntries(
    Object.entries(searchParams ?? {}).map(([key, value]) => [key, Array.isArray(value) ? value[0] : value]),
  );

  const parsed = productListQuerySchema.safeParse(plainParams);

  const query = parsed.success ? parsed.data.q : undefined;
  const sort = (parsed.success && parsed.data.sort ? parsed.data.sort : DEFAULT_SORT) as ProductSort;
  const page = parsed.success && parsed.data.page ? parsed.data.page : DEFAULT_PAGE;
  const limit = parsed.success && parsed.data.limit ? parsed.data.limit : DEFAULT_LIMIT;

  let products: Awaited<ReturnType<typeof listProducts>>["data"] = [];
  let meta: Awaited<ReturnType<typeof listProducts>>["meta"] = {
    page,
    limit,
    total: 0,
    totalPages: 0,
  };
  const warning: string | null = parsed.success ? null : "Parameter pencarian tidak valid. Menampilkan seluruh produk.";
  let error: string | null = null;

  try {
    const catalogue = await listProducts({
      q: query,
      sort,
      page,
      limit,
    });

    products = catalogue.data;
    meta = catalogue.meta;
  } catch (err) {
    console.error("Failed to load products", err);
    error = "Produk belum dapat dimuat. Silakan coba lagi nanti.";
  }

  const hasFilters = Boolean((query && query.trim().length > 0) || sort !== DEFAULT_SORT);
  const showEmptyState = !error && products.length === 0;

  return (
    <main className="mx-auto flex min-h-screen w-full flex-col gap-12 px-4 pb-16 pt-12 sm:px-6 lg:px-8">
      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <MarqueeHero />
      </div>
      <header className="mx-auto max-w-2xl space-y-4 text-center">
        <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
          WS Pricelist
        </span>
        <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">
          APK premium pilihan dengan proses pemesanan super cepat
        </h1>
        <p className="text-base text-muted-foreground">
          Fokus kami adalah mengkurasi APK premium yang siap dipasang. Semua harga terkini dan bisa dipesan instan
          melalui WhatsApp.
        </p>
        {whatsappNumber ? null : (
          <p className="text-sm text-amber-600">
            Nomor WhatsApp belum dikonfigurasi. Tambahkan WA_NUMBER pada environment untuk mengaktifkan tombol order.
          </p>
        )}
      </header>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <CatalogueControls query={query} sort={sort} />

        {warning ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
            {warning}
          </div>
        ) : null}

        {error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-10 text-center text-rose-700">
            {error}
          </div>
        ) : showEmptyState ? (
          <div className="rounded-2xl border border-dashed border-border px-6 py-10 text-center text-muted-foreground">
            {hasFilters
              ? "Tidak ada produk yang cocok dengan pencarian Anda. Silakan ubah kata kunci atau opsi urutan."
              : "Belum ada produk yang bisa ditampilkan. Tambahkan data pada database untuk mulai menjual."}
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              Menampilkan {products.length} dari {meta.total} produk{hasFilters ? " terfilter" : ""}.
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} whatsappNumber={whatsappNumber} />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

