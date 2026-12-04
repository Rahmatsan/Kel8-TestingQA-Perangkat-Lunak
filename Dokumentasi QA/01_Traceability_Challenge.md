# Matriks Ketertelusuran Challenge Dosen

| Kebutuhan / fokus | Test ID | Dokumen rujukan | Bukti yang diharapkan | Status saat disusun |
|---|---|---|---|---|
| Login harus menolak password salah | BB-GPX-003 / GPX-E2E-003 | Black-box Testing/01_Matriks_Black_Box.csv | Langkah dan screenshot hasil uji negatif teredaksi | NOT RUN |
| Field login tidak boleh kosong | BB-GPX-004 sampai 006 / GPX-E2E-004 | Black-box Testing/01_Matriks_Black_Box.csv | UI validasi dan hasil aktual | NOT RUN |
| Pembatasan menu berdasarkan role | BB-GPX-007 sampai 008 / GPX-E2E-006 | Black-box Testing/01_Matriks_Black_Box.csv | Hasil akses akun uji yang berbeda | NOT RUN |
| Sesi berakhir saat logout | BB-GPX-009 sampai 011 / GPX-E2E-101 sampai 103 | Black-box Testing/01_Matriks_Black_Box.csv | Screenshot login setelah logout dan uji URL terlindungi | NOT RUN |
| Rencana kegiatan bertanggal | Timeline milestone 1 sampai 8 | Timeline/README.md | Realisasi, tanggal aktual, tautan commit | RENCANA |
| Struktur kode / CFG | WB-DEMO-01 sampai 03 (ilustrasi) | White-box Testing/01_Contoh_CFG_dan_Basis_Path.md | Implementasi GPX asli, test assertion dan coverage | DEMO ONLY; NOT RUN |
| Penutupan pelaksanaan test | Ringkasan 105 test case | Hasil-Dokumentasi testing/05_Test_Report.md | Jumlah PASS, FAIL, BLOCKED, NOT RUN, tautan defect | BELUM ADA HASIL |

## Aturan pencatatan evidence
Gunakan nama aman seperti `BB-GPX-003_login-invalid_YYYYMMDD.png`. Untuk tiap hasil cantumkan: test case ID, tanggal, tester, browser/OS, versi deployment, prasyarat, expected, actual, status, dan referensi gambar. Jangan mengunggah surat izin bertanda tangan atau screenshot berisi rahasia bisnis ke GitHub publik.

## Ringkasan untuk konsultasi
Kebutuhan → metode → test case → eksekusi → bukti → defect/retest (jika ada) → laporan. Tidak setiap tahapan sudah terlaksana; keterangan status di atas adalah bagian dari transparansi QA.
