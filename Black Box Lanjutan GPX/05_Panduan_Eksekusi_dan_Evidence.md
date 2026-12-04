# 05. Panduan Eksekusi dan Dokumentasi Bukti

## Pra-eksekusi
- Pastikan ada persetujuan pengujian dan akun khusus yang diberikan pemilik GPX.
- Catat tanggal, nama penguji, browser/versi, OS, role uji, URL, versi/deployment.
- Review kondisi dan expected result dengan dokumen requirement; bila belum pasti, tandai **PENDING SPEC**.
- Jalankan tes perubahan data hanya di sandbox dengan data dummy dan izin khusus. Jangan melakukan stress test, brute force, atau eksploitasi terhadap produksi.

## Form template satu hasil tes
```text
Test ID             : BB-GPX-___
Tanggal/jam         : (diisi saat pelaksanaan)
Tester (anggota)    :
Environment         :
Role akun uji       :
Requirement sumber  :
Precondition        :
Data uji aman       : (bukan password asli)
Steps               :
Expected Result     :
Actual Result       :
Status              : NOT RUN / PASS / FAIL / BLOCKED / N/A
Evidence            :
Bug ID (jika FAIL)  :
Catatan/Kendala     :
```

## Definisi status
- **NOT RUN:** belum dieksekusi.
- **BLOCKED:** tidak dapat dijalankan karena akses, lingkungan, data, atau prasyarat belum ada; tulis alasan.
- **PASS:** respons aktual telah diamati dan memenuhi expected yang disetujui.
- **FAIL:** ada selisih nyata dan dapat direproduksi; buat laporan defect.
- **N/A:** fitur atau skenario tidak berlaku pada lingkup/role setelah dikonfirmasi.

## Aturan evidence
Beri nama file `BB-GPX-003_login-negatif_YYYYMMDD.png` dan hubungkan ke ID test case. Sebelum mengunggah screenshot ke repository publik, samarkan semua username pribadi, nama karyawan, NIK, cookies, session token, data operasional, serta informasi lain yang tidak dimaksudkan untuk publik. Simpan bukti internal yang sensitif pada media akses terbatas milik kelompok/pemilik aplikasi, bukan di GitHub publik.

## Ringkasan kemajuan yang aman untuk presentasi
| Item | Kondisi saat dokumen disusun |
|---|---|
| Kasus pada matriks Black Box awal | 12 dirancang |
| Teknik tambahan pada paket ini | EP, BVA, Decision Table, State Transition, Use Case |
| Eksekusi uji internal | Belum terverifikasi |
| PASS / FAIL | Belum dapat dihitung |
| Bug terkonfirmasi dari paket ini | Belum ada yang dilaporkan |

## Yang perlu dikerjakan Riyad sesudah upload
1. Review dan sesuaikan dengan spesifikasi GPX yang valid.
2. Diskusikan ke dosen apakah perlu fokus Login–Logout atau modul tertentu.
3. Jika akun uji dan izin tersedia, eksekusi kasus prioritas, catat Actual Result dan evidence.
4. Kirim perubahan melalui akun GitHub Riyad agar jejak pengerjaan jelas.
