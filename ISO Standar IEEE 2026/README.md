# Referensi ISO / IEC / IEEE untuk QA GPX

**Kelompok 8 - Testing dan QA Perangkat Lunak**  
**Pembaruan referensi:** 12 Desember 2026  
**Standar yang dipelajari:** ISO/IEC 25002:2024 (edisi pertama, Maret 2024)

> Nama folder `ISO Standar IEEE 2026` merupakan nama arsip kuliah, **bukan** identitas atau tahun terbit suatu standar. Dokumen ini menggunakan edisi **2024**, bukan “ISO 2026”.

## Referensi utama: ISO/IEC 25002:2024

**Judul:** *Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Quality model overview and usage.*

Standar ini menjelaskan cara menyusun, menafsirkan, menyesuaikan, dan memakai **model kualitas** untuk membantu menyatakan kebutuhan kualitas, merancang pengukuran, mengevaluasi, dan mengelola kualitas sistem. **Bukan** standar yang sendirian menyajikan daftar lengkap karakteristik mutu produk ataupun ambang kelulusan otomatis.

- [Ringkasan terstruktur ISO/IEC 25002:2024](01_Ringkasan_ISO_IEC_25002_2024.md).
- [Pemetaan konsep SQuaRE ke kebutuhan dan test case GPX](02_Pemetaan_Kualitas_GPX.md).
- [Checklist penerapan dan kriteria bukti](03_Checklist_Penerapan_25002.md).

## Kedudukan dalam keluarga SQuaRE

| Referensi | Perannya dalam proyek |
|---|---|
| **ISO/IEC 25002:2024** | Panduan struktur, pemilihan, penerapan, dan penggunaan model kualitas |
| ISO/IEC 25010 | Model **kualitas produk** untuk sistem/produk TIK |
| ISO/IEC 25012 | Model kualitas data |
| ISO/IEC TS 25011 | Model kualitas layanan TI |
| ISO/IEC 25019 | Model kualitas dalam penggunaan (*quality-in-use*) |
| Seri ISO/IEC 2502n | Pengukuran kualitas; pemilihan ukuran sesuai model yang digunakan |
| ISO/IEC 25030 | Persyaratan kualitas |
| ISO/IEC 25040 | Evaluasi kualitas |
| ISO/IEC/IEEE 29119-3:2021 | Referensi terpisah tentang dokumentasi pengujian perangkat lunak; **bukan bagian dari ISO/IEC 25002** |

Hubungan standar-model tersebut diringkas dari ISO/IEC 25002:2024, terutama Klausa 5–8. Referensi di luar dokumen yang dilampirkan **belum diaudit teks lengkapnya** di sini.

## Cara menggunakan dalam tugas Kelompok 8

1. Tetapkan target yang dinilai: contoh alur Login GPX, Dashboard, atau data hasil filter.
2. Tentukan stakeholder dan kebutuhan kualitas sesuai role serta kondisi penggunaan.
3. Pilih perspektif/model kualitas yang relevan; jangan menyamakan kualitas produk dengan kualitas data atau *quality-in-use*.
4. Turunkan kebutuhan menjadi indikator, metode uji, kriteria penerimaan dan evidence yang bisa diperiksa.
5. Catat hasil pengujian aktual dalam matriks Black Box/E2E; pertahankan `NOT RUN` jika belum dieksekusi.

**Status:** Ini adalah **referensi metodologis**, bukan bukti sertifikasi ISO atau konfirmasi GPX lulus penilaian kualitas.

## Hak penggunaan dokumen sumber

PDF sumber yang diberikan kepada tim merupakan dokumen standar **berlisensi untuk satu pengguna** dengan pembatasan penyalinan/redistribusi. **PDF, tabel, dan gambar aslinya tidak diunggah ke repository publik.** File Markdown di sini adalah ringkasan dan contoh penerapan yang ditulis ulang; untuk membaca teks standar asli, gunakan akses resmi yang sesuai lisensi.
