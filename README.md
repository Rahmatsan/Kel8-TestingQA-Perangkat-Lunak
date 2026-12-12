# Software Testing & Quality: GPX

**Dokumentasi:** Pengujian E2E GPX · Kelompok 8 · Revisi 26 November 2026

**Kelompok 8 · Teknik Informatika · Semester 7 · Universitas Pamulang**

Repository ini menyimpan perencanaan dan dokumentasi pengujian aplikasi web **GPX (Gudang Pembangunan Excellence)**, mengikuti materi mata kuliah Testing dan QA Perangkat Lunak (Pertemuan 1–16). Struktur dokumentasi dibagi berdasarkan tahapan perencanaan, desain, pelaksanaan, pelaporan defect, dan evaluasi hasil pengujian GPX.

**Objek:** https://gudangpembangunan.up.railway.app/dashboard  
**Batas E2E:** mulai pada Login Page, selesai pada Logout / End Session.

## Progres challenge konsultasi dosen (5 Desember 2026)

Empat fokus tambahan yang diminta: **Black Box, Dokumentasi, Timeline, White Box**. Dokumen desain sudah disiapkan; **belum ada klaim eksekusi pengujian internal**.

## Nama Anggota kelompok 8
| No | Nama | NIM |
|----|------|-----|
| 1  |Nabil Gilang Ramadhan  |231011401437|
| 2  |Rahmat Santoso  | 231011403618 |
| 3  |Riyad Firdaus |231011400081 |
| 4  | Rizky Ramadhan  |  231011402181   |

| Challenge | Dokumen progres baru | Status |
|---|---|---|
| Black Box | [Matriks 12 skenario fokus login/role/logout](Black-box%20Testing/README.md) | Design ready, NOT RUN |
| Dokumentasi | [Matriks ketertelusuran empat challenge](Dokumentasi%20QA/README.md) | Kerangka dan tautan tersedia |
| Timeline | [Timeline usulan 5–19 Desember 2026](Timeline/README.md) | Usulan, menunggu validasi tanggal/PIC |
| White Box | [Contoh CFG dan basis path hipotetis](White-box%20Testing/01_Contoh_CFG_dan_Basis_Path.md) | Ilustrasi metode, bukan source GPX |

## Status pengerjaan

| Bagian | Status |
|---|---|
| Inventaris awal dan Test Plan | Disiapkan |
| Test Scenario, Case dan Decision Table | Disiapkan |
| Rancangan use case, alur dan white-box | Tersedia source terpilih dan lab dummy; cek hasil CI untuk eksekusi |
| Automation | Contoh smoke test tersedia, belum dieksekusi |
| Bukti screenshot Login publik | 2 tangkapan layar tersedia (desktop dan mobile) |
| Pengujian E2E internal | NOT RUN (perlu akun/izin) |
| PASS/FAIL | Belum tersedia |

Terdapat **105 test case kandidat**. Jumlah tersebut bukan persyaratan minimum dari dosen, dan beberapa modul/aturan perlu divalidasi lebih dahulu setelah login.


## Paket eksekusi QA: pembaruan 12 Desember 2026

- [Panduan eksekusi dan pengumpulan evidence](QA%20Execution/README.md): urutan pengujian 12 kasus Black Box, kriteria PASS/FAIL/BLOCKED, dan batas keamanan.
- [Log eksekusi 12 kasus](QA%20Execution/01_Log_Eksekusi_Black_Box.csv): lembar kerja yang masih `NOT RUN`; isi hanya setelah uji nyata.
- [Audit dokumen & tindak lanjut](QA%20Execution/02_Audit_Dokumen_dan_Tindak_Lanjut.md): pengecekan konsistensi README, CSV, dua laporan Word terbaru, dan evidence.

**Sumber status saat ini:** CSV [105 kandidat E2E](Hasil-Dokumentasi%20testing/lampiran/03_Test_Cases.csv) dan [12 kasus Black Box](Black-box%20Testing/01_Matriks_Black_Box.csv) masih `NOT RUN`. Dua laporan Word bertanggal 12 Desember telah ada di folder Black-box Testing, tetapi belum direkonsiliasi isinya dengan hasil CSV; jangan menyatakan tes lulus hanya berdasarkan nama file.

## White-Box Lab: pengujian fungsi dan simulasi

Paket [GPX Source Aman](White-box%20Testing/GPX_Source_Aman/README.md) sekarang punya latihan interaktif untuk Quiz, Assessment, absensi, stok, lembur, ranking, aset, masa kerja, Security Control, dan Ticket. Enam modul fungsi asli terpilih dipisahkan dari logika demonstrasi yang ditulis ulang. Tersedia **70 test case unit otomatis yang dirancang**, [matriks jalur kode](White-box%20Testing/GPX_Source_Aman/docs/MATRIKS_WHITE_BOX_KODE_DAN_TEST.md), serta [workflow CI](.github/workflows/whitebox-lab.yml).

**Batas:** Hasil unit test di lab tidak menggantikan pengujian E2E GPX produksi. Status Black Box dan E2E dalam matriks tetap bergantung pada hasil dan evidence aktual.

## White-Box Lab: pembaruan hasil pengembangan 12 Desember 2026

Paket [GPX White-Box Lab](White-box%20Testing/GPX_Source_Aman/README.md) kini mencakup menu dummy interaktif untuk Training, Attendance, Consumables, Overtime, Inventory, Cycle Count, Support/Inspection, Kandidat, Cuti, Security Control, Ticket, serta Output/Dispatch. Tersedia **200 test case otomatis dalam source**, termasuk pengujian batas dan regresi. Angka tersebut merupakan jumlah tes **yang ditulis**, bukan persentase coverage atau klaim semua tes lulus.

Untuk reproduksi: [format evidence](White-box%20Testing/GPX_Source_Aman/docs/BUKTI_DAN_REPRODUKSI.md) • [matriks fungsi dan test ID](White-box%20Testing/GPX_Source_Aman/docs/MATRIKS_WHITE_BOX_KODE_DAN_TEST.md) • [GitHub Actions](https://github.com/Rahmatsan/Kel8-TestingQA-Perangkat-Lunak/actions).

**Batas penggunaan:** Enam fungsi terpilih adalah cuplikan source asli yang diaudit secara terbatas; modul UI/API lain merupakan **simulasi**, bukan salinan backend GPX produksi. Jangan unggah data/kredensial perusahaan dan jangan menyatakan hasil unit test dummy sebagai hasil E2E GPX produksi.

## Dokumentasi visual: halaman Login publik

![Tampilan Login GPX desktop](Hasil-Dokumentasi%20testing/screenshots/GPX-LOGIN-public-desktop.png)

*Gambar 1. Tampilan halaman Login GPX di browser desktop. Diambil dari halaman publik, tanpa autentikasi.*

![Tampilan Login GPX resolusi mobile](Hasil-Dokumentasi%20testing/screenshots/GPX-LOGIN-public-mobile.png)

*Gambar 2. Tampilan halaman Login GPX pada viewport sempit dengan user-agent mobile. Gambar ini bukan bukti login sukses.*

Pengujian Dashboard dan modul internal belum dijalankan karena memerlukan akun uji dan izin. Screenshot untuk halaman tersebut tidak ditampilkan sebagai bukti sebelum benar-benar diperoleh.

## Dokumen utama

| Folder atau berkas | Tujuan |
|---|---|
| [System Overview](System%20Overview.md) | Profil objek, alur dan batasan |
| [Test Plan](Test%20Plan/Test%20Plan.md) | Tujuan, scope, strategi dan kriteria |
| [Test Scenario](Test%20Scenario/Test%20Scenario.md) | Skenario positif/negatif |
| [Matriks dan Use Case](Matriks%20dan%20Use%20Case/Matriks%20dan%20Use%20Case.md) | Matriks role dan use case |
| [System Flowchart](System%20Flowchart/login-process-flow.md) | Alur login, modul dan logout |
| [Test Case](Test%20Case/README.md) | Metode dan tautan CSV 105 kasus |
| [White-box Testing](White-box%20Testing/README.md) | Rencana basis path, menunggu source code |
| [Test Evidence](Test%20Evidence/README.md) | Panduan screenshot |
| [Bug Report](Bug%20Report/README.md) | Pencatatan defect |
| [Test Report](Test%20Report/README.md) | Ringkasan hasil sementara |
| [Automation Testing](Automation%20Testing/README.md) | Smoke test publik dan batasan alat |
| [Regression](Regression/Regression%20Record.md) | Rekap retest |
| [UAT](UAT/UAT%20Plan%20dan%20Hasil.md) | Validasi penerimaan pengguna |
| [Pemetaan Materi](Pemetaan%20Materi.md) | Kaitan ke 16 pertemuan kuliah |

Folder **Hasil-Dokumentasi testing/** tetap dipertahankan agar laporan lima berkas inti dan matriks CSV yang sebelumnya dibuat tidak hilang.

## Referensi ISO/IEC 25002:2024

Kelompok 8 menambahkan catatan metodologis untuk **ISO/IEC 25002:2024 (SQuaRE: Quality model overview and usage)**, termasuk [ringkasan](ISO%20Standar%20IEEE%202026/01_Ringkasan_ISO_IEC_25002_2024.md), [matriks keterlacakan mutu GPX](ISO%20Standar%20IEEE%202026/02_Pemetaan_Kualitas_GPX.md), serta [checklist penerapan](ISO%20Standar%20IEEE%202026/03_Checklist_Penerapan_25002.md). Dokumen ini menjelaskan penggunaan kerangka model kualitas, **bukan** sertifikasi ISO, daftar lengkap karakteristik ISO/IEC 25010, atau klaim eksekusi tes yang belum dilakukan.

PDF standar sumber tidak dipublikasikan di repository karena pembatasan lisensi distribusi.

## Aturan
Laporan memisahkan rancangan, observasi, dan hasil tes nyata. Pengujian yang memodifikasi data hanya pada sandbox dengan izin. Jangan unggah surat izin bertanda tangan, akun pribadi, token, data karyawan, atau informasi bisnis internal ke repository Public.
