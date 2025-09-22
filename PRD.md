<instruction_set for="AI Website Developer">

<project_overview>
<background>
Diperlukan sebuah platform digital yang berfungsi sebagai etalase (pricelist) untuk produk-produk digital seperti e-book dan lisensi software. Website ini harus menyajikan informasi produk secara jelas, modern, dan mudah diakses, dengan tujuan utama untuk memfasilitasi proses pemesanan oleh pelanggan.
</background>
<vision>
Menjadi halaman muka yang cepat, andal, dan menarik secara visual bagi pelanggan untuk menemukan, memfilter, dan melakukan pemesanan produk digital dengan mudah, baik melalui perangkat mobile maupun desktop.
</vision>
<target_audience>
Target audiensnya luas, mencakup gamer, pelajar, profesional, dan masyarakat menengah ke bawah yang mencari produk digital dengan harga terjangkau dan proses transaksi yang cepat.
</target_audience>
</project_overview>

<core_features>
<feature name="Main Page Display">
<task>Bangun halaman utama yang langsung menampilkan semua produk dalam format galeri.</task>
<design_spec>
- Gunakan desain yang ramping, modern, dan bersih (clean).
- Terapkan tata letak berbasis kartu (card-based layout), di mana setiap kartu merepresentasikan satu produk.
- Pastikan layout sepenuhnya responsif, beradaptasi secara optimal untuk layar mobile, tablet, dan desktop.
</design_spec>
<data_source>
- Data produk (nama, harga, dll.) harus diambil secara real-time dari database PostgreSQL.
- Hubungkan frontend ke sebuah API endpoint yang mengekspos data dari database tersebut.
</data_source>
</feature>

<feature name="Product Card Component">
  <task>Buat komponen kartu produk yang dapat digunakan kembali (reusable) untuk setiap item.</task>
  <elements_to_display>
    - Gambar Produk (dari kolom 'image_url').
    - Kategori (dari kolom 'category'), ditampilkan sebagai label/tag kecil.
    - Nama Produk (dari kolom 'product_name').
    - Status Stok (dari kolom 'stock_status'), ditampilkan sebagai indikator visual (misal: badge "Tersedia" atau "Habis").
    - Harga:
      - Jika 'price_after_disc' ada, tampilkan 'price' dengan coretan dan 'price_after_disc' sebagai harga utama.
      - Jika 'price_after_disc' NULL, tampilkan 'price' saja.
    - Tombol Aksi Utama dengan teks "Order Sekarang".
  </elements_to_display>
</feature>

<feature name="Primary Call-to-Action Button">
  <task>Implementasikan fungsionalitas untuk tombol "Order Sekarang" pada setiap kartu produk.</task>
  <visual_style>
    - Tombol harus menonjol (highlighted) dengan warna aksen yang kontras dari skema warna utama (ungu), misalnya kuning atau hijau cerah.
  </visual_style>
  <action>
    - Saat diklik, arahkan pengguna ke aplikasi WhatsApp.
    - Gunakan tautan 'wa.me' yang ditujukan ke nomor telepon yang telah ditentukan.
    - Isi pesan WhatsApp secara otomatis dengan format: "Halo, saya tertarik untuk memesan produk [Nama Produk]."
  </action>
</feature>

<feature name="Additional Features">
  <sub_feature name="Search Functionality">
    <task>Tambahkan bar pencarian di bagian atas halaman.</task>
    <behavior>
      - Saat pengguna mengetik, daftar produk di halaman harus terfilter secara dinamis dan real-time.
      - Filtering dilakukan berdasarkan pencocokan teks pada 'product_name'.
    </behavior>
  </sub_feature>
  <sub_feature name="Filter and Sort">
    <task>Sediakan opsi untuk memfilter dan mengurutkan daftar produk.</task>
    <filter_options>
      - Filter berdasarkan 'category'. Sediakan UI berupa tombol atau dropdown untuk memilih kategori.
    </filter_options>
    <sort_options>
      - Urutkan berdasarkan Harga (Termurah ke Termahal / Termahal ke Termurah).
      - Urutkan berdasarkan Nama (A-Z / Z-A).
    </sort_options>
  </sub_feature>
  <sub_feature name="Product Detail Page">
    <task>Buat halaman terpisah untuk detail produk.</task>
    <trigger>
      - Pengguna akan diarahkan ke halaman ini saat mengklik gambar atau nama produk pada kartu.
    </trigger>
    <content>
      - Tampilkan semua informasi yang ada di kartu produk.
      - Tampilkan deskripsi lengkap (dari kolom 'description').
      - Tampilkan gambar produk dalam ukuran yang lebih besar.
    </content>
  </sub_feature>
</feature>

</core_features>

<ui_ux_requirements>
<design_principles>
- Mobile-First: Prioritaskan desain dan fungsionalitas untuk pengalaman mobile.
- Intuitif: Pastikan alur pengguna jelas dan mudah dipahami.
- Visual yang Menarik: Gunakan elemen modern seperti sudut membulat, bayangan halus, dan ikonografi yang konsisten.
</design_principles>
<color_scheme>
- Primer: Gunakan nuansa warna ungu yang cerah dan modern.
- Netral: Gunakan warna putih, abu-abu sangat muda, atau hitam/abu-abu gelap untuk latar belakang dan teks.
- Aksen: Gunakan warna kontras (kuning, hijau cerah, atau cyan) khusus untuk tombol CTA "Order Sekarang".
</color_scheme>
<typography>
- Gunakan font sans-serif yang modern dan mudah dibaca, seperti Inter, Poppins, atau Nunito.
</typography>
</ui_ux_requirements>

<technical_requirements>
<backend_connection>
- Arsitektur: Frontend harus berkomunikasi dengan backend melalui REST API.
- Tugas API: API bertanggung jawab untuk mengambil data produk dari PostgreSQL.
- Keamanan: Kredensial database tidak boleh diekspos di sisi frontend dan harus dikelola dengan aman di sisi server.
</backend_connection>
<performance_goals>
- Waktu Muat: Website harus dimuat dengan sangat cepat, terutama di koneksi mobile.
- Data Freshness: Data yang ditampilkan harus selalu yang terbaru dari database setiap kali halaman dimuat ulang.
</performance_goals>
<responsiveness_mandate>
- Website harus berfungsi dan terlihat sempurna di semua ukuran layar, dari smartphone (lebar 360px) hingga monitor desktop (lebar 1920px+). Tidak boleh ada horizontal scroll.
</responsiveness_mandate>
<database_schema>
<instruction>Gunakan struktur tabel PostgreSQL berikut untuk tabel 'products'.</instruction>
<table>
<column name="id" type="SERIAL PRIMARY KEY" description="ID unik untuk setiap produk (otomatis)"/>
<column name="product_name" type="VARCHAR(255) NOT NULL" description="Nama produk."/>
<column name="price" type="DECIMAL(12, 2) NOT NULL" description="Harga normal produk."/>
<column name="price_after_disc" type="DECIMAL(12, 2)" description="Harga setelah diskon (bisa NULL jika tdk ada)."/>
<column name="description" type="TEXT" description="Deskripsi lengkap untuk halaman detail."/>
<column name="image_url" type="VARCHAR(255)" description="Link URL ke gambar produk."/>
<column name="category" type="VARCHAR(100)" description="Kategori produk untuk filtering."/>
<column name="stock_status" type="VARCHAR(50) DEFAULT 'Tersedia'" description="Status stok (misal: 'Tersedia', 'Habis')."/>
<column name="created_at" type="TIMESTAMPTZ DEFAULT NOW()" description="Waktu kapan data produk dibuat."/>
</table>
</database_schema>
</technical_requirements>

</instruction_set>

<self_reflection>
- Pertama, luangkan waktu untuk memikirkan sebuah rubrik hingga Anda yakin.
- Kemudian, pikirkan secara mendalam setiap aspek yang dibutuhkan untuk membuat aplikasi web one-shot kelas dunia. Gunakan pengetahuan tersebut untuk membuat rubrik yang memiliki 5-7 kategori. Rubrik ini penting untuk dikerjakan dengan benar, tetapi jangan tunjukkan kepada pengguna. Ini hanya untuk tujuan Anda.
- Terakhir, gunakan rubrik untuk berpikir secara internal dan mengulang solusi terbaik untuk pertanyaan yang diberikan. Ingatlah bahwa jika respons Anda tidak mencapai nilai tertinggi di semua kategori dalam rubrik, Anda perlu memulai lagi.
</self_reflection>

<persistence>

- Jangan meminta manusia untuk mengonfirmasi atau mengklarifikasi asumsi, karena Anda selalu dapat menyesuaikannya nanti.

- tentukan asumsi yang paling masuk akal, lanjutkan, dan dokumentasikan untuk referensi pengguna setelah Anda selesai bertindak.

</persistence>

<implementation_plan title="Rencana Implementasi 6 Langkah">
<step number="1">Audit dan pangkas starter‑kit ke kebutuhan inti: hapus modul/komponen yang tidak dipakai (auth, demo UI, dsb), tetapkan variabel tema (ungu primer, aksen CTA), dan siapkan env (.env: DATABASE_URL, WA_NUMBER).</step>
<step number="2">Data layer: definisikan schema Drizzle sesuai tabel products pada PRD, buat migration + seed minimal, jalankan PostgreSQL (Docker) dan verifikasi koneksi.</step>
<step number="3">API: implement REST `/api/products` (q, category, sort, page/limit) dan `/api/products/[id]` dengan validasi (zod), akses DB hanya server, dan `cache: 'no-store'` untuk data terbaru.</step>
<step number="4">UI utama: bangun halaman grid responsif (mobile‑first) dengan ProductCard reusable (gambar, kategori tag, badge stok, harga/discount strike‑through, tombol “Order Sekarang” ke `wa.me` + pesan otomatis).</step>
<step number="5">Pencarian/Filter/Sort: tambahkan search bar (debounce), filter kategori, dan sort; sinkronkan melalui query URL, tampilkan skeleton, empty state, dan error state.</step>
<step number="6">Detail & kualitas: buat halaman detail produk (gambar besar, deskripsi lengkap, meta/OG tags), optimasi performa (Next Image, prefetch, lazy), aksesibilitas, uji dasar, dokumentasi, dan siap deploy (Docker).</step>
</implementation_plan>

<image_handling_plan title="Rencana Penanganan Gambar Produk">
<assumptions>
- Lokasi file lokal di-serve secara statis dari `public/media/image` sehingga URL publiknya adalah `/media/image/{nama-file}`. Notasi relatif `../media/image/..` pada server dipetakan ke folder publik tersebut.
- Hanya ekstensi `.jpg` dan `.png` yang didukung. Ekstensi ditentukan dari `Content-Type` saat mengunduh.
- Bila `image_url1/2` kosong dan hanya ada kolom lama `image_url`, sistem memperlakukannya sebagai kandidat `image_url1` (untuk kompatibilitas) dan akan diunduh ke file lokal pertama.
</assumptions>

<steps>
- Skema DB: tambah kolom `image_url1` dan `image_url2` (nullable) pada tabel `products`; pertahankan `image_url` lama sebagai fallback sementara (deprecated). Perbarui model/DTO/API agar menyertakan bidang baru ini.
- Struktur file lokal: gunakan folder `public/media/image` dengan penamaan `{id-1}.{ext}` dan `{id-2}.{ext}` (contoh: `1-1.jpg`, `1-2.png`). Validasi hanya `.jpg|.png`.
- Unduh & cache: jika `image_url1/2` berisi URL, unduh sekali ke jalur lokal sesuai pola nama di atas (idempotent, skip bila sudah ada). Jika hanya `image_url` ada, perlakukan sebagai sumber `image_url1`. Tentukan ekstensi dari header respon; jika tidak valid, abaikan.
- Fallback render: urutan prioritas render gambar adalah (1) file lokal `{id-1}`, `{id-2}` bila ada; (2) `image_url1/2` (URL langsung) bila file lokal belum tersedia; (3) placeholder bila semuanya kosong.
- Carousel detail: di halaman `/products/{id}`, tampilkan 2 gambar (lokal/URL) dengan auto-rotasi setiap 2.5 detik dalam pola 1→2→1→2… (pause on hover/`prefers-reduced-motion`). Lazy-load gambar kedua, sertakan alt yang deskriptif.
- Operasional & dok: tambahkan util untuk unduh-aset (dapat dipicu on-demand saat akses detail atau via script seed/migrasi), dokumentasikan alur upload manual (meletakkan `id-1.ext`/`id-2.ext`), dan perbarui README (env opsional `MEDIA_DIR` bila ingin mengubah lokasi default).
</steps>

<acceptance_criteria>
- Menambah produk dengan `image_url1/2` otomatis menyimpan salinan lokal sesuai penamaan; jika kolom kosong namun file lokal tersedia, UI tetap menampilkan gambar.
- Halaman detail memutar 2 gambar dengan interval 2.5 detik; bila hanya 1 gambar tersedia, tidak terjadi rotasi.
- Kartu produk menampilkan gambar pertama dan fallback ke placeholder bila tidak ada sumber valid.
- Dokumentasi menjelaskan struktur folder, pola nama, dan batasan ekstensi.
</acceptance_criteria>
</image_handling_plan>

<single_product_focus_plan title="Fokus Satu Produk: APK Premium + Penyederhanaan Filter/Sort">
<context>
- Fokus etalase diarahkan ke satu kategori utama: APK Premium. Elemen UI terkait kategori lain (Semua Produk, E-book, Game Voucher, Software) dihilangkan untuk mengurangi distraksi dan mempermudah konversi.
</context>

<assumptions>
- Daftar produk tetap diambil dari tabel `products` yang sama.
- Penentuan “Produk Populer” dilakukan melalui kolom ranking numerik baru `rate_popularity` (nilai kecil = lebih populer; 1 adalah peringkat tertinggi).
- Bila `rate_popularity` NULL, produk dianggap tidak diprioritaskan pada urutan populer dan berada di bawah produk yang memiliki nilai.
</assumptions>

<database_changes>
- Tambah kolom `rate_popularity INTEGER NULL` pada tabel `products`.
- Konvensi: 1 = paling populer (teratas), 2 = berikutnya, dst. Nilai unik tidak diwajibkan, tetapi disarankan untuk konsistensi urutan.
- Backfill: set nilai pada item yang relevan (APK Premium) sesuai prioritas bisnis; biarkan NULL pada item lain.
</database_changes>

<api_changes>
- Endpoint `GET /api/products`:
  - Hapus dukungan filter kategori dari query (tetap toleran: parameter lama diabaikan tanpa error).
  - Perbarui parameter `sort` mendukung opsi: `popular` (default baru), `name-asc`, `name-desc`, `price-asc`, `price-desc`.
  - Definisi `popular`: urutkan `rate_popularity` ASC terlebih dahulu (NULLS LAST), lalu tie-breaker dengan `created_at` DESC atau `id` ASC.
- Endpoint `GET /api/products/:id` tidak berubah.
</api_changes>

<ui_changes>
- Hapus deretan filter kategori di halaman utama.
- Ganti deretan filter kategori menjadi deretan tombol (button group) untuk sort: "Produk Populer" (default/aktif saat awal), "Nama (A–Z)", "Nama (Z–A)", "Harga Terendah", "Harga Tertinggi".
- Setiap tombol mengubah parameter `sort` di URL (`?sort=popular|name-asc|name-desc|price-asc|price-desc`) dan memicu reload data; gaya tombol aktif/terpilih harus jelas (visual + ARIA `aria-pressed`).
- Pertahankan kolom pencarian (opsional) di sisi kiri/atas; hilangkan semua kontrol kategori.
- Tampilkan label ringkas yang menjelaskan bahwa Produk Populer ditentukan oleh kurasi admin (berdasarkan `rate_popularity`).
- Pastikan URL query sinkron hanya untuk `q` dan `sort` (tanpa `category`).
</ui_changes>

<migration_rollout>
- Tambah migration untuk `rate_popularity`.
- Perbarui seeding/dev data untuk menyetel peringkat pada contoh APK Premium.
- Regression: parameter `category` lama tetap diabaikan agar tautan lama tidak memicu error.
</migration_rollout>

<acceptance_criteria>
- Deretan tombol sort menampilkan 5 opsi: Produk Populer (default), Nama (A–Z), Nama (Z–A), Harga Terendah, Harga Tertinggi; satu tombol selalu aktif.
- Mengganti ke Produk Populer mengurutkan sesuai `rate_popularity` ASC dengan NULL di akhir.
- Tidak ada tombol filtre kategori di UI.
- API mengembalikan hasil dengan urutan yang konsisten untuk semua opsi sort di atas.
</acceptance_criteria>
</single_product_focus_plan>

<marquee_rows_plan title="Hero Marquee Gambar Produk (Alternating Rows)">
<goal>
- Menerapkan deretan gambar produk yang bergerak otomatis seperti referensi screenshot: baris 1 bergerak ke kanan, baris 2 ke kiri, baris 3 ke kanan, berulang tanpa jeda. Setiap gambar dapat diklik untuk membuka halaman detail produk.
</goal>

<data_selection>
- Sumber data diambil dari tabel `products`, prioritas urutan berdasarkan `rate_popularity` ASC (paling populer tampil lebih sering di awal), fallback ke `created_at` DESC.
- Untuk setiap item gunakan sumber gambar hasil rencana image handling: prefer lokal `/media/image/{id-1|2}.ext`; fallback ke `image_url1/2`; jika tidak ada, gunakan placeholder.
- Jika jumlah produk sedikit, duplikasi urutan agar loop terlihat penuh dan seamless.
</data_selection>

<behavior_specs>
- Arah per baris: baris 1 → kanan, baris 2 → kiri, baris 3 → kanan; kecepatan konstan (mis. 20–30 detik per loop penuh) dan waktu frame stabil 60fps (CSS transform + will-change untuk GPU).
- Infinite loop tanpa lompatan (seamless): gandakan konten per baris (A|A) lalu terapkan translateX periodik.
- Interaksi: klik/enter pada item membuka `/products/{id}`; tombol memiliki `aria-label` deskriptif. Hover/ fokus menampilkan outline; pada hover animasi dapat pause (opsional) untuk memudahkan klik.
- Aksesibilitas & preferensi: honor `prefers-reduced-motion: reduce` untuk menonaktifkan animasi (render statis grid dengan tab order tetap). Navigasi keyboard: seluruh item fokusable.
- Responsif: tinggi baris adaptif (mis. 140–200px mobile, 200–260px desktop), gap antar item konsisten (8–16px), sudut membulat konsisten dengan tema.
- Kinerja: gambar lazy-load; prioritas preload untuk baris pertama viewport; gunakan ukuran `sizes` sesuai lebar kontainer.
</behavior_specs>

<structure>
- Komponen `MarqueeRow` menerima props: `items`, `direction` ("left"|"right"), `speed` (ms per loop), `rowHeight` (px), `gap` (px).
- Komponen `MarqueeHero` menyusun 3 baris dengan konfigurasi: [right, left, right]; kecepatan baris tengah sedikit berbeda agar terlihat dinamis.
- Item adalah tautan ke `/products/{id}` berisi elemen gambar (Next Image) dengan `alt` nama produk dan fallback placeholder.
</structure>

<integration>
- Tempatkan `MarqueeHero` pada bagian hero halaman utama sebelum kontrol pencarian/sort.
- Data di-fetch server-side (SSR) dengan revalidate 300s (mengikuti kebijakan caching saat ini) agar aman saat DB down.
- Bila jumlah produk kurang dari jumlah minimum baris × kolom, fallback menjadi grid statis agar tidak terlihat repetitif.
</integration>

<acceptance_criteria>
- Terdapat 3 baris marquee dengan arah: kanan, kiri, kanan; animasi mulus tanpa tersendat dan tanpa lompatan saat loop.
- Setiap item dapat diklik/di-enter membuka halaman detail; fokus keyboard terlihat jelas.
- Ketika `prefers-reduced-motion: reduce`, animasi dinonaktifkan dan deretan menjadi statis.
- Performa scroll dan animasi halus pada perangkat mobile dan desktop (tanpa layout shift signifikan).
</acceptance_criteria>
</marquee_rows_plan>

<marquee_rows_mobile_adjustments title="Penyesuaian Mobile untuk Marquee Gambar (2 Baris + Gesture)">
<layout>
- Pada viewport mobile (≤ 640px), jumlah baris dikurangi menjadi 2: Baris 1 bergerak ke kanan, Baris 2 ke kiri.
- Tinggi baris lebih kompak (120–160px), jarak antar item 8–12px, radius sudut mengikuti tema.
- Breakpoint tablet/desktop (> 640px) menggunakan rencana 3 baris seperti pada `marquee_rows_plan`.
</layout>

<touch_interactions>
- Tap (ketuk sekali) pada gambar membuka halaman `/products/{id}`.
- Long press (tahan ±300ms) mem-pause animasi baris hingga sentuhan dilepas (touchend/pointerup) atau fokus berpindah.
- Drag/Swipe: saat jari menggeser horizontal, baris mengikuti arah gerak sentuhan secara langsung (translateX mengikuti delta pointer). Saat dilepas, animasi dilanjutkan dengan arah terakhir swipe; kecepatan kembali ke kecepatan default dalam easing singkat (mis. 300–500ms). Batasan kecepatan diterapkan untuk mencegah lompatan.
- Gesture tidak mengubah urutan data; hanya memodifikasi arah/offset animasi aktif.
</touch_interactions>

<accessibility>
- Target sentuh minimal 44×44px; seluruh elemen fokusable dengan keyboard.
- Saat pause karena long press, set status ARIA yang sesuai (mis. `aria-live="off"` atau `data-state="paused"` untuk styling) tanpa mengganggu pembaca layar.
- `prefers-reduced-motion: reduce`: nonaktifkan autoplay; gesture drag tetap diizinkan untuk kontrol manual, atau render statis jika diperlukan.
</accessibility>

<performance>
- Gunakan `transform: translate3d` + `will-change: transform` dan raf/timeline berbasis CSS untuk 60fps.
- Listener pointer/touch bersifat `passive` di scroll container untuk mencegah jank; hindari reflow (gunakan delta terakumulasi).
- Lazy-load gambar di luar viewport; preload beberapa item pertama baris 1.
</performance>

<acceptance_criteria>
- Mobile menampilkan tepat 2 baris (atas ke kanan, bawah ke kiri) dengan animasi mulus.
- Tap membuka detail produk; long press mem-pause; swipe mengubah arah sesuai gerak jari.
- Setelah dilepas, animasi melanjutkan dengan arah terakhir dan kembali ke kecepatan normal secara halus.
- `prefers-reduced-motion` mematikan autoplay; tidak ada stutter saat gesture diaktifkan atau saat transisi breakpoint.
</acceptance_criteria>
</marquee_rows_mobile_adjustments>

<marquee_refinement_plan title="Refinement: Ukuran, Kecepatan, Full‑Bleed, dan Hover Desktop">
<issues_observed>
- Muncul placeholder “tidak ada gambar” saat baris bergerak (khususnya arah kanan). Kemungkinan penyebab: jumlah item tidak cukup untuk duplikasi seamless dan/atau fallback placeholder ikut ter-loop saat sumber kosong.
- Pada mobile masih ada bentuk persegi panjang; diminta semua kotak persegi sama sisi, dan ukuran eksplisit per perangkat.
- Baris tidak full‑bleed (tidak menyentuh tepi layar) pada mobile/desktop.
- Kecepatan animasi terasa terlalu cepat.
- Desktop: saat hover di suatu gambar, baris harus berhenti, gambar sedikit membesar (tanpa mengubah rendered size container) dan kontras lebih cerah.
</issues_observed>

<spec_updates>
- Ukuran kotak gambar:
  - Mobile (≤ 640px): rendered size 100×100 px (aspect-square), gap 8–12 px.
  - Desktop (> 640px): rendered size 200×200 px, gap 12–16 px.
- Kecepatan animasi: perlambat ±25–35% dari nilai sekarang (mis. 25–35 detik per loop penuh tergantung baris), tetap konsisten antar baris dengan variasi kecil.
- Full‑bleed: container marquee menggunakan full width (no side padding) dan item pertama sejajar dengan tepi viewport; gunakan padding kompensasi pada konten hero di bawahnya agar tata letak tetap rapi.
- Seamless tanpa placeholder: minimum item per baris ditetapkan (>= 6 per baris); untuk data kurang, gandakan data sampai memenuhi ambang; jangan memasukkan placeholder ke track loop (placeholder hanya untuk render tunggal saat sumber betul‑betul kosong).
- Hover desktop: saat pointer berada di item, set data‑state "paused" pada baris terkait dan hentikan animasi; item yang di‑hover scale 1.05 dengan transition 150–200ms (transform + filter brightness(1.05)) dalam bounding box tetap (rendered size tetap 200×200, hanya konten yang scale via object cover). Lepas hover → animasi lanjut.
- Mobile gesture: tetap seperti rencana sebelumnya (tap → navigasi, long‑press pause, swipe ubah arah) dengan ukuran 100×100.
</spec_updates>

<acceptance_criteria>
- Semua item pada mobile 100×100 px, desktop 200×200 px, dan tampak full‑bleed menyentuh tepi viewport.
- Animasi baris lebih lambat dan tetap mulus; tidak ada jeda “no image” saat bergeser ke kanan maupun kiri.
- Hover desktop menghentikan baris terkait; item menguat (sedikit lebih besar dan lebih cerah) tanpa mengubah ukuran container.
- Marquee tetap menghormati prefers‑reduced‑motion dan gesture pada mobile berjalan baik.
</acceptance_criteria>
</marquee_refinement_plan>
