# Ringkasan ISO/IEC 25002:2024: kerangka model kualitas

**Dokumen sumber:** ISO/IEC 25002:2024(en), edisi pertama, Maret 2024.  
**Status:** Catatan pembelajaran Kelompok 8 dengan redaksi sendiri, **bukan pengganti teks standar**.

## 1. Tujuan dokumen (Klausa 1, hlm. 1)

ISO/IEC 25002 memberi kerangka untuk memahami susunan model kualitas: apa yang disebut karakteristik/subkarakteristik, hubungan model dengan atribut terukur, dan pemanfaatannya dalam persyaratan maupun evaluasi. Standar ini **tidak secara otomatis memberi status PASS pada sistem** dan bukan satu-satunya model mutu.

## 2. Komponen yang perlu dibedakan (Klausa 3, 5–7, hlm. 1–12)

| Konsep | Pengertian operasional untuk GPX |
|---|---|
| Target entity | Unit yang dinilai: aplikasi, modul, data, layanan, atau pengalaman pengguna yang batasnya ditentukan |
| Stakeholder needs | Kepentingan/tujuan pengguna, pemilik sistem, QA, pengelola, dan pihak terkait |
| Quality model | Pengelompokan aspek kualitas yang dipilih untuk target tersebut |
| Characteristic/sub-characteristic | Dimensi dan rincian aspek kualitas yang akan diperiksa; nama/definisi detail mengikuti model yang dirujuk |
| Quality requirement | Keadaan/kemampuan berkualitas yang disyaratkan, beserta konteks dan batasan |
| Quality property | Sifat target yang relevan dan bisa dinilai |
| Quality measure | Ukuran/metode yang mengubah pengamatan menjadi bukti terukur |
| Evaluation | Membandingkan bukti dengan kebutuhan/kriteria yang telah disetujui |

**Alur penalaran yang dipakai kelompok (parafrasa konseptual):** kebutuhan stakeholder → kebutuhan kualitas dan konteks → model yang cocok → properti dan ukuran → pengujian/evaluasi → tindak lanjut.

Pada model yang diadaptasi untuk GPX, dokumentasikan setiap penafsiran subkarakteristik. Jangan mengubah makna dasar karakteristik yang berasal dari model rujukan hanya demi mempermudah laporan (Klausa 5 dan 7.1).

## 3. Empat perspektif mutu (Klausa 7.2, hlm. 10–11)

| Perspektif | Referensi model yang disebut ISO/IEC 25002:2024 | Contoh target penilaian pada GPX |
|---|---|---|
| Produk TIK/sistem | ISO/IEC 25010 | Perlindungan halaman, alur autentikasi, respons aplikasi |
| Data | ISO/IEC 25012 | Konsistensi hasil filter tanggal, kelengkapan data uji |
| Layanan TI | ISO/IEC TS 25011 | Kontinuitas dan respons layanan, jika memang masuk scope |
| Kualitas dalam penggunaan | ISO/IEC 25019 | Keberhasilan tugas pengguna berdasarkan role dan kondisi pakai |

**Penting:** ISO/IEC 25002:2024 **memetakan** model-model tersebut, bukan menggantikan isi lengkap masing-masing standar. Tanpa memiliki dan memeriksa standar model terkait, jangan mengeklaim daftar karakteristik/subkarakteristik resmi atau skor kepatuhan.

## 4. Kualitas bergantung konteks (Klausa 7.3–7.5, hlm. 11–13)

Prioritas dan kondisi harus ditentukan bersama stakeholder, misalnya role admin versus user, browser perangkat, kecepatan jaringan, dan sifat sensitif data. Kebutuhan keamanan atau keandalan dapat lebih kritis dibanding kerapian tampilan, sedangkan kecepatan respons juga harus dipertimbangkan pada layar operasional.

**Contoh usulan tim, bukan angka standar ISO:** “Pengguna tanpa sesi aktif tidak dapat membaca isi modul internal melalui URL langsung.” Contoh ini masih perlu disepakati dengan pemilik aplikasi lalu diuji menggunakan langkah dan bukti aktual.

## 5. Lima proses penerapan model kualitas (Klausa 8.2.1–8.2.6, hlm. 14–16)

1. **Definisi kebutuhan kualitas:** dokumentasikan kebutuhan, batasan dan kondisi yang ditetapkan stakeholder.
2. **Quality engineering:** terjemahkan kebutuhan ke rancangan, implementasi, dan atribut sistem yang dapat diperiksa.
3. **Evaluasi kualitas:** gunakan kombinasi teknik pengujian yang sesuai dengan scope dan risiko.
4. **Pengukuran kualitas:** tentukan ukuran, metode, sumber data dan ambang persetujuan sebelum menilai.
5. **Manajemen kualitas:** pakai hasil pemeriksaan untuk prioritas perbaikan, review risiko, dan keputusan berikutnya.

Dalam tugas ini, Black Box dan E2E adalah **cara memperoleh sebagian bukti evaluasi**, bukan representasi lengkap dari keseluruhan ISO/IEC 25002.

## 6. Penerapan ke dokumen Kelompok 8

- [Matriks jejak GPX](02_Pemetaan_Kualitas_GPX.md) menyediakan contoh pemetaan kebutuhan → kasus uji → evidence.
- [Checklist penerapan](03_Checklist_Penerapan_25002.md) memandu pencatatan kesenjangan.
- [Panduan eksekusi QA](../QA%20Execution/README.md) membedakan desain test dan hasil aktual.
- [CSV 105 E2E](../Hasil-Dokumentasi%20testing/lampiran/03_Test_Cases.csv) dan [12 Black Box](../Black-box%20Testing/01_Matriks_Black_Box.csv) adalah instrumen uji yang wajib diisi berdasarkan observasi, **bukan tabel penilaian ISO yang sudah final**.

**Batas klaim:** Dokumen ini menyarikan konsep dari edisi 2024 yang diberikan. Tidak ada nilai kualitas final atau bukti sertifikasi ISO yang dihasilkan dari ringkasan ini.

**Rujukan:** ISO/IEC 25002:2024, *Quality model overview and usage*, khususnya Klausa 1, 5, 6, 7.1–7.5, 8.1–8.2.
