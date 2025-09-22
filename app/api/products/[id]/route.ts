import { NextRequest, NextResponse } from "next/server";

import { findProductById } from "@/lib/repositories/products";
import { productIdParamSchema } from "@/lib/validators/product";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface RouteContext {
  params: {
    id: string;
  };
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const parsedId = productIdParamSchema.safeParse(context.params.id);

  if (!parsedId.success) {
    return NextResponse.json(
      {
        error: "Invalid product id",
        details: parsedId.error.flatten().formErrors,
      },
      { status: 400 },
    );
  }

  try {
    const product = await findProductById(parsedId.data);

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ data: product }, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch product detail", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 },
    );
  }
}