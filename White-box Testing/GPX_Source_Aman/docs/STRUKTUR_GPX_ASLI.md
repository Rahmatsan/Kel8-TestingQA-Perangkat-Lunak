# Gambaran Struktur GPX untuk Latihan White-Box

**Teknologi:** Next.js App Router, React, TypeScript, API route handlers, serta database di lingkungan produksi (tidak disertakan di sini).

Peta folder tingkat tinggi pada aplikasi GPX: `app/` untuk halaman dan API, `components/` untuk tampilan, `lib/` untuk fungsi domain, dan modul pendukung internal lain. Paket publik ini hanya mengambil sebagian dari `lib/` dan merekonstruksi `app/` menjadi **campuran lab interaktif dan skeleton**; lihat README untuk daftar yang sudah fungsional.

Rute demonstrasi yang ada: Login, Dashboard, Attendance, Overtime, Training, Consumables, Security Control, Support, dan lainnya. Lihat [daftar rute](DAFTAR_ROUTE_SKELETON.md).

**Perbedaan penting:** `app/**` dalam paket ini tidak merupakan source halaman GPX asli. Sebagian halaman adalah demo interaktif dengan localStorage, dan sisanya masih skeleton. API stub tidak memiliki akses ke sistem produksi dan akan merespons `501`. File `lib/**` merupakan cuplikan logika asli yang dipilih secara terbatas untuk analisis cabang.

**Di luar cakupan:** middleware otorisasi aktual, penyimpanan SQL/Supabase, database, kode login asli, konektor internal, dan seluruh coverage white-box GPX.
