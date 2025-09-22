"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";

import { cn } from "@/lib/utils";
import type { ProductSort } from "@/lib/repositories/products";

interface CatalogueControlsProps {
  query?: string;
  sort: ProductSort;
}

const sortButtons: { label: string; value: ProductSort }[] = [
  { label: "Produk Populer", value: "popular" },
  { label: "Nama (A-Z)", value: "name-asc" },
  { label: "Nama (Z-A)", value: "name-desc" },
  { label: "Harga Terendah", value: "price-asc" },
  { label: "Harga Tertinggi", value: "price-desc" },
];

export function CatalogueControls({ query, sort }: CatalogueControlsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [term, setTerm] = useState(query ?? "");
  const [isPending, startTransition] = useTransition();
  const isInitial = useRef(true);

  const updateParams = useCallback(
    (patch: Record<string, string | undefined>) => {
      const next = new URLSearchParams(searchParams?.toString() ?? "");

      Object.entries(patch).forEach(([key, value]) => {
        if (value === undefined || value === "") {
          next.delete(key);
        } else {
          next.set(key, value);
        }
      });

      if ("page" in patch && (!patch.page || patch.page === "1")) {
        next.delete("page");
      }

      startTransition(() => {
        const queryString = next.toString();
        router.push(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
      });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    setTerm(query ?? "");
  }, [query]);

  useEffect(() => {
    if (isInitial.current) {
      isInitial.current = false;
      return;
    }

    const handler = setTimeout(() => {
      updateParams({ q: term || undefined, page: "1" });
    }, 350);

    return () => clearTimeout(handler);
  }, [term, updateParams]);

  const handleSortChange = (value: ProductSort) => {
    updateParams({ sort: value === "popular" ? undefined : value, page: "1" });
  };

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex w-full items-center gap-3 rounded-full border border-border bg-muted px-4 py-2 text-sm text-muted-foreground focus-within:ring-2 focus-within:ring-primary">
          <span className="hidden text-xs font-medium uppercase tracking-wide text-muted-foreground sm:inline">
            Cari
          </span>
          <input
            type="search"
            placeholder="Cari produk..."
            className="w-full border-none bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            disabled={isPending}
          />
        </label>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {sortButtons.map((option) => {
            const active = sort === option.value;
            return (
              <button
                key={option.value}
                type="button"
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  active
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-white text-muted-foreground hover:border-primary hover:text-primary",
                )}
                onClick={() => handleSortChange(option.value)}
                aria-pressed={active}
                disabled={isPending}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
