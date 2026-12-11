# CI White-Box Lab

Workflow: `.github/workflows/whitebox-lab.yml`. Trigger: perubahan kode `White-box Testing/GPX_Source_Aman/**` pada push ke `main` atau pull request.

Tahapan: Node.js 22, `npm install`, `npm test`, `npm run typecheck`, `npm run build`. Pengujian berjalan dengan **data dummy** dan tanpa Supabase/Railway. Tidak ada kredensial, layanan eksternal, atau data produksi yang diperlukan.

**Catatan kualitas:** Workflow yang dikonfigurasi **belum otomatis berarti PASS**. Lihat halaman [GitHub Actions](https://github.com/Rahmatsan/Kel8-TestingQA-Perangkat-Lunak/actions) pada run yang sesuai commit untuk memeriksa hasil aktual. Jika gagal, baca log, perbaiki kode, dan jalankan ulang. Simpan ringkasan run (commit SHA, waktu, jumlah tes, status) sebagai evidence.

Perintah lokal dari folder `White-box Testing/GPX_Source_Aman`:

```sh
npm install
npm test
npm run test:coverage
npm run typecheck
npm run build
npm run dev
```

Buka `http://localhost:3000` untuk skenario UI. Perintah `npm test` tidak melakukan pengujian E2E terhadap GPX produksi.
