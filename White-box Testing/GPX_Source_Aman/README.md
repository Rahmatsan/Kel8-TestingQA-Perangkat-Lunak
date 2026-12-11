# Source GPX untuk White-Box Testing (Kelompok 8)

**Paket demonstrasi tanpa data produksi.** Bahan ini disusun dari pemeriksaan struktur proyek GPX dengan pemisahan yang tegas antara kode logika yang nyata dan halaman/API yang hanya ilustratif. Ditambahkan ke repository tugas kelompok untuk analisis source, CFG, basis path, dan unit test.

## Isi paket

- **6 modul fungsi TypeScript terpilih dari implementasi GPX:** `lib/manpower-tenure.ts`, `lib/overtime-hours.ts`, `lib/top-ranking/rules.ts`, `lib/inventory-asset-return.ts`, `lib/manpower-finger.ts`, dan `lib/analytics-format.ts`.
- **43 halaman skeleton Next.js** di `app/` untuk menunjukkan nama/struktur rute; bukan implementasi fungsional produksi.
- **16 API route stub** di `app/api/`, termasuk Login yang sengaja dinonaktifkan. Tidak ada koneksi Supabase/Railway/data sungguhan.
- **15 skenario unit test dummy** di `tests/gpx-logic.test.mjs` dan [panduan White-Box](docs/WHITE_BOX_METODOLOGI.md).

## Menjalankan pengujian

Install Node.js 22 atau lebih baru, masuk folder paket, lalu:

```bash
npm test
```

Untuk melihat UI ilustratif di localhost (memerlukan install dependency):

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Login tidak aktif. **Jangan deploy paket ini sebagai GPX produksi.**

## Batas keamanan dan klaim akademik

Paket ini tidak berisi .env, kunci Supabase, koneksi database, data pegawai, data absensi, identitas asli, maupun transaksi produksi. Kode `lib/` adalah cuplikan logika terpilih; `app/` hanyalah demonstrasi yang ditulis ulang. Informasi URL dan commit repository privat sengaja tidak disertakan pada paket publik.

Hasil 15 unit test hanya berlaku pada fungsi terpilih dan **tidak berarti 105 skenario E2E, otorisasi Login, ataupun seluruh GPX sudah PASS**. Untuk analisis mutu sistem menyeluruh, gunakan repository produksi di lingkungan yang diizinkan.

Lihat [struktur modul](docs/STRUKTUR_GPX_ASLI.md), [asal dan sanitasi](docs/SUMBER_DAN_SANITASI.md), serta [metodologi](docs/WHITE_BOX_METODOLOGI.md).
