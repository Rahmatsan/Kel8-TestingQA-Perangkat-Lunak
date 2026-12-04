# 04. Use Case Testing: Login sampai Logout

## UC-01 Pengguna sah membuka Dashboard
**Aktor:** pengguna dengan akun uji dan role yang diizinkan.  
**Prasyarat:** izin tersedia, akun uji siap, browser baru, baseline deployment dicatat.  
**Pemicu:** pengguna membuka halaman Login GPX.

| Urutan | Tindakan pengguna | Respons yang diharapkan |
|---|---|---|
| 1 | Buka halaman Login | Form input autentikasi dapat dibaca |
| 2 | Isi username dan password akun uji yang sah | Input diterima sesuai validasi |
| 3 | Klik Login | Sesi terbentuk dan halaman sesuai role ditampilkan |
| 4 | Buka menu Dashboard | Dashboard terbuka untuk role yang berizin |
| 5 | Gunakan satu navigasi yang memang tersedia | Halaman terpilih terbuka atau pesan akses sesuai kebijakan |
| 6 | Logout | Sesi berakhir |
| 7 | Buka kembali URL dashboard | Akses internal memerlukan autentikasi ulang |

**Alternatif A:** pada langkah 2, password salah → autentikasi ditolak tanpa membuka data; setelah itu hentikan tes negatif.  
**Alternatif B:** pada langkah 5, menu tidak diizinkan → akses ditolak; jangan mencoba bypass atau eksploitasi.  
**Alternatif C:** pada langkah 6, logout tidak tersedia → tandai BLOCKED dan catat tampilan aktual, bukan menduga tombolnya ada.

## UC-02 Memeriksa menu sesuai role
**Aktor:** dua akun uji berbeda dengan hak akses yang secara resmi disiapkan.  
**Prasyarat:** daftar role dan menu yang boleh diakses telah disahkan pemilik GPX.

1. Login dengan akun uji role A dan inventarisasi menu yang boleh dibuka.
2. Logout, tutup sesi, lalu login dengan akun uji role B.
3. Bandingkan menu yang tampil dan perilaku akses ke target sesuai matriks izin.
4. Catat perbedaan yang terverifikasi. Jangan menganggap perbedaan tampilan otomatis bug sebelum dicocokkan dengan requirement.

## Traceability
| Use case | Referensi test case | Referensi evidence (setelah dijalankan) |
|---|---|---|
| UC-01 | BB-GPX-001, 002, 009, 010 | Belum tersedia |
| UC-01 alternatif A | BB-GPX-003 | Belum tersedia |
| UC-01 alternatif B | BB-GPX-008 | Belum tersedia |
| UC-02 | BB-GPX-007, 008 | Belum tersedia |

**Status:** kedua use case masih berupa rencana pengujian, **NOT RUN**.
