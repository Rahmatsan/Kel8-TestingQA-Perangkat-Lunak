# Black Box Testing GPX | Challenge Konsultasi Dosen

**Status:** desain kasus uji tambahan, belum dieksekusi. **Tanggal penyusunan:** 12 Desember 2026.

## Ruang lingkup
Fokus awal adalah autentikasi dan kontrol akses GPX, dari halaman login hingga logout. Black Box memeriksa input, tindakan, output, dan state yang terlihat oleh pengguna tanpa mengasumsikan implementasi internal.

- **Equivalence Partitioning (EP):** kredensial valid, kredensial salah, field kosong, sesi aktif/tidak aktif, role diizinkan/tidak diizinkan.
- **Boundary Value Analysis (BVA):** nilai batas numerik/panjang field **belum ditentukan**, karena spesifikasi batas aktual belum diverifikasi. Jangan membuat angka min/max berdasarkan tebakan. Uji transisi batas *state* seperti sebelum/sesudah logout, sementara BVA numerik menunggu spesifikasi.
- **Decision Table:** lihat [tabel keputusan awal](../Test%20Case/Decision%20Table.md).
- **State Transition:** Belum login → Login valid → Sesi aktif → Logout → Sesi tidak aktif.

Rincian kasus ada di [Matriks Black Box](01_Matriks_Black_Box.csv), yang melengkapi, **bukan menggandakan sebagai hasil eksekusi**, 105 kandidat pada [CSV induk](../Hasil-Dokumentasi%20testing/lampiran/03_Test_Cases.csv).

## Prosedur
1. Tentukan akun khusus, role, data dummy, browser, URL dan deployment yang diuji.
2. Review expected result terhadap spesifikasi atau pemilik aplikasi.
3. Jalankan kasus uji yang diizinkan; satu tes negatif tidak boleh berupa brute force.
4. Isi Actual Result, PASS/FAIL/BLOCKED/N/A, tanggal, tester, dan link bukti yang telah disamarkan.
5. Catat bug hanya untuk penyimpangan yang terverifikasi. Belum ada klaim PASS, FAIL, defect, atau besaran coverage.

## Kriteria laporan untuk dosen
Metode → partisi/kondisi → ID kasus → langkah → expected vs actual → status → evidence → tindak lanjut. Data sensitif tidak diunggah ke repo publik.

## Pelaksanaan dan pencatatan (12 Desember 2026)

Gunakan [panduan eksekusi QA](../QA%20Execution/README.md) serta [log 12 kasus](../QA%20Execution/01_Log_Eksekusi_Black_Box.csv) ketika menjalankan test. Status dan hasil aktual final harus disinkronkan ke file [01_Matriks_Black_Box.csv](01_Matriks_Black_Box.csv). Laporan Word terbaru jangan dipakai untuk mengubah PASS/FAIL tanpa verifikasi evidence.
