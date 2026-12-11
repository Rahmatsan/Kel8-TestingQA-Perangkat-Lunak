# Matriks Traceability: Source, Jalur, dan Unit Test

**Ruang lingkup:** White-Box Lab untuk tugas Kelompok 8, bukan audit penuh GPX produksi. Status test di bawah adalah **dirancang/ada dalam source**. Jangan mengisi PASS sebelum run nyata.

| Modul/kode | Kategori | Cabang yang perlu diuji | Unit test |
|---|---|---|---|
| `lib/manpower-tenure.ts` | Cuplikan asli | tanggal valid/tidak valid, join setelah evaluasi, resign, akhir bulan | WB-01–03 |
| `lib/overtime-hours.ts` | Cuplikan asli | finger kosong, selisih jam, kekurangan pengajuan | WB-04–06 |
| `lib/top-ranking/rules.ts` | Cuplikan asli | daftar kosong, eligible > rata-rata, validasi periode | WB-07–09 |
| `lib/inventory-asset-return.ts` | Cuplikan asli | identitas kosong, aset ditemukan | WB-10–11 |
| `lib/manpower-finger.ts` | Cuplikan asli | label mesin, ID tunggal | WB-12–13 |
| `lib/analytics-format.ts` | Cuplikan asli | format angka, batas maksimum, pembanding | WB-14–15 |
| `lib/lab/domain.ts`: quiz | Demo | judul/skor/ID/opsi valid, skor dan ambang, filter | LAB-01–14; TRAIN-01–12 |
| `lib/lab/domain.ts`: attendance | Demo | clock in, duplikat, clock out, urutan waktu, tanggal invalid | LAB-15–21 |
| `lib/lab/domain.ts`: stock | Demo | IN/OUT, stok negatif, qty nol/pecahan, SKU invalid | LAB-22–25 |
| `lib/lab/domain.ts`: akses demo | Demo | role diizinkan/ditolak | LAB-26 |
| `lib/lab/security.ts` | Demo | ID/alasan/waktu invalid, keluar ganda, masuk, rekap | SEC-01–08 |
| `lib/lab/ticket.ts` | Demo | judul, ID duplikat, transisi status valid/invalid | TICKET-01–09 |

Jumlah test dalam source: **200 kasus otomatis**. Jumlah tes bukan coverage persentase, dan belum menjelaskan apakah semua cabang setiap fungsi tercakup.

## Analisis contoh dari kode nyata demo: recordClock

[Source fungsi](../lib/lab/domain.ts) menguji input (kode, tanggal, jam), lalu mencari catatan peserta di tanggal yang sama. Jika aksi `IN`, cabang memeriksa apakah sudah pernah masuk. Jika aksi `OUT`, cabang memeriksa keberadaan Clock In, apakah sudah Clock Out, dan apakah jam pulang lebih besar dari jam masuk.

```mermaid
flowchart TD
 A[Mulai: recordClock] --> B{Kode, tanggal, jam valid?}
 B -- Tidak --> X[Throw Error]
 B -- Ya --> C[Cari catatan hari itu]
 C --> D{Aksi IN?}
 D -- Ya --> E{Sudah Clock In?}
 E -- Ya --> X
 E -- Tidak --> F[Tambah Clock In]
 D -- Tidak --> G{Catatan ada?}
 G -- Tidak --> X
 G -- Ya --> H{Sudah Clock Out?}
 H -- Ya --> X
 H -- Tidak --> I{Pulang lebih besar dari masuk?}
 I -- Tidak --> X
 I -- Ya --> J[Perbarui Clock Out]
```

**Jalur independen yang perlu diperiksa**: input tidak valid; clock in pertama; clock in duplikat; clock out tanpa masuk; clock out sudah tercatat; clock out sebelum jam masuk; clock out berhasil. Diagram dikelompokkan untuk keterbacaan dan **tidak dipakai menghitung V(G) secara formal**, sebab pengecekan gabungan dan short-circuit pada source harus diuraikan untuk angka kompleksitas yang presisi.

### Evidence minimal untuk laporan

Commit SHA, nama fungsi, input dummy, expected dan actual result, test ID, status, log `npm test`, versi Node, OS, dan konteks environment. Hasil `npm run test:coverage` hanya relevan pada file yang terinstrumentasi; cantumkan scope file serta jenis persentase coverage yang dilaporkan.

## Batas integritas akademik

Tidak boleh menyebut API dummy sebagai API GPX asli. `PASS` dalam White-Box Lab bukan `PASS` untuk [Black Box GPX](../../../Black-box%20Testing/01_Matriks_Black_Box.csv). Untuk evaluasi aplikasi produksi dibutuhkan otorisasi, akun uji, dan bukti run di versi target.

## Perluasan traceability modul White-Box (12 Desember 2026)

| Fungsi | Target cabang | Test ID | Sifat source |
|---|---|---|---|
| `lib/lab/inventory.ts`: transferBin | SKU cocok/berbeda, saldo cukup, kapasitas penuh, input nol/pecahan | INV-01..16, INV-B01..08 | Demo |
| `lib/lab/inventory.ts`: createCount | Sistem vs fisik, selisih plus/minus/nol, negatif invalid | INV-11..16 | Demo |
| `lib/lab/inspection.ts` | Area invalid, follow-up perlu note, ID duplikat | INS-01..10 | Demo |
| `lib/lab/leave.ts` | Tanggal valid/terbalik, bentrok, saldo dan keputusan final | HR-01..10, LEAVE-B01..10 | Demo |
| `lib/lab/candidates.ts` | Validasi alias, role, status terminal | HR-11..18, CAND-B01..10 | Demo |
| `lib/lab/daily-worker.ts` | Shift lintas hari, istirahat, tanggal invalid | HR-19..22, SHIFT-B01..10, REG-05 | Demo |
| `lib/lab/orders.ts` | Order duplicate, qty, stage CREATED/PACKED/DISPATCHED, SLA | OPS-01..15, ORDER-B01..10 | Demo |
| `lib/lab/overtime-approval.ts` | Finger belum ada, jam kurang, approve/reject, tanggal invalid | OT-01..14, REG-01..02 | Demo |
| `lib/lab/security.ts` | Arah OUT/IN, duplikasi, IN tanpa OUT, urutan timestamp | SEC-01..08, REG-03..04 | Demo |

**Definisi batas cakupan:** angka 200 adalah jumlah deklarasi test di repo. Tidak berarti 200 branch unik atau 200 fungsi produksi. Untuk menghitung branch coverage, gunakan hasil instrumentasi aktual per file, serta tampilkan fungsi yang tidak tersentuh test. Semua data bertanda `SIM-` adalah sintetis.
