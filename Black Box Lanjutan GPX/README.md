# Black Box Testing Lanjutan: GPX

**Kelompok 8 | Testing dan QA Perangkat Lunak | Paket kontribusi untuk review dan unggah oleh Riyad**  
**Status dokumen:** Rancangan analisis. Semua skenario pengujian belum dijalankan (NOT RUN).  
**Dibuat:** 5 Desember 2026.

## Tujuan
Memperdalam metode pengujian dari materi Pertemuan 4 dosen, yang mencakup Equivalence Partitioning, Boundary Value Analysis, Decision Table Testing, State Transition Testing, dan Use Case Testing, pada alur Login–Dashboard–Logout GPX. Ini melengkapi dokumen di `Black-box Testing/` dan 105 test case E2E yang telah ada, **bukan bukti keberhasilan pengujian**.

## Isi paket
| Dokumen | Kegunaan |
|---|---|
| `01_Equivalence_Partitioning.md` | Pengelompokan kelas input valid dan tidak valid |
| `02_BVA_dan_Spesifikasi_Batas.md` | Analisis nilai batas dan daftar nilai yang masih harus dikonfirmasi |
| `03_Decision_Table_dan_State_Transition.md` | Tabel keputusan autentikasi, akses role, dan status sesi |
| `04_Use_Case_Testing.md` | Skenario end-to-end berbasis tindakan pengguna |
| `05_Panduan_Eksekusi_dan_Evidence.md` | Cara eksekusi aman, catatan PASS/FAIL, bukti, dan template pelaporan |

## Keterkaitan repository
- `Black-box Testing/01_Matriks_Black_Box.csv`: 12 kasus fokus BB-GPX-001 s.d. BB-GPX-012.
- `Hasil-Dokumentasi testing/lampiran/03_Test_Cases.csv`: 105 kasus E2E kandidat.
- `Test Case/Decision Table.md`: tabel keputusan awal.
- `Timeline/README.md`: jadwal yang masih berupa usulan.

## Checklist peninjauan Riyad sebelum commit
- [ ] Pastikan semua *expected result* sesuai aturan GPX sesungguhnya; tandai *perlu konfirmasi* jika belum pasti.
- [ ] Periksa tidak ada data pribadi, token, sandi, atau kredensial pada dokumen.
- [ ] Periksa jalur referensi ke dokumentasi repo setelah folder diunggah.
- [ ] Tambahkan temuan hasil observasi **hanya bila benar-benar dilakukan** dan izin pengujian tersedia.
- [ ] Unggah lewat akun `riyadfirdaus0201` serta gunakan pesan commit yang menjelaskan perubahan nyata.

**Catatan:** unggahan oleh Riyad akan menjadi commit Riyad bila GitHub mengenali identitas akun/email commit-nya. Jumlah commit tidak sama dengan bobot pekerjaan atau penilaian akademik.
