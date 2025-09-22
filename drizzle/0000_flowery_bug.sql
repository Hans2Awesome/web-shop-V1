CREATE TABLE "products" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_name" varchar(255) NOT NULL,
	"price" numeric(12, 2) NOT NULL,
	"price_after_disc" numeric(12, 2),
	"description" text,
	"image_url" varchar(255),
	"category" varchar(100),
	"stock_status" varchar(50) DEFAULT 'Tersedia',
	"created_at" timestamp with time zone DEFAULT now()
);
