# Menjalankan Playwright Smoke Test GPX (publik)

**Status:** Skrip siap dipakai untuk verifikasi observasi halaman publik. **Belum ada hasil eksekusi yang dicatat ke repository.** Gunakan hanya atas persetujuan ruang lingkup proyek; kedua skenario tidak login, tidak mengubah data, dan tidak membuat beban berulang.

## Prasyarat

- Node.js LTS dan npm; komputer terhubung ke internet.
- Akses ke https://gudangpembangunan.up.railway.app/login dari lingkungan tester.
- Tidak perlu username/password untuk dua test publik ini.

## Jalankan secara lokal

Masuk ke folder `Automation Testing/playwright/` lalu jalankan:

```bash
npm install
npx playwright install chromium
npx playwright test --reporter=list
```

Jika GPX menggunakan URL berbeda di lingkungan sandbox, gunakan variabel `GPX_URL` yang telah disetujui, misalnya `GPX_URL=https://host-yang-disetujui.example npx playwright test --reporter=list` (Linux/macOS) atau `$env:GPX_URL='https://host-yang-disetujui.example'; npx playwright test --reporter=list` (PowerShell).

## Dua skenario yang ada

1. Form Login publik tampil, termasuk kolom teks pengguna dan password.
2. Akses `/dashboard` tanpa sesi tidak langsung menampilkan isi dashboard terlindungi; tes mengharapkan form login terlihat.

Selector hanya dugaan terkontrol dari observasi halaman publik sebelumnya. Jika tampilan GPX berubah, periksa UI aktual dan perbarui selector serta expected result, **jangan** memaksa hasil PASS.

## Dokumentasi hasil

Catat timestamp, tester, versi browser/OS, URL, kode versi aplikasi (jika diketahui), perintah run, jumlah passed/failed, dan potongan log yang sudah disamarkan. Cocokkan kasus pertama ke BB-GPX-001 hanya bila langkah dan expected betul-betul relevan; hasil dua smoke test tidak membuktikan semua 105 E2E atau 12 Black Box lulus. Lampirkan evidence privat jika mengandung identitas atau token.

Folder `test-results/` dan `playwright-report/` tidak boleh otomatis di-commit ke repository publik. Gunakan [panduan pelaksanaan QA](../../QA%20Execution/README.md) untuk matriks final.
