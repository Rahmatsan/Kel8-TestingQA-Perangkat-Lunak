# White-box Testing GPX: Metodologi dan Status

**Kelompok 8 · Teknik Informatika Universitas Pamulang**  
**Pembaruan:** 12 Desember 2026

White-Box Testing menganalisis alur kontrol dari source code, bukan dari screenshot halaman. Angka Cyclomatic Complexity, branch coverage dan basis path hanya dapat diklaim jika fungsi, versi, node/edge, serta cara ukur dapat ditelusuri.

## Dua sumber kajian yang harus dibedakan

1. **6 cuplikan kode GPX asli terpilih** pada [lab White-Box](GPX_Source_Aman/README.md): masa kerja, lembur, ranking, pencarian aset, Finger ID dan metrik analitik. Analisis atas kode ini hanya mewakili fungsi yang disalin, bukan sistem penuh.
2. **Logika demonstrasi yang ditulis ulang**, seperti [quiz/attendance/stock](GPX_Source_Aman/lib/lab/domain.ts), [Security Control](GPX_Source_Aman/lib/lab/security.ts) dan [Ticket](GPX_Source_Aman/lib/lab/ticket.ts). Hasil pengujiannya hanya berlaku untuk **demo lokal**, bukan bukti implementasi produksi.

## Perangkat pengujian

- [Matriks fungsi → jalur uji → test ID](GPX_Source_Aman/docs/MATRIKS_WHITE_BOX_KODE_DAN_TEST.md).
- [Diagram CFG dan metodologi](GPX_Source_Aman/docs/WHITE_BOX_METODOLOGI.md).
- [70 unit test otomatis yang disiapkan](GPX_Source_Aman/tests/) dalam beberapa file, dengan data dummy.
- [GitHub Actions QA White-Box Lab](../.github/workflows/whitebox-lab.yml) untuk eksekusi tes, TypeScript check, dan build.

**Status:** Source dan rancangan tes tersedia. **Hasil PASS/FAIL, coverage, serta hasil build harus diverifikasi dari eksekusi nyata**, bukan diasumsikan. Pengujian unit lokal tidak mengonfirmasi kualitas seluruh GPX produksi.

## Tahap berikutnya untuk laporan akhir

Jalankan `npm test` dan `npm run test:coverage`, simpan hasil run (SHA, waktu, lingkungan, PASS/FAIL, kode yang diukur), jelaskan perhitungan kompleksitas fungsi terpilih, kemudian kaitkan evidence dengan [Test Report](../Hasil-Dokumentasi%20testing/05_Test_Report.md). Revisi test case jika implementasi fungsi berubah.

[Flowchart konseptual sebelumnya](01_Contoh_CFG_dan_Basis_Path.md) tetap merupakan ilustrasi, **bukan pengganti CFG yang berasal dari kode asli**.
