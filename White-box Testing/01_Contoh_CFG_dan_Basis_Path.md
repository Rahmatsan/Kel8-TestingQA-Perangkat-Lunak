# White Box | Contoh Control-Flow Graph dan Basis Path

**Catatan penting:** ini **contoh algoritme ilustratif**, bukan kode yang diklaim berasal dari GPX. Analisis white-box GPX yang sah hanya dapat dibuat setelah tim memperoleh source fungsi asli, commit/deployment terkait, dan izin inspeksi.

## Contoh logika hipotetis kontrol akses
```javascript
// PSEUDOCODE ILUSTRATIF; BUKAN SOURCE GPX
function canOpenPage(sessionActive, roleAllowed) {
  if (!sessionActive) return "LOGIN_REQUIRED";
  if (!roleAllowed) return "FORBIDDEN";
  return "ALLOWED";
}
```

## Control-flow graph untuk pseudocode tersebut
```mermaid
flowchart TD
  N1[1 Mulai] --> N2{2 Sesi aktif?}
  N2 -- Tidak --> N3[3 LOGIN_REQUIRED]
  N2 -- Ya --> N4{4 Role diizinkan?}
  N4 -- Tidak --> N5[5 FORBIDDEN]
  N4 -- Ya --> N6[6 ALLOWED]
  N3 --> N7[7 Selesai]
  N5 --> N7
  N6 --> N7
```

| Parameter CFG | Jumlah | Keterangan |
|---|---:|---|
| Node N | 7 | Simpul 1 sampai 7 |
| Edge E | 8 | 1→2, 2→3, 2→4, 3→7, 4→5, 4→6, 5→7, 6→7 |
| Predicate nodes P | 2 | Keputusan sesi dan role |
| Cyclomatic Complexity | **3** | V(G) = E − N + 2 = 8 − 7 + 2 = 3; pemeriksaan P + 1 = 3 |

## Basis path untuk contoh hipotetis
| Path | Node yang dilalui | Data contoh | Expected |
|---|---|---|---|
| WB-DEMO-01 | 1 → 2 → 3 → 7 | sessionActive=false, roleAllowed=any | LOGIN_REQUIRED |
| WB-DEMO-02 | 1 → 2 → 4 → 5 → 7 | sessionActive=true, roleAllowed=false | FORBIDDEN |
| WB-DEMO-03 | 1 → 2 → 4 → 6 → 7 | sessionActive=true, roleAllowed=true | ALLOWED |

**Status:** contoh logika dirancang, **NOT RUN**. Nilai V(G)=3 hanya berlaku untuk contoh di atas dan **bukan hasil pengukuran GPX**.

## Template pengujian fungsi GPX asli
Saat kode tersedia, isi:

| Kolom | Nilai yang wajib dicatat |
|---|---|
| Modul dan nama fungsi | — |
| Source repository, path, commit SHA | — |
| Tanggal dan lingkungan pengujian | — |
| Izin untuk meninjau kode | — (catat secara internal; jangan unggah dokumen persetujuan bertanda tangan) |
| Potongan kode yang disetujui untuk publikasi | — |
| Diagram CFG berdasarkan implementasi nyata | — |
| N, E, P dan V(G) | — |
| Daftar path independen | — |
| Test input / assertion / expected | — |
| Actual Result / status / evidence | NOT RUN |

Untuk keperluan konsultasi, tampilkan contoh untuk menjelaskan metode; **jangan mengaku contoh tersebut sebagai hasil audit source GPX**.
