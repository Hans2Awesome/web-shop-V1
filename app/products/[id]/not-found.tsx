import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full flex-col items-center justify-center gap-6 px-4 py-24 text-center text-muted-foreground">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold text-foreground">Produk tidak ditemukan</h1>
        <p className="max-w-md text-sm">
          Bisa jadi produk sudah tidak tersedia atau tautan yang Anda buka tidak valid. Silakan kembali ke daftar produk
          untuk melihat katalog terbaru.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
      >
        ← Kembali ke beranda
      </Link>
    </main>
  );
}