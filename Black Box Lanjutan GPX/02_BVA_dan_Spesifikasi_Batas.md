# 02. Boundary Value Analysis (BVA) dan Spesifikasi Batas

## Mengapa BVA belum boleh diberi angka tetap?
BVA memeriksa nilai tepat di sekitar batas yang ditentukan spesifikasi. Saat ini repository GPX tidak mengonfirmasi batas maksimum/minimum panjang username/password, nilai input numerik, atau batas tanggal untuk akun uji. Mengarang 8, 20, 255 karakter, dan semacamnya sebagai aturan produk akan menghasilkan pengujian tidak sah.

## Tabel pengumpulan spesifikasi sebelum BVA
| Field/aturan kandidat | Sumber aturan yang perlu dikonfirmasi | Minimum | Maksimum | Aturan inklusif? | Status |
|---|---|---|---|---|---|
| Panjang Username Login | Spesifikasi resmi atau validasi aplikasi pada akun uji | TBD | TBD | TBD | BELUM DIKONFIRMASI |
| Panjang Password Login | Spesifikasi resmi; jangan ungkap sandi asli | TBD | TBD | TBD | BELUM DIKONFIRMASI |
| Rentang tanggal filter Dashboard | Dokumentasi modul/owner aplikasi | TBD | TBD | TBD | BELUM DIKONFIRMASI |
| Qty input modul sandbox jika diizinkan | Aturan data dummy dan prosedur rollback | TBD | TBD | TBD | BELUM DIKONFIRMASI |

## Metode BVA numerik setelah spesifikasi diterima
Jika batas valid adalah `L` hingga `U` dan keduanya **inklusif**, susun nilai berikut:

| Kandidat | Nilai simbolik | Maksud |
|---|---|---|
| BVA-01 | L − 1 | Satu langkah di bawah batas bawah |
| BVA-02 | L | Batas bawah |
| BVA-03 | L + 1 | Satu langkah di atas batas bawah |
| BVA-04 | U − 1 | Satu langkah di bawah batas atas |
| BVA-05 | U | Batas atas |
| BVA-06 | U + 1 | Satu langkah di atas batas atas |

Semua kandidat harus mempertimbangkan tipe data (integer/tanggal/panjang string), domain logis, dan batas inklusif/eksklusif. Jika L dan U berdekatan, nilai dapat tumpang tindih dan kasus perlu dideduplikasi.

## Contoh ilustratif, BUKAN spesifikasi GPX
Misalkan sebuah input kuantitas pada **fungsi dummy terpisah** hanya menerima integer 1–10. Nilai contoh BVA ialah 0, 1, 2, 9, 10, 11. Contoh ini **tidak menyatakan** bahwa GPX memakai rentang tersebut dan **tidak untuk dicoba pada stok nyata**.

## Kasus awal yang bisa dirancang tanpa angka
- Mengirim field wajib kosong (sudah terwakili BB-GPX-004/005/006) adalah **kelas input negatif**, bukan bukti BVA numerik.
- Perpindahan login → logout → akses kembali adalah **State Transition**, bukan pengganti teknik BVA.

**Status:** analisis metodologi tersedia. Nilai batas produk dan hasil pengujian **belum dikonfirmasi**.
