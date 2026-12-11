# Asal dan Sanitasi Source White-Box

Paket ini disusun berdasarkan source proyek GPX yang dapat diakses secara berizin. **Identitas, nama repository privat, dan hash commit internal tidak dipublikasikan** dalam versi publik ini.

| Path | Klasifikasi |
|---|---|
| `lib/manpower-tenure.ts` | Cuplikan fungsi domain asli |
| `lib/overtime-hours.ts` | Cuplikan perhitungan lembur asli |
| `lib/top-ranking/rules.ts` | Cuplikan aturan ranking asli |
| `lib/inventory-asset-return.ts` | Cuplikan pencarian aset asli |
| `lib/manpower-finger.ts` | Cuplikan normalisasi Finger ID asli |
| `lib/analytics-format.ts` | Cuplikan perhitungan metrik asli |
| `app/**` | Skeleton UI/API yang ditulis ulang dan tidak aktif |
| `tests/**`, `docs/**` | Materi latihan dan pengujian dengan data dummy |

Tidak ada database atau data pegawai, password/token, file `.env`, service account, dan endpoint yang mengambil data GPX produksi.

**Batas klaim:** hanya cuplikan di `lib/` yang dapat dianalisis sebagai kode nyata; rute demo tidak boleh diklaim sebagai implementasi produksi. Publikasi algoritma organisasi tetap memerlukan hak dan izin pemilik yang sesuai.
