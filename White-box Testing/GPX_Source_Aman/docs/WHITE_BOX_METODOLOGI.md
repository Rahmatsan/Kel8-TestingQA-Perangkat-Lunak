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
