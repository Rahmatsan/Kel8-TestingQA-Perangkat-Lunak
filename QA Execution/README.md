# Pelaksanaan QA GPX | Kelompok 8

**Diperbarui:** 12 Desember 2026. **Objek:** GPX, https://gudangpembangunan.up.railway.app/login. **Batas uji:** Login → modul yang berizin → Logout.

Dokumen ini adalah **panduan pelaksanaan**, bukan hasil eksekusi. Test case induk tetap [105 E2E](../Hasil-Dokumentasi%20testing/lampiran/03_Test_Cases.csv) dan [12 fokus Black Box](../Black-box%20Testing/01_Matriks_Black_Box.csv). Semua skenario pada kedua matriks berstatus `NOT RUN` ketika paket ini disusun. Bukti screenshot halaman Login publik bukan bukti login berhasil.

## Prasyarat

1. Catat izin pemilik, scope, akun **uji khusus**, role yang disetujui, URL dan waktu eksekusi. Tidak perlu menaruh sandi, token, nama karyawan asli, atau data operasional pada repository publik.
2. Catat perangkat/OS, browser/versi, role, environment (sandbox/produksi dengan izin), serta versi build/commit bila diketahui.
3. Gunakan browser baru tanpa sesi untuk kasus anonim; gunakan akun dummy untuk kasus autentikasi. Tidak menguji penghapusan/transaksi produksi dan tidak melakukan brute-force atau load testing.
4. Verifikasi expected result dan daftar menu sesuai role terhadap perilaku dan ketentuan GPX yang benar-benar berlaku. Bila role/akses belum tersedia, gunakan status `BLOCKED` dan tulis alasan.

## Urutan 12 kasus prioritas

| Tahap | Test ID | Perlakuan | Syarat |
|---|---|---|---|
| Tanpa login | BB-GPX-001 | Buka dashboard tanpa sesi | Browser baru |
| Validasi input | BB-GPX-004, 005, 006 | Kedua field kosong, username kosong, password kosong | Form login publik |
| Autentikasi | BB-GPX-002, 003 | Login sah dan login satu kali dengan sandi salah | Akun uji berizin |
| Role | BB-GPX-007, 008 | Akses menu yang diizinkan dan URL menu di luar izin | Dua role uji yang relevan |
| Akhiri sesi | BB-GPX-009 | Logout melalui UI | Sesi aktif |
| Periksa sesi | BB-GPX-010, 011 | Buka dashboard dan tombol Back sesudah logout | BB-GPX-009 selesai |
| Login ulang | BB-GPX-012 | Login kembali memakai akun uji sah | Sesi sebelumnya berakhir |

Sumber langkah dan expected result rinci: [matriks Black Box resmi kelompok](../Black-box%20Testing/01_Matriks_Black_Box.csv). Jangan menyusun expected result tambahan tanpa validasi spesifikasi.

## Cara mengisi hasil

- Gunakan [01_Log_Eksekusi_Black_Box.csv](01_Log_Eksekusi_Black_Box.csv) untuk satu observasi per ID. Isi tanggal, tester, role, browser, actual result, dan evidence yang dapat diverifikasi.
- Setelah diverifikasi oleh tim, sinkronkan **Actual Result, Status, Tanggal Uji, Tester, Environment, Evidence/Bug ID** ke [matriks resmi 12 kasus](../Black-box%20Testing/01_Matriks_Black_Box.csv). Untuk 105 E2E, gunakan [CSV induk](../Hasil-Dokumentasi%20testing/lampiran/03_Test_Cases.csv); jangan menggandakan klaim hasil.
- `PASS`: observed outcome sesuai expected result; `FAIL`: ketidaksesuaian nyata, sertakan langkah reproduksi dan bug ID; `BLOCKED`: prasyarat gagal, tulis alasannya; `N/A`: tidak relevan setelah dikonfirmasi; `NOT RUN`: belum diuji.
- Simpan evidence dengan nama `BB-GPX-001_YYYYMMDD_role_ringkas.png`. Sebelum publikasi, samarkan identitas, NIK, token, email pribadi, dan data operasional. Bila bukti sensitif, simpan di lokasi privat dan tulis referensi aman saja.
- Untuk hasil FAIL, isi [Bug Report](../Hasil-Dokumentasi%20testing/04_Bug_Report.md), lalu lakukan retest pada lingkungan yang sama dan tulis hasil regression.

## Penyusunan laporan

Gunakan [Test Report](../Hasil-Dokumentasi%20testing/05_Test_Report.md) setelah status sudah dibuktikan. Hitung `PASS rate = PASS / (PASS + FAIL)` hanya jika jumlah test yang dijalankan lebih dari 0; laporkan juga jumlah `BLOCKED`, `N/A`, dan `NOT RUN`. Coverage eksekusi dapat ditulis `(PASS + FAIL) / total kasus yang berlaku` disertai definisi denominator.

Dua laporan Word bertanggal 12 Desember 2026 telah ada di repo dan perlu dicocokkan dengan matriks sebelum dianggap final. Lihat [audit dokumentasi](02_Audit_Dokumen_dan_Tindak_Lanjut.md).
