'use client';

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

interface ProductImageRotatorProps {
  images: Array<{ src: string; alt: string }>;
  interval?: number;
}

export function ProductImageRotator({ images, interval = 2500 }: ProductImageRotatorProps) {
  const cleanImages = useMemo(() => images.filter((image) => Boolean(image?.src)), [images]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [cleanImages]);

  useEffect(() => {
    if (cleanImages.length <= 1) {
      return;
    }

    if (typeof window === "undefined") {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) {
      return;
    }

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % cleanImages.length);
    }, interval);

    return () => window.clearInterval(id);
  }, [cleanImages, interval]);

  const current = cleanImages[index] ?? cleanImages[0];

  if (!current) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-3xl bg-gradient-to-br from-primary/15 via-primary/5 to-primary/30 text-sm text-muted-foreground">
        Tidak ada gambar tersedia
      </div>
    );
  }

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-muted">
      <Image
        key={current.src}
        src={current.src}
        alt={current.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
        unoptimized={current.src.startsWith('http')}
        priority
      />
    </div>
  );
}
