# IonicTitrasi: Chemistry is Fun

Media belajar **titrasi asam basa** untuk SMA (KD 3.13 dan 4.13). Aplikasi web statis yang bisa dipasang (PWA) dan
berjalan luring setelah kunjungan pertama.

## Isi

- Kompetensi dasar dan indikator pencapaian
- Materi: pengenalan, titrasi, titik ekuivalen, tabel indikator, indikator alami dan buatan
- Kurva titrasi interaktif: asam kuat-basa kuat, asam lemah-basa kuat, basa lemah-asam kuat
- Kalkulator `M × V × n` dan pH titik ekuivalen
- Praktikum penentuan kadar asam asetat dalam cuka (alat, keselamatan, langkah)
- Uji pemahaman 12 soal dengan pembahasan
- Halaman pengembang

Halaman video masih kosong karena tidak ada tautan video di repo. Gambar materi adalah SVG di `src/assets/img/`
(pengganti tautan lama yang mati).

## Menjalankan

Perlu Node.js 24 (atau 22.22.3+ / 26).

```bash
npm ci
npm start            # server pengembangan di http://localhost:4200
npm run build        # hasil produksi di www/
npm run preview      # sajikan www/ di http://127.0.0.1:41873 (atur dengan PORT)
```

Service worker hanya aktif pada hasil build. Untuk hosting, sajikan isi `www/` di akar domain lewat HTTPS dan arahkan
alamat yang tidak dikenal ke `index.html`.

## Memeriksa

```bash
npm run lint
npm run typecheck
npm test             # perhitungan kimia dan kunci soal (Vitest)
npm run build && npm run e2e   # alur utama, luring, dan axe (Playwright)
```

Sebelum `npm run e2e` pertama kali: `npx playwright install --only-shell chromium`.

## Susunan

- Angular 22 (komponen standalone, tanpa Zone.js) dan Ionic 9
- `src/app/chemistry/`: rumus pH, indikator, pembacaan angka, beserta tesnya
- `src/app/lab/`: kurva interaktif, dipakai halaman kurva dan kalkulator
- `src/app/<halaman>/`: satu folder per halaman; rute di `src/app/app.routes.ts`
- `ngsw-config.json`, `src/manifest.webmanifest`: PWA

Tidak ada variabel lingkungan, server, atau basis data.

## Android dan iOS

Cordova sudah diganti Capacitor, tetapi folder `android/` dan `ios/` tidak disertakan dan **belum pernah dibangun atau
diuji**. Untuk mencoba:

```bash
npm install @capacitor/android
npm run build
npx cap add android
```

`appId` tetap `io.ionic.starter` seperti `config.xml` lama. Ganti sebelum menerbitkan ke toko aplikasi (id bawaan tidak
akan diterima). Nama tampilan berubah dari `MyApp` menjadi `Chemistry is Fun`.

## Dokumen

- [Kimia: model, tes, dan koreksi materi](docs/CHEMISTRY.md)
- [Audit keamanan](docs/SECURITY_AUDIT.md)
- [Riset pembanding](docs/RESEARCH.md)
