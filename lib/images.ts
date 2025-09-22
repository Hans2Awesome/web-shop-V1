import { promises as fs } from "fs";
import path from "path";

import type { Product } from "@/db/schema/products";

const SUPPORTED_EXTENSIONS = ["jpg", "png"] as const;
const CONTENT_TYPE_TO_EXTENSION: Record<string, (typeof SUPPORTED_EXTENSIONS)[number]> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
};

const MEDIA_DIR = process.env.MEDIA_DIR ?? path.join(process.cwd(), "public", "media", "image");
const PUBLIC_PREFIX = "/media/image";

type ProductImageResult = {
  src: string;
  alt: string;
  isLocal: boolean;
};

export async function getProductImageSources(product: Product): Promise<ProductImageResult[]> {
  const results: ProductImageResult[] = [];

  const candidates: Array<{ index: 1 | 2; url: string | null | undefined }> = [
    { index: 1, url: product.imageUrl1 ?? product.imageUrl ?? null },
    { index: 2, url: product.imageUrl2 ?? null },
  ];

  for (const candidate of candidates) {
    const local = await findExistingLocalImage(product.id, candidate.index);
    if (local) {
      results.push({
        src: local,
        alt: `${product.productName} gambar ${candidate.index}`,
        isLocal: true,
      });
      continue;
    }

    if (candidate.url) {
      const downloaded = await downloadAndSave(candidate.url, product.id, candidate.index);
      if (downloaded) {
        results.push({
          src: downloaded,
          alt: `${product.productName} gambar ${candidate.index}`,
          isLocal: true,
        });
        continue;
      }

      results.push({
        src: candidate.url,
        alt: `${product.productName} gambar ${candidate.index}`,
        isLocal: false,
      });
    }
  }

  return results;
}

async function findExistingLocalImage(productId: number, index: 1 | 2): Promise<string | null> {
  await ensureMediaDir();

  for (const ext of SUPPORTED_EXTENSIONS) {
    const fileName = buildFileName(productId, index, ext);
    const fullPath = path.join(MEDIA_DIR, fileName);
    try {
      await fs.access(fullPath);
      return toPublicPath(fileName);
    } catch {
      // ignore
    }
  }

  return null;
}

async function downloadAndSave(url: string, productId: number, index: 1 | 2): Promise<string | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.warn(`Failed to download image ${url}: ${response.status}`);
      return null;
    }

    const contentType = response.headers.get("content-type");
    const extension = inferExtension(contentType);
    if (!extension) {
      console.warn(`Unsupported content-type for ${url}: ${contentType}`);
      return null;
    }

    const fileName = buildFileName(productId, index, extension);
    const fullPath = path.join(MEDIA_DIR, fileName);

    if (!(await fileExists(fullPath))) {
      const arrayBuffer = await response.arrayBuffer();
      await ensureMediaDir();
      await fs.writeFile(fullPath, Buffer.from(arrayBuffer));
    }

    return toPublicPath(fileName);
  } catch (error) {
    console.warn(`Failed to persist image ${url}:`, error);
    return null;
  }
}

function buildFileName(productId: number, index: 1 | 2, extension: (typeof SUPPORTED_EXTENSIONS)[number]) {
  return `${productId}-${index}.${extension}`;
}

function toPublicPath(fileName: string) {
  return `${PUBLIC_PREFIX}/${fileName}`.replace(/\\/g, "/");
}

function inferExtension(contentType: string | null): (typeof SUPPORTED_EXTENSIONS)[number] | null {
  if (!contentType) {
    return null;
  }

  const normalised = contentType.split(";")[0]?.toLowerCase();
  return CONTENT_TYPE_TO_EXTENSION[normalised] ?? null;
}

async function ensureMediaDir() {
  await fs.mkdir(MEDIA_DIR, { recursive: true });
}

async function fileExists(fullPath: string) {
  try {
    await fs.access(fullPath);
    return true;
  } catch {
    return false;
  }
}
