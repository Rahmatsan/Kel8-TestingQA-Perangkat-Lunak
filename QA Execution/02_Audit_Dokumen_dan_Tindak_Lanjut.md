# Audit status dan tindak lanjut dokumen QA GPX

**Tanggal audit dokumentasi:** 12 Desember 2026. Audit ini menilai **isi repo yang dapat dibaca dan status CSV**, bukan hasil pengujian GPX yang tidak memiliki evidence.

## Temuan terverifikasi

| Komponen | Bukti pada repository | Temuan | Tindak lanjut |
|---|---|---|---|
| E2E | [105 kasus di CSV induk](../Hasil-Dokumentasi%20testing/lampiran/03_Test_Cases.csv) | 105 status `NOT RUN` | Eksekusi yang diizinkan; catat actual dan evidence |
| Black Box | [12 kasus di CSV](../Black-box%20Testing/01_Matriks_Black_Box.csv) | 12 status `NOT RUN` | Prioritaskan autentikasi/role/logout |
| Evidence | [Folder evidence](../Test%20Evidence/README.md) | Screenshot publik Login desktop & mobile; belum bukti tes terautentikasi | Kumpulkan bukti riil yang disamarkan |
| White Box | [README White Box](../White-box%20Testing/README.md) | CFG ilustratif, tidak ada branch coverage terukur | Gunakan source yang disetujui, identifikasi fungsi dan tes nyata |
| Unit Test | [Unit Testing](../Unit_Testing_GPX_Kelompok_8/Unit%20Testing/README.md) | 12 skenario desain, belum hasil run | Siapkan fungsi aktual dan environment uji |
| UAT | [Checklist UAT](../Hasil-Dokumentasi%20testing/lampiran/06_UAT_Checklist.md) | Semua `NOT RUN` | Uji bersama perwakilan role dengan izin |
| Bug Report | [Laporan bug](../Hasil-Dokumentasi%20testing/04_Bug_Report.md) | Belum ada defect terkonfirmasi dari tes | Catat hanya hasil yang direproduksi |
| Timeline | [Rencana kerja](../Timeline/README.md) | Jadwal 5–19 Desember masih usulan | Catat tanggal aktual, PIC dan hasil |

## Dokumen baru yang perlu rekonsiliasi

- [Laporan_Hasil_Pengujian_GPX_12-12-2026.docx](../Black-box%20Testing/Laporan_Hasil_Pengujian_GPX_12-12-2026.docx)
- [Laporan_GPX_Hasil_Uji_V2_V3_12-12-2026.docx](../Black-box%20Testing/Laporan_GPX_Hasil_Uji_V2_V3_12-12-2026.docx)

Kedua file Word memang tersedia di repository, tetapi **isinya tidak terverifikasi dalam audit ini**. Jangan memindahkan hasil dari nama file/tanggal ke matriks tanpa membaca lengkap dan memastikan: (1) ID kasus, (2) langkah dan expected, (3) actual result, (4) status, (5) tanggal & tester, (6) evidence, (7) role/environment/versi. Bila ada dua versi yang berbeda, simpan riwayat perbedaan dan pilih versi yang sudah divalidasi tim.

## Fokus berikutnya

1. Jalankan dan dokumentasikan 12 Black Box sesuai izin, gunakan [panduan](README.md).
2. Review dua Word terbaru bersama kelompok; rekonsiliasi dengan CSV resmi dan jangan menggandakan hasil.
3. Buat register bukti dan defect yang benar-benar terjadi, lalu update Test Report.
4. Kerjakan White Box dan Unit Test hanya atas fungsi kode sumber yang dapat diinspeksi.
5. Isi timeline realisasi dan hasil UAT setelah kegiatan nyata, bukan estimasi.

**Integritas QA:** 0 FAIL dalam CSV saat semua NOT RUN tidak membuktikan GPX bebas cacat. Kode, data riil, dan akun tidak boleh dipublikasikan untuk sekadar melengkapi tugas.
