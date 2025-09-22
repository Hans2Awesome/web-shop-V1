import { MarqueeHeroClient } from "@/components/marquee-hero.client";
import { getMarqueeProducts } from "@/lib/repositories/products";
import { getProductImageSources } from "@/lib/images";

const MARQUEE_LIMIT = 60;

type MarqueeItemData = {
  key: string;
  productId: number;
  productName: string;
  src: string;
  alt: string;
  href: string;
};

export async function MarqueeHero() {
  const products = await getMarqueeProducts(MARQUEE_LIMIT);

  const items = await Promise.all(
    products.map(async (product) => {
      const sources = (await getProductImageSources(product)).filter((source) => Boolean(source.src));

      if (!sources.length) {
        return [] as MarqueeItemData[];
      }

      return sources.map((source, index) => ({
        key: `${product.id}-${index}`,
        productId: product.id,
        productName: product.productName,
        src: source.src,
        alt: source.alt,
        href: `/products/${product.id}`,
      }));
    })
  );

  const flattened = items.flat().filter((item) => Boolean(item?.src));

  if (!flattened.length) {
    return null;
  }

  return <MarqueeHeroClient items={flattened} />;
}
