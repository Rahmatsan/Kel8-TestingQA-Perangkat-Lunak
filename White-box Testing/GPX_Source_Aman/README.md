# GPX White-Box Lab | Kelompok 8

**Status:** Lab akademik yang dapat dijalankan secara lokal menggunakan **data sintetis**, tidak terhubung ke sistem/database GPX produksi. Paket ini merupakan campuran **6 cuplikan fungsi asli terpilih** dan implementasi **demonstrasi independen**. Jangan menyamakan perilaku demo dengan seluruh versi produksi.

## Fitur localhost yang punya implementasi

| Menu | Rute contoh | Apa yang bisa dicoba |
|---|---|---|
| Login dummy | `/login` | Simulasi validasi input, pilihan role; sandi latihan `DEMO123` bukan autentikasi aman |
| Dashboard | `/dashboard` | Rekap data dummy dan navigasi |
| Quiz | `/training/quiz` | Jawab soal contoh, nilai lulus dan validasi |
| Assessment | `/training/assessment` | Filter, riwayat, perhitungan PASS/FAIL dummy |
| Quiz Manage | `/training/quiz/manage` | Buat/hapus soal dummy, validasi soal dan passing score |
| Training Dashboard | `/training/dashboard` | Ringkasan nilai dummy |
| Materials | `/training/materials` | Pencarian materi statis sintetis |
| Attendance | `/attendance-input` dan `/attendance-recap` | Clock In/Out, validasi tanggal, rekap |
| Consumables | `/consumables`, `/consumables/stock/all`, `/consumables/daily-report` | Transaksi stok dengan larangan minus, laporan |
| Overtime | `/overtime-check` | Validasi interval dan hitung lembur dari cuplikan fungsi asli |
| Ranking | `/top-ranking` | Rata-rata global, eligible, periode 21–20 |
| Asset | `/support/asset` | Cari pengembalian aset dummy berdasar SKU/kode/serial |
| Manpower | `/manpower-recap-beta` | Kalkulator masa kerja kalender |
| Security Control | `/security-control` | Validasi alur keluar dan masuk dengan **ID dummy**, tanpa kamera |
| Ticket | `/ticket/input` dan `/ticket/recap` | Transisi OPEN → IN_PROGRESS → CLOSED |

**Batasan:** Sejumlah rute lain masih **skeleton/placeholder** dan API di `app/api/` masih stub `501`. Demo bukan salinan menyeluruh dari antarmuka, middleware, aturan bisnis, ataupun backend GPX asli. Simulasi role berjalan di browser, **bukan sistem otorisasi sungguhan**.

## Struktur kode yang diuji

- `lib/manpower-tenure.ts`, `lib/overtime-hours.ts`, `lib/top-ranking/rules.ts`, `lib/inventory-asset-return.ts`, `lib/manpower-finger.ts`, `lib/analytics-format.ts`: **6 cuplikan kode terpilih dari GPX asli** untuk analisis unit.
- `lib/lab/domain.ts`, `lib/lab/security.ts`, `lib/lab/ticket.ts`: logika **buatan untuk demonstrasi**, menggunakan data sintetis.
- `lib/lab/browser-store.ts`: penyimpanan lokal browser untuk mendukung uji UI. Tidak berkomunikasi ke Supabase.
- `tests/*.test.mjs`: **200 test case unit otomatis yang disiapkan**: 15 untuk cuplikan asli dan 55 untuk domain demo. Status aktual PASS/FAIL harus dibaca dari hasil `npm test` atau CI run.

## Cara menjalankan

Gunakan Node.js **22+**; dari direktori `White-box Testing/GPX_Source_Aman`:

```bash
npm install
npm test
npm run test:coverage
npm run typecheck
npm run build
npm run dev
```

Buka `http://localhost:3000`. Data quiz, absensi, stok, security, dan ticket tersimpan di `localStorage` browser. Gunakan tombol reset Dashboard atau hapus data situs untuk mengulang dari nol. **Tidak ada database, file .env, secret, akun, atau data pegawai asli.**

## Dokumen dan bukti

- [Matriks traceability White-Box](docs/MATRIKS_WHITE_BOX_KODE_DAN_TEST.md): fungsi, cabang dan tes yang menutup jalur.
- [Metodologi CFG](docs/WHITE_BOX_METODOLOGI.md).
- [Panduan GitHub Actions dan cara menjalankan](docs/CI_DAN_PENGUJIAN.md).
- [Dokumen asal dan sanitasi](docs/SUMBER_DAN_SANITASI.md).

**Bukan hasil E2E atau sertifikasi ISO:** Kelulusan test di lab tidak mengubah status 105 E2E atau 12 Black Box terhadap GPX produksi yang memerlukan uji berizin dan evidence asli. Kode model internal yang tersisa tetap memerlukan kewenangan untuk dipublikasikan.

## Pembaruan Lab: Inventory dan modul operasional (12 Desember 2026)

Menu yang sebelumnya berupa judul placeholder kini memiliki alur UI dan validasi data sintetis untuk: Annual Leave, pipeline kandidat, Daily Worker, Dashboard Attendance, Rekap Output, Dashboard Outbound, FIFO Dispatch, GOJEK Lookup, Consumables Dashboard/Master, Approval Lembur, Inventory per Bin, Bin Transfer, Cycle Count beserta Dashboard, Inspection, Event Center, dan Security Dashboard. Fitur-fitur ini hanya **simulasi lokal**, bukan salinan lengkap source GPX produksi.

Tambahan domain dan regression tests ada di `lib/lab/` dan `tests/`. Total **200 skenario `test()` dalam source** setelah penambahan ini, termasuk 15 test fungsi asli terpilih dan 185 test demonstrasi. Ini adalah **jumlah tes yang ditulis, bukan jaminan PASS**. Jalankan `npm test` dan lihat GitHub Actions untuk hasil aktual. Rangkaian test baru juga memeriksa batas bin penuh, saldo, bentrok cuti, tanggal tidak nyata, urutan keamanan, dan transisi status.

[Traceability terbaru](docs/MATRIKS_WHITE_BOX_KODE_DAN_TEST.md) • [Panduan evidence](docs/BUKTI_DAN_REPRODUKSI.md) • [Workflow CI](docs/CI_DAN_PENGUJIAN.md).
