# Ringkasan audit keamanan (30 Desember 2026)

Aplikasi statis tanpa server, akun, basis data, atau penyimpanan data pengguna. Masukan pengguna hanya angka yang diolah di
peramban.

## Pemindaian

| Pemeriksaan | Sebelum | Sesudah |
| --- | --- | --- |
| gitleaks (seluruh riwayat) | 0 | 0 |
| osv-scanner `package-lock.json` | 366 advisori pada 112 versi paket (26 critical, 182 high, 123 medium, 28 low, 7 tanpa skor) | 0 |
| `npm audit` | - | 0 |
| semgrep (TypeScript, JavaScript, secrets, GitHub Actions) | 0 | 0 |

Angka "sebelum" sebagian besar berasal dari alat build lama (Angular CLI 8, webpack 4, Karma, Protractor), bukan dari kode
yang berjalan di peramban.

## Temuan pada kode

| Tingkat | Temuan | Status |
| --- | --- | --- |
| Sedang | Dependensi usang tanpa dukungan (Angular 8 dan alatnya). | Diganti Angular 22 dan Ionic 9. |
| Rendah | `config.xml` memberi akses ke semua asal (`access origin="*"`) dan membuka tautan http/https apa pun. | Berkas Cordova dihapus. |
| Rendah | CSS Bootstrap dan gambar dimuat dari pihak ketiga tanpa pemeriksaan integritas. | Semua berkas disajikan sendiri; CSP hanya `'self'`. Tes e2e gagal bila ada permintaan keluar. |

Tidak ada temuan Critical atau High pada kode aplikasi, sebelum maupun sesudah.

## Tes penjaga

- `e2e/app.spec.ts`: tidak ada permintaan ke luar dan tidak ada galat konsol (termasuk pelanggaran CSP) di semua rute.
- `src/app/chemistry/titration.spec.ts`: masukan angka yang tidak sah ditolak.

## Sisa risiko

- `style-src` masih mengizinkan `'unsafe-inline'` karena Angular dan Ionic menyisipkan gaya saat berjalan.
- CSP dipasang lewat tag `meta`; `frame-ancestors` dan header lain harus diatur di tempat hosting.
- Halaman Pengembang menampilkan kontak pribadi penyusun (email, nomor WA, akun media sosial) di repo publik. Isi ini
  dipertahankan karena bagian dari aplikasi; pemilik sebaiknya memastikan penyusun masih setuju.
- `scripts/serve.mjs` hanya untuk pemakaian lokal (terikat ke 127.0.0.1), bukan server produksi.
