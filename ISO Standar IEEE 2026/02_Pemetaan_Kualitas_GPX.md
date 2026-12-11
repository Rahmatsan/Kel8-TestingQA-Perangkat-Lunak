# Pemetaan kebutuhan kualitas GPX berdasarkan ISO/IEC 25002:2024

**Jenis:** Contoh penerapan metodologi, **bukan hasil tes yang sudah berlangsung**.  
**Dasar konsep:** ISO/IEC 25002:2024 Klausa 7.1–7.4 (model/properti/ukuran/konteks) dan 8.2 (persyaratan–evaluasi–pengukuran).

## Matriks keterlacakan usulan

| ID | Target entity dan stakeholder | Kebutuhan kualitas / konteks | Perspektif/model acuan | Bukti/ukuran yang disarankan | Test case di repo | Status |
|---|---|---|---|---|---|---|
| Q-GPX-01 | Login GPX; pengguna dan admin | Field wajib ditangani dengan wajar, tanpa membuat sesi dari input kosong | Produk TIK / 25010 | Hasil actual validasi UI + screenshot anonim | BB-GPX-004–006, E2E-004 | NOT RUN |
| Q-GPX-02 | Login GPX; pemegang akun uji | Kredensial sah memberi akses sesuai role | Produk TIK / 25010 | Hasil login, role, tujuan navigasi; tanpa merekam password | BB-GPX-002, E2E-002 | NOT RUN |
| Q-GPX-03 | Otorisasi modul; pemilik informasi | Role tanpa izin tidak melihat isi modul internal | Produk TIK / 25010 | Hasil URL/role dan respons akses tertolak | BB-GPX-007–008, E2E-006 | NOT RUN |
| Q-GPX-04 | Sesi login; semua pengguna | Setelah logout, URL lama tidak menampilkan data terlindungi | Produk TIK / 25010 | Hasil navigasi ulang + Back, screenshot setelah sensor | BB-GPX-009–011, E2E-101–104 | NOT RUN |
| Q-GPX-05 | Dashboard dengan filter; pengguna operasional | Data yang ditampilkan sesuai periode yang dipilih | Data / 25012 dan produk / 25010, menurut scope | Perbandingan dataset uji dan hasil filter yang dapat dihitung | E2E-007 | NOT RUN |
| Q-GPX-06 | Tampilan Login; pengguna mobile/desktop | Pengguna dapat memahami dan menggunakan form pada kondisi perangkat yang disetujui | Quality-in-use / 25019 (atau aspek produk jika sesuai) | Tugas pengguna selesai, observasi dengan konteks device tercatat | Skenario tambahan memerlukan ID | NOT RUN |
| Q-GPX-07 | Respons halaman; operator/pengguna | Kecepatan cukup untuk kebutuhan yang disepakati pada lingkungan tertentu | Produk TIK / 25010 atau layanan / TS 25011 | Waktu akses, browser, jaringan, sampel; bandingkan target yang disepakati | Rencana nonfungsional, belum ada TC final | NOT RUN |

**Catatan:** Contoh hubungan ke 25010/25012/25019 hanya pemilihan kategori model yang disebut dalam ISO/IEC 25002:2024; **bukan** klaim pemetaan subkarakteristik resmi dari standar-standar tersebut. Kolom ukuran perlu dijabarkan (definisi, unit, metode, rumus, target) sebelum diukur.

## Rekaman pengujian yang wajib

Untuk setiap pengamatan, isi:
- identitas requirement dan test ID;
- stakeholder, role, fungsi, versi/deployment, browser/OS, tanggal/jam dan kondisi uji;
- indikator/ukuran serta kriteria penerimaan yang disetujui pemilik;
- expected dan actual result yang **diamati**, bukan diasumsikan;
- status `PASS` / `FAIL` / `BLOCKED` / `N/A` / `NOT RUN`;
- bukti yang disamarkan atau referensi privat, plus bug ID ketika relevan.

## Cara menghindari klaim yang keliru

- **Status `PASS` satu test case ≠ aplikasi bersertifikat ISO.**
- Persentase `PASS` tidak otomatis menjadi “skor ISO/IEC 25002”. Skema penilaian harus ditetapkan dan dijustifikasi sendiri.
- Tidak ada nilai ambang SLA/response time baku yang ditetapkan untuk GPX dari materi ini; target ditentukan dari kebutuhan yang valid.
- White Box memerlukan kode asli dan izin audit; tidak bisa dihitung dari flowchart UX.
- Dilarang menampilkan data identitas/operasional atau token aplikasi di repository publik.

## Hubungan dengan dokumen lain

- [Black Box 12 kasus](../Black-box%20Testing/01_Matriks_Black_Box.csv)
- [Test Case E2E 105 kasus](../Hasil-Dokumentasi%20testing/lampiran/03_Test_Cases.csv)
- [Test Plan](../Hasil-Dokumentasi%20testing/01_Test_Plan.md)
- [Panduan pelaksanaan QA](../QA%20Execution/README.md)
- [Test Report](../Hasil-Dokumentasi%20testing/05_Test_Report.md)
