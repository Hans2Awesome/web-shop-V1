import { pgTable, serial, varchar, numeric, text, timestamp, integer } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  productName: varchar("product_name", { length: 255 }).notNull(),
  price: numeric("price", { precision: 12, scale: 2 }).notNull(),
  priceAfterDisc: numeric("price_after_disc", { precision: 12, scale: 2 }),
  description: text("description"),
  imageUrl: varchar("image_url", { length: 255 }),
  imageUrl1: varchar("image_url1", { length: 255 }),
  imageUrl2: varchar("image_url2", { length: 255 }),
  ratePopularity: integer("rate_popularity"),
  category: varchar("category", { length: 100 }),
  stockStatus: varchar("stock_status", { length: 50 }).default("Tersedia"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
