# Bukti Eksekusi dan Reproduksi Pengujian White-Box

**Kelompok 8 • GPX White-Box Lab • Revisi 12 Desember 2026**

Dokumen ini adalah **format pencatatan**, bukan pernyataan bahwa test tertentu sudah PASS. Target uji adalah paket dummy di folder `GPX_Source_Aman` pada commit yang dicatat oleh penguji. Hasil pada paket ini tidak boleh disamakan dengan hasil pengujian GPX produksi.

## Persiapan lingkungan

Gunakan Node.js 22 atau lebih baru, kemudian jalankan dari direktori `White-box Testing/GPX_Source_Aman`:

```bash
npm install
npm test
npm run test:coverage
npm run typecheck
npm run build
npm run dev
```

Browser lokal dibuka di `http://localhost:3000`. Untuk role demo, masukkan ID dummy awalan `SIM-` dan password publik `DEMO123`. **Login ini hanya simulasi sisi browser**; jangan pernah menggunakan password pekerjaan atau akun perusahaan. Jangan menganggap alur dummy tersebut sebagai implementasi login produksi.

## Format rekaman satu test

| Field | Isi yang harus dicatat |
|---|---|
| Test ID dan modul | Contoh `INV-B03`, Inventory Bin |
| Kode sumber dan commit | Path TypeScript serta SHA commit pengujian |
| Tujuan dan jalur | Cabang yang hendak diuji; kondisi sebelumnya harus dibuat valid |
| Input | Data `SIM-` yang digunakan |
| Expected result | Nilai/exception sesuai definisi fungsi |
| Actual result | Hasil keluaran atau pesan error *yang benar-benar diamati* |
| Status | PASS, FAIL, BLOCKED, atau NOT RUN |
| Tester dan waktu | Nama anggota yang menguji, waktu WIB dan lingkungan |
| Evidence | Link run GitHub Actions atau berkas screenshot yang disamarkan |
| Bug dan retest | ID bug dan tindakan perbaikan jika FAIL |

## Contoh entri rancangan, bukan hasil tes

- **Test ID:** `INV-B03`.
- **Target:** `lib/lab/inventory.ts#transferBin`.
- **Kondisi:** sumber qty 40, tujuan qty 15/50, SKU sama.
- **Input:** transfer qty 36.
- **Expected:** `throw Error` karena kapasitas tujuan terlampaui. Jangan memakai sumber qty 25 karena akan menguji cabang stok kurang terlebih dahulu.
- **Actual:** belum diisi sampai dijalankan.
- **Status awal:** NOT RUN.

## Checklist reviewer

1. Samakan SHA code, test, dan hasil CI. Jika code berubah setelah run, diperlukan rerun atau penjelasan yang jelas.
2. Baca jumlah *passed/failed* dan nama test yang gagal dari log; jangan sekadar mengandalkan ikon hijau pada halaman repo.
3. Catat **cakupan file** ketika mengutip coverage: persentase untuk modul dummy tidak mengukur code GPX produksi, dan 200 test tidak sama dengan 200 branch.
4. Gunakan bukti akses browser tanpa data pegawai, alamat, foto, NIK, token, cookies, atau password riil.
5. Laporkan perbedaan hasil test aktual terhadap expected, buat defect dan retest jika perlu.

## Sumber di repo

- [Source dan 200 test case](../README.md)
- [Matriks White-Box](MATRIKS_WHITE_BOX_KODE_DAN_TEST.md)
- [Metodologi CFG](WHITE_BOX_METODOLOGI.md)
- [GitHub Actions](https://github.com/Rahmatsan/Kel8-TestingQA-Perangkat-Lunak/actions)

**Aturan integritas:** Jangan mengubah hasil `NOT RUN` menjadi `PASS` hanya untuk memperindah laporan akhir. Jika ingin bukti GPX produksi, diperlukan akun uji berizin, definisi expected result, dan evidence dari lingkungan target.
