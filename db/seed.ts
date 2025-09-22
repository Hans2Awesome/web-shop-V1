import "dotenv/config";
import { db } from "./index";
import { products } from "./schema/products";

const sampleProducts = [
  {
    productName: "E-book Strategi Pemasaran Digital",
    price: "75000",
    priceAfterDisc: "59000",
    description:
      "Panduan praktis memaksimalkan pemasaran digital untuk UMKM, lengkap dengan template konten dan kalender harian.",
    imageUrl: null,
    imageUrl1: "https://picsum.photos/seed/marketing-guide/1200/800",
    imageUrl2: "https://picsum.photos/seed/marketing-notes/1200/800",
    ratePopularity: 1,
    category: "E-book",
    stockStatus: "Tersedia",
  },
  {
    productName: "Lisensi Software Akuntansi Pro",
    price: "350000",
    description:
      "Lisensi resmi software akuntansi dengan fitur laporan keuangan otomatis dan integrasi bank lokal.",
    imageUrl: null,
    imageUrl1: "https://picsum.photos/seed/accounting-suite/1200/800",
    imageUrl2: "https://picsum.photos/seed/finance-dashboard/1200/800",
    ratePopularity: 2,
    category: "Software",
    stockStatus: "Tersedia",
  },
  {
    productName: "Gift Card Game 500 Diamonds",
    price: "125000",
    priceAfterDisc: "110000",
    description:
      "Voucher top-up cepat untuk 500 Diamonds, cocok untuk gamer mobile dengan proses redeem instan.",
    imageUrl: null,
    imageUrl1: "https://picsum.photos/seed/game-topup/1200/800",
    imageUrl2: "https://picsum.photos/seed/game-diamonds/1200/800",
    ratePopularity: 3,
    category: "Game Voucher",
    stockStatus: "Habis",
  },
];

async function main() {
  console.info("⏳  Seeding products...");

  await db.delete(products);
  await db.insert(products).values(sampleProducts);

  console.info("✅  Seed completed (%s items)", sampleProducts.length);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌  Seed failed", error);
    process.exit(1);
  });
