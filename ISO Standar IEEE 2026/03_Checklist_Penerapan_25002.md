# Checklist penerapan ISO/IEC 25002:2024 di proyek QA GPX

**Status awal:** perencanaan. Checklist bukan sertifikasi atau penilaian kepatuhan ISO.  
**Referensi:** ISO/IEC 25002:2024, terutama Klausa 5, 7.1–7.5, 8.1–8.2.

| Pemeriksaan | Bukti yang semestinya ada | Status pencatatan |
|---|---|---|
| Target entity dan batas sistem | Scope GPX Login–Logout, fungsi/komponen yang dinilai | Desain tersedia; review owner belum terverifikasi |
| Stakeholder dan konteks penggunaan | Daftar role/tujuan/kondisi browser-jaringan yang disetujui | Perlu validasi |
| Model kualitas yang cocok | Alasan pemilihan produk, data, layanan, dan/atau quality-in-use | Usulan pada matriks |
| Interpretasi karakteristik | Rujukan model asli dan penjelasan lokal tanpa mengubah konsepnya | Belum diverifikasi pada standar model rinci |
| Quality requirement | Kebutuhan yang dapat diuji dan batasan yang disetujui | Sebagian dirancang; perlu konfirmasi |
| Ukuran serta metode | Definisi besaran, cara memperoleh, unit, kondisi dan target | Belum lengkap |
| Traceability | Requirement → test case → actual result → evidence | Matriks usulan tersedia; actual belum terisi |
| Evaluasi | Catatan eksekusi, tanggal, tester, environment, PASS/FAIL | Tidak ada hasil terverifikasi pada CSV saat audit |
| Manajemen defect | Temuan nyata, severity, retest dan keputusan risiko | Template tersedia |
| Review stakeholder | UAT dan keputusan penerimaan yang ditandatangani secara privat | Belum terverifikasi |

## Urutan penyelesaian yang disarankan

1. Validasi target dan kebutuhan kualitas dengan pemilik GPX.
2. Konfirmasi scope serta akun uji/sandbox yang boleh digunakan.
3. Sahkan expected result dan metode ukur sebelum eksekusi.
4. Jalankan 12 Black Box prioritas; kumpulkan bukti aman; sinkronkan matriks.
5. Perluas ke E2E/quality-in-use/data quality jika akses, risiko dan kebutuhan memungkinkan.
6. Rekonsiliasi hasil terhadap dua laporan Word bertanggal 12 Desember 2026, tanpa membuat angka PASS/FAIL rekaan.
7. Revisi laporan, retest, dan UAT berdasarkan bukti.

## Menjaga keabsahan sumber

PDF standar yang digunakan berlisensi dan **tidak boleh direplikasi ke GitHub publik** tanpa hak yang diperlukan. Simpan hanya catatan asli, tabel buatan sendiri, nomor klausa, dan referensi bibliografi. Jangan menempel tangkapan layar, gambar diagram, atau halaman penuh PDF ke repository.
