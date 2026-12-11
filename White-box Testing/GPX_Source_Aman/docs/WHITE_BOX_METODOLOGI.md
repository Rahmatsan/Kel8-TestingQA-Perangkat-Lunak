# Metodologi White-Box Testing pada fungsi GPX terpilih

**Status:** Rancangan 15 unit test menggunakan data dummy; bukan bukti testing seluruh backend/website produksi.

## CFG fungsi packerMonthlyWindow

```mermaid
flowchart TD
 A[Mulai: input bulan] --> B{Format YYYY-MM valid?}
 B -- Tidak --> C[Throw Error]
 B -- Ya --> D[Hitung tahun dan bulan]
 D --> E[Interval 21 sebelumnya sampai 20 bulan terpilih]
 E --> F[Return periode]
```

Cabang eksplisit utama: satu keputusan validasi, sehingga pendekatan basis path ringkas `V(G)=P+1=2`. Dua jalurnya input valid dan invalid. Tes WB-09 memeriksa keduanya, tetapi belum mengukur coverage instrumentasi keseluruhan modul.

| Fungsi | Cabang utama | Test dummy |
|---|---|---|
| calculateManpowerTenure | Tanggal valid, invalid, setelah tanggal evaluasi | WB-01..03 |
| verifiedOvertimeHours/overtimeMatch | Kelengkapan waktu dan kekurangan jam | WB-04..06 |
| packerAllAverage/eligibleMonthlyPackers | Data kosong, threshold | WB-07..08 |
| packerMonthlyWindow | Format valid dan invalid | WB-09 |
| findReturnableAsset | Identitas kosong atau cocok | WB-10..11 |
| splitManpowerFinger | Label mesin atau ID tunggal | WB-12..13 |
| localizedMetric/barPercent/previousMetric | Parsing, batas dan previous | WB-14..15 |

Jalankan `npm test` pada Node.js 22+ lalu simpan hasil run dengan waktu, OS, versi, dan source revision. Jangan menyimpulkan mutu seluruh GPX hanya dari paket cuplikan ini.

## Implementasi baru yang dapat dianalisis (12 Desember 2026)

Selain contoh `packerMonthlyWindow`, sekarang tersedia [fungsi recordClock dan gradeQuiz](../lib/lab/domain.ts), [fungsi state Security Control](../lib/lab/security.ts), serta [state transition Ticket](../lib/lab/ticket.ts). Lihat [matriks traceability dan CFG](MATRIKS_WHITE_BOX_KODE_DAN_TEST.md) untuk test ID dan batas klaim. Test tambahan memakai data sintetis dan tidak berhubungan dengan akun/DB produksi.

Jumlah kasus dalam source menjadi **70** (15 cuplikan asli + 55 fungsi demonstrasi). Jumlah PASS dan coverage baru boleh dicatat setelah `npm test` dan `npm run test:coverage` betul-betul dieksekusi.

## CFG tambahan: transferBin pada lab (bukan kode produksi)

Diagram merangkum cabang besar dari [`lib/lab/inventory.ts`](../lib/lab/inventory.ts). Kondisi validasi `validateBins` memuat keputusan internal tersendiri yang **belum dirinci di sini**, sehingga diagram ini tidak dapat dipakai mengklaim branch coverage 100% atau angka kompleksitas total fungsi lengkap.

```mermaid
flowchart TD
 A[Input bins, asal, tujuan, qty] --> B{Bin awal valid?}
 B -- Tidak --> X[Throw Error]
 B -- Ya --> C{Asal = tujuan?}
 C -- Ya --> X
 C -- Tidak --> D{Qty bilangan bulat positif?}
 D -- Tidak --> X
 D -- Ya --> E{Sumber dan tujuan ada?}
 E -- Tidak --> X
 E -- Ya --> F{SKU sama?}
 F -- Tidak --> X
 F -- Ya --> G{Stok sumber cukup?}
 G -- Tidak --> X
 G -- Ya --> H{Kapasitas tujuan cukup?}
 H -- Tidak --> X
 H -- Ya --> R[Return saldo bin yang baru]
```

Jalur uji yang memisahkan cabang itu didokumentasikan oleh **INV-03..10** dan **INV-B01..03**. Kesalahan input harus diuji secara terisolasi. Contoh: untuk menguji *kapasitas tujuan penuh*, stok sumber harus cukup terlebih dahulu. Inilah alasan koreksi fixture pada INV-B02/B03.

Metodologi laporan: lampirkan kode yang dianalisis, diagram node/edge, jalur independen dengan expected result, log test, versi commit, dan hasil actual. Untuk fungsi yang disalin dari GPX asli, gunakan kategori berbeda dari fungsi lab demonstrasi.
