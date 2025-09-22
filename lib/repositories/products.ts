import { db } from "@/db";
import { products } from "@/db/schema/products";
import { asc, desc, ilike, eq, sql, type SQL } from "drizzle-orm";

export type ProductSort = "popular" | "price-asc" | "price-desc" | "name-asc" | "name-desc";

export interface ProductListOptions {
  q?: string;
  sort: ProductSort;
  page: number;
  limit: number;
}

const sortMap: Record<Exclude<ProductSort, "popular">, SQL> = {
  "price-asc": asc(products.price),
  "price-desc": desc(products.price),
  "name-asc": asc(products.productName),
  "name-desc": desc(products.productName),
};

function buildWhereClause({ q }: Pick<ProductListOptions, "q">) {
  if (!q) {
    return undefined;
  }

  return ilike(products.productName, `%${q}%`);
}

function buildPopularityOrder(): SQL[] {
  return [
    sql`CASE WHEN ${products.ratePopularity} IS NULL THEN 1 ELSE 0 END`,
    asc(products.ratePopularity),
    desc(products.createdAt),
    asc(products.id),
  ];
}

export async function listProducts(options: ProductListOptions) {
  const { page, limit, sort } = options;
  const where = buildWhereClause(options);
  const offset = (page - 1) * limit;

  let listQuery = db.select().from(products);
  if (where) {
    listQuery = listQuery.where(where);
  }

  let totalQuery = db.select({ value: sql<number>`count(*)` }).from(products);
  if (where) {
    totalQuery = totalQuery.where(where);
  }

  const orderByClauses: SQL[] = [];

  if (sort === "popular") {
    orderByClauses.push(...buildPopularityOrder());
  } else {
    orderByClauses.push(sortMap[sort]);
  }

  const dataPromise = listQuery.orderBy(...orderByClauses).limit(limit).offset(offset);
  const totalPromise = totalQuery;

  const [data, totalResult] = await Promise.all([dataPromise, totalPromise]);
  const total = Number(totalResult[0]?.value ?? 0);

  return {
    data,
    meta: {
      page,
      limit,
      total,
      totalPages: total > 0 ? Math.ceil(total / limit) : 0,
    },
  };
}

export async function findProductById(id: number) {
  const result = await db
    .select()
    .from(products)
    .where(eq(products.id, id))
    .limit(1);

  return result[0] ?? null;
}

export async function getMarqueeProducts(limit: number) {
  const rows = await db
    .select()
    .from(products)
    .orderBy(...buildPopularityOrder())
    .limit(limit);

  return rows;
}
