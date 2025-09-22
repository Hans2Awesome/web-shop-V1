import { NextRequest, NextResponse } from "next/server";

import { listProducts, type ProductSort } from "@/lib/repositories/products";
import { productListQuerySchema } from "@/lib/validators/product";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const DEFAULT_LIMIT = 12;
const DEFAULT_SORT: ProductSort = "popular";

export async function GET(request: NextRequest) {
  const searchParams = Object.fromEntries(request.nextUrl.searchParams.entries());
  const parsed = productListQuerySchema.safeParse(searchParams);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid query parameters",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { q } = parsed.data as { q?: string };
  const page = parsed.data.page ?? 1;
  const limit = parsed.data.limit ?? DEFAULT_LIMIT;
  const sort = (parsed.data.sort ?? DEFAULT_SORT) as ProductSort;

  try {
    const result = await listProducts({
      q: q ?? undefined,
      sort,
      page,
      limit,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch products", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}
