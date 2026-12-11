# 05. Laporan Hasil Pengujian E2E GPX

**Versi:** Draft 1.1 | **Tanggal:** 26 November 2026  
**Status:** Belum ada pelaksanaan E2E menggunakan akun pengujian resmi. Dokumen ini belum merupakan laporan kelulusan produk.

## Tujuan
Menilai alur autentikasi, akses modul berdasarkan role, hasil filter/form pada data dummy, integrasi, dan penghentian sesi ketika logout.

## Observasi awal terverifikasi
- Halaman `/login` dapat diakses; tersedia kolom username dan password.
- Ketika `/dashboard` diakses tanpa sesi, halaman internal tidak tersedia karena meminta login.
- Belum tersedia bukti eksekusi test case pada modul internal, tes transaksi, analisis kode, atau logout.

## Rekap hasil (berdasarkan pekerjaan yang dilakukan)
| Indikator | Jumlah |
|---|---:|
| Test case dirancang | 105 |
| PASS | 0 |
| FAIL | 0 |
| BLOCKED | 0 |
| NOT RUN | 105 |
| Defect terkonfirmasi | 0 |
| Coverage eksekusi | 0% |

Angka nol defect berarti **belum ada defect yang dibuktikan melalui test execution**, bukan berarti aplikasi bebas bug. Observasi akses tanpa login tidak disamakan dengan test case PASS.

## Hal yang masih harus dipenuhi
Izin tertulis; akun dan role uji; verifikasi menu dan rute aktual; pengujian 105 kasus yang relevan; screenshot yang telah dianonimkan; bug/retest; UAT dan persetujuan akhir.

## Kesimpulan sementara
Dokumentasi perencanaan tersedia dan dapat dipakai sebagai instrumen pengujian. **Kualitas keseluruhan GPX belum dapat dinyatakan lulus atau gagal** sebelum langkah pengujian dilakukan dan hasil aktual dicatat.

## Format pembaruan final
Tambahkan tabel per role, browser/OS, tanggal eksekusi, persentase PASS dari kasus yang dijalankan, defect per severity, risiko tersisa, keputusan rekomendasi, dan lampiran evidence.
## Rekonsiliasi progres per 12 Desember 2026

Angka rekap di atas adalah **status yang tercatat dalam CSV induk** pada saat audit, bukan pernyataan bahwa anggota kelompok tidak pernah menguji GPX di luar repository. Matriks 12 kasus Black Box juga masih `NOT RUN`. Dua dokumen tambahan berikut sudah ada di repository:

- [Laporan_Hasil_Pengujian_GPX_12-12-2026.docx](../Black-box%20Testing/Laporan_Hasil_Pengujian_GPX_12-12-2026.docx)
- [Laporan_GPX_Hasil_Uji_V2_V3_12-12-2026.docx](../Black-box%20Testing/Laporan_GPX_Hasil_Uji_V2_V3_12-12-2026.docx)

**Isi/hasil kedua dokumen Word tersebut belum diverifikasi pada audit ini.** Sebelum mengubah angka PASS/FAIL, cocokkan test ID, tanggal, tester, actual result, versi sistem, serta evidence dengan [matriks 105 E2E](lampiran/03_Test_Cases.csv) dan [matriks 12 Black Box](../Black-box%20Testing/01_Matriks_Black_Box.csv). Hasil yang tidak bisa diverifikasi tetap `NOT RUN` atau `BLOCKED` dengan alasan; jangan memberi `PASS` rekaan.

[Panduan eksekusi dan log QA](../QA%20Execution/README.md) tersedia untuk melengkapi pencatatan dan bukti secara konsisten.
