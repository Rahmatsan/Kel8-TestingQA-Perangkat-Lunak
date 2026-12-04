# Timeline Project QA GPX | Challenge Konsultasi Dosen

**Versi rencana:** 5 Desember 2026. Jadwal di bawah adalah **usulan kerja kelompok**, bukan jadwal resmi dari dosen atau bukti kegiatan yang sudah terlaksana. Ubah tanggal berdasarkan tenggat yang ditetapkan dosen.

## Timeline pelaksanaan usulan

| Periode usulan | Kegiatan | Output yang harus ada | PIC (usulan, perlu disepakati) | Status |
|---|---|---|---|---|
| 5–6 Des 2026 | Audit repository dan matriks empat challenge | Daftar gap, rancangan timeline, fokus black-box | Rahmatsan | Dokumen rencana tersedia; review tim belum |
| 7–8 Des 2026 | Review spesifikasi Login/role dengan pemilik, tetapkan environment uji | Acceptance criteria, akses/izin dan data uji | Tim | BELUM DIMULAI |
| 9–11 Des 2026 | Desain dan review Black Box EP, Decision Table, BVA setelah spesifikasi valid | Test case siap dan disetujui | Riyad (usulan) | BELUM DIMULAI |
| 12–14 Des 2026 | Jalankan Black Box yang diizinkan dan rekam hasil | Actual Result, PASS/FAIL, screenshot teredaksi | Tim QA | BELUM DIMULAI |
| 15–16 Des 2026 | Analisis White Box pada fungsi nyata bila ada akses source | Potongan kode/sumber, CFG, V(G), jalur independen, test run | zxkl002 (usulan) | BELUM DIMULAI |
| 17 Des 2026 | Konsolidasi dokumentasi, traceability, dan defect | Bukti terindeks, laporan defect dan risiko | Tim | BELUM DIMULAI |
| 18 Des 2026 | Review internal laporan dan simulasi presentasi | Draft laporan evaluasi empat challenge | Tim | BELUM DIMULAI |
| 19 Des 2026 | Review akhir untuk konsultasi berikutnya | Ringkasan progres dan hambatan aktual | Tim | BELUM DIMULAI |

**Dependensi:** pengujian internal menunggu izin, akun uji, dan spesifikasi. White Box dengan cakupan kode memerlukan akses ke source GPX dan versi commit yang sesuai. Jika dependensi belum terpenuhi, tandai BLOCKED, jangan mengubah hasil menjadi PASS.

## Gantt ringkas (rencana, bukan realisasi)
```mermaid
gantt
    title Rencana QA GPX (usulan 5 Desember 2026)
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    section Persiapan
    Audit dan sinkronisasi :2026-12-05, 2d
    Kebutuhan dan izin :2026-12-07, 2d
    section Pengujian
    Desain black-box :2026-12-09, 3d
    Eksekusi black-box :2026-12-12, 3d
    Analisis white-box :2026-12-15, 2d
    section Pelaporan
    Bukti dan defect :2026-12-17, 1d
    Review internal :2026-12-18, 1d
    Review akhir :2026-12-19, 1d
```

## Log realisasi (isi setelah kegiatan nyata)
| Tanggal aktual | Aktivitas | Pelaksana | Output / tautan commit | Status / kendala |
|---|---|---|---|---|
| — | Belum ada aktivitas pada timeline ini yang diverifikasi sebagai selesai | — | — | NOT STARTED |

Referensi metodologi: [Test Plan](../Test%20Plan/Test%20Plan.md), [Test Report](../Hasil-Dokumentasi%20testing/05_Test_Report.md), dan [Log Konsultasi](../Konsultasi%20Testing/log_konsultasi.md).
