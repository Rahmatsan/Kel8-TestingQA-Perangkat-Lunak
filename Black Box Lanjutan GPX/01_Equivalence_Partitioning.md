# 01. Equivalence Partitioning (EP)

## Dasar metode
Equivalence Partitioning membagi data atau kondisi pengujian ke dalam kelas yang diharapkan memiliki respons serupa. Fokus pengujian GPX awal adalah form autentikasi dan otorisasi, tanpa asumsi tentang panjang maksimum input atau detail API.

## Matriks partisi autentikasi
| Kelas | Partisi | Data / kondisi aman | Expected (perlu verifikasi) | Referensi kasus |
|---|---|---|---|---|
| EP-01 | Valid | Username dan password akun uji sah | Login berhasil, menu sesuai role | BB-GPX-002 / GPX-E2E-002 |
| EP-02 | Invalid | Username akun uji sah, satu password tidak cocok | Login ditolak tanpa data internal | BB-GPX-003 / GPX-E2E-003 |
| EP-03 | Invalid | Username dan password kosong | Form menolak input tidak lengkap | BB-GPX-004 / GPX-E2E-004 |
| EP-04 | Invalid | Username kosong dan password dummy terisi | Form menolak input tidak lengkap | BB-GPX-005 / GPX-E2E-004 |
| EP-05 | Invalid | Username dummy terisi dan password kosong | Form menolak input tidak lengkap | BB-GPX-006 / GPX-E2E-004 |
| EP-06 | Valid secara sesi | Sesi akun uji aktif dan akses ke halaman yang diizinkan | Halaman sesuai role dapat dibuka | BB-GPX-007 / GPX-E2E-006 |
| EP-07 | Invalid secara akses | Sesi role terbatas membuka halaman yang tidak diizinkan | Akses data ditolak | BB-GPX-008 / GPX-E2E-006 |
| EP-08 | Invalid secara sesi | Sesi telah logout, lalu buka dashboard | Harus login kembali | BB-GPX-010 / GPX-E2E-103 |

**Perhatian:** "Valid" dan "Invalid" di atas adalah pembagian test design, bukan hasil yang sudah diamati. Tidak ada klaim bahwa pesan validasi GPX menggunakan teks tertentu.

## Prinsip pemilihan data
- Gunakan **akun uji yang berizin**, bukan akun karyawan pribadi atau kredensial yang dipublikasikan.
- Gunakan **satu percobaan** password salah untuk tes negatif; hindari otomatisasi percobaan kredensial berulang.
- Role dengan akses terbatas dipastikan lebih dulu oleh pemilik aplikasi.
- Catat perubahan perilaku jika pengujian dijalankan pada deployment berbeda.

## Kriteria kelulusan metode
EP dianggap diuji bila setiap kelas terpilih sudah memiliki *precondition*, *steps*, *expected*, *actual*, dan *evidence* yang relevan, bukan hanya daftar kelas. Saat dokumen dibuat: **8 partisi dirancang, 0 dieksekusi**.
