# 03. Decision Table dan State Transition Testing

## A. Decision Table autentikasi dan role
Tabel ini memetakan keputusan yang *diharapkan*, perlu diselaraskan dengan implementasi dan aturan akses sebenarnya.

| Kondisi | R1 | R2 | R3 | R4 | R5 |
|---|---|---|---|---|---|
| Kedua field terisi | Tidak | Ya | Ya | Ya | Ya |
| Kredensial akun uji cocok | — | Tidak | Ya | Ya | Ya |
| Sesi autentikasi valid | — | Tidak | Ya | Ya | Ya |
| Role punya akses ke target | — | — | Ya | Tidak | Ya |
| Target URL memerlukan login | Ya | Ya | Ya | Ya | Tidak |
| Output yang diharapkan | Tolak input | Tolak autentikasi | Boleh sesuai role | Tolak target | Halaman publik sesuai aturan |
| Test referensi | BB-GPX-004 | BB-GPX-003 | BB-GPX-007 | BB-GPX-008 | Perlu desain tambahan |

R5 menegaskan pembatasan role tidak diterapkan pada halaman yang memang publik; perilaku halaman publik tetap perlu diverifikasi. Diagram tidak mengasumsikan respons HTTP tertentu.

## B. State Transition sesi

```mermaid
stateDiagram-v2
    [*] --> BelumLogin
    BelumLogin --> BelumLogin: Input kosong / salah
    BelumLogin --> SesiAktif: Login sah
    SesiAktif --> SesiAktif: Akses menu diizinkan
    SesiAktif --> AksesDitolak: Akses menu di luar role
    AksesDitolak --> SesiAktif: Kembali ke menu sah
    SesiAktif --> SudahLogout: Logout
    SudahLogout --> BelumLogin: Buka URL terlindungi
    SudahLogout --> SesiAktif: Login ulang sah
```

## C. Jalur transisi prioritas
| ID | Kondisi awal | Tindakan | Kondisi akhir yang diharapkan | Referensi |
|---|---|---|---|---|
| ST-01 | Belum login | Login dengan akun uji benar | Sesi aktif | BB-GPX-002 |
| ST-02 | Belum login | Password salah satu kali | Belum login | BB-GPX-003 |
| ST-03 | Sesi aktif | Buka menu di luar role | Akses target ditolak; sesi tetap terkontrol | BB-GPX-008 |
| ST-04 | Sesi aktif | Logout dari UI | Sudah logout | BB-GPX-009 |
| ST-05 | Sudah logout | Buka URL dashboard | Meminta autentikasi | BB-GPX-010 |
| ST-06 | Sudah logout | Navigasi tombol Back | Tidak memulihkan akses data internal | BB-GPX-011 |
| ST-07 | Sudah logout | Login ulang sah | Sesi baru aktif | BB-GPX-012 |

**Status:** 7 jalur prioritas dirancang; hasil aktual dan status PASS/FAIL masih kosong. Tidak ada pengujian yang telah dinyatakan sukses.
