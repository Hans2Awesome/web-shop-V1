import { z } from "zod";

export const productListQuerySchema = z.object({
  q: z
    .string()
    .trim()
    .min(1, { message: "Query must not be empty" })
    .max(255, { message: "Query is too long" })
    .optional(),
  sort: z
    .enum(["popular", "price-asc", "price-desc", "name-asc", "name-desc"], {
      errorMap: () => ({
        message: "Sort must be one of popular, price-asc, price-desc, name-asc, or name-desc",
      }),
    })
    .optional(),
  page: z
    .coerce.number({ invalid_type_error: "Page must be a number" })
    .int({ message: "Page must be an integer" })
    .min(1, { message: "Page must be at least 1" })
    .optional(),
  limit: z
    .coerce.number({ invalid_type_error: "Limit must be a number" })
    .int({ message: "Limit must be an integer" })
    .min(1, { message: "Limit must be at least 1" })
    .max(100, { message: "Limit must not exceed 100" })
    .optional(),
}).passthrough();

export type ProductListQuery = z.infer<typeof productListQuerySchema>;

export const productIdParamSchema = z.coerce
  .number({ invalid_type_error: "Product id must be a number" })
  .int({ message: "Product id must be an integer" })
  .positive({ message: "Product id must be positive" });
