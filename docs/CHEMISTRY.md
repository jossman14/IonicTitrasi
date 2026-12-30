# Kimia: model, pemeriksaan, dan koreksi materi

Berkas ini untuk ditinjau pemilik materi.

## Model perhitungan

- Kalkulator: `M asam × V asam × n asam = M basa × V basa × n basa`.
- pH dan kurva (asam/basa monoprotik, 25 °C, Kw = 1e-14): diselesaikan dari neraca muatan lengkap, termasuk ion dari air.
  - Asam kuat + basa kuat: `[H+] + cb − Kw/[H+] − ca = 0`
  - Asam lemah + basa kuat: `[H+] + cb − Kw/[H+] − ca·Ka/(Ka+[H+]) = 0`
  - Basa lemah + asam kuat: `[H+] + cb·[H+]/([H+]+Kw/Kb) − Kw/[H+] − ct = 0`
- Batas model: larutan ideal (aktivitas diabaikan), sehingga pH larutan pekat hanya perkiraan. Poliprotik tidak digambar kurvanya.
- Indikator: "cocok" bila seluruh perubahan warna terjadi dalam ±0,5% dari volume ekuivalen, "masih bisa dipakai" dalam ±2%,
  selebihnya "tidak cocok". Ambang ini pilihan aplikasi, bukan standar baku.

## Uji (`src/app/chemistry/titration.spec.ts`)

- 19 volume dari Tabel 14.2 OpenStax *Chemistry 2e* (HCl dan CH₃COOH 0,100 M, NaOH 0,100 M), toleransi 0,015.
- NH₃ 0,1 M dengan HCl 0,1 M, hitungan tangan: pH awal 11,12; setengah ekuivalen 9,255; ekuivalen 5,28; kelebihan 25 mL 1,48.
- Larutan sangat encer (HCl 1e-8 M → pH 6,98, bukan 8), kemonotonan, dan masukan tidak masuk akal.

## Koreksi isi asli (sudah diterapkan, mohon diperiksa)

| Halaman | Semula | Menjadi | Alasan |
| --- | --- | --- | --- |
| Indikator Asam Basa | Timol biru 1,2-2,8: kuning-biru | merah-kuning | Perubahan pertama timol biru adalah merah ke kuning; kuning ke biru terjadi di 8,0-9,6. |
| Indikator Asam Basa | Claiton kuning tanpa trayek pH | Clayton kuning 12,0-13,0 | Kolom trayek hilang (nama warna berada di kolom pH). |
| Indikator Asam Basa | "Gresol merah", "KTak berwarna" | "Kresol merah", "tak berwarna" | Salah ketik. |
| Titik Ekuivalen | `HIn ⇌ H+ + In` | `HIn ⇌ H+ + In−` | Muatan ion indikator hilang. |
| Titik Ekuivalen | "Titik ekuivalen dapat ditentukan dengan indikator" | "dapat diperkirakan" | Indikator menunjukkan titik akhir, bukan titik ekuivalen. |
| Titik Ekuivalen | "video belum tak tambahin :D" | dihapus | Catatan sementara penyusun. |
| Indikator Alami | Kunyit disebut dalam konteks antosianin | Kunyit mengandung kurkumin | Pigmen kunyit bukan antosianin. |
| Indikator Alami | "Hampir semua bahan alam mengandung flavonoid" | "Banyak bahan alam" | Terlalu umum. |
| Indikator Alami | "tidak dapat menentukan pH dan pOH" | "... secara tepat" | Ekstrak seperti kol merah dapat memperkirakan pH. |
| Indikator Buatan | Judul isi "Indikator Alami" | "Indikator Buatan" | Salah judul. |
| Indikator Buatan | "Indikator buatan, yaitu kertas lakmus dan pH meter" | fenolftalein, metil orange, bromotimol biru; lakmus dijelaskan sebagai zat warna alami; pH meter sebagai alat ukur | pH meter bukan indikator; lakmus berasal dari lumut kerak. |
| IPK 3.13.3 | "titik akhir basa" | "titik akhir titrasi" | Salah kata. |
| KD 4.13 | "meyajikan" | "menyajikan" | Salah ketik. |

## Dibiarkan, tetapi perlu keputusan pemilik

- Batas trayek yang berbeda antarsumber: metil orange 3,2-4,4 (sebagian sumber 3,1), fenol merah 6,4-8,2 (6,4-8,0),
  lakmus 4,7-8,3 (4,5-8,3), kresol merah 7,0-8,8 (7,2-8,8), fenolftalein 8,2-10,0 (8,3-10,0).
- Trayek metil hijau (0,2-1,8) dan etil merah (4,0-5,8) dipertahankan dari isi asli; keduanya tidak ditemukan di sumber daring
  yang diperiksa. Cocokkan dengan buku pegangan.
- Sitasi "Purba et al, 2017", "Davis et al, 2006", "Supardi et al, 2014", dan "Brady et al, 2015" tidak disertai daftar
  pustaka di repo.
- Soal uji pemahaman (`src/app/uji/quiz.ts`), halaman praktikum, penjelasan tiap jenis kurva, dan beberapa kalimat
  penghubung adalah teks baru yang disusun dari materi aplikasi dan
  prosedur laboratorium umum. Guru perlu meninjaunya sebelum dipakai di kelas.

## Gambar

- Enam gambar materi dulu ditautkan ke `cdn.imgpaste.net`, host yang sudah tidak ada. Penggantinya SVG buatan sendiri di
  `src/assets/img/`. Gambar bersifat skematis; mohon guru memeriksanya, terutama warna berikut:
  - Kunyit: kuning (asam), merah kecokelatan (basa). Bunga sepatu: merah, hijau. Kol merah: merah muda, hijau. Warna
    ekstrak bergantung pada pH persis dan cara ekstraksi. Hydrangea tidak digambar karena yang lazim diketahui adalah
    warna bunganya mengikuti pH tanah, bukan warna ekstraknya.
  - Indikator universal: urutan merah (pH 0-2), jingga (3-5), kuning (6), hijau (7), biru (8-11), ungu (12-14). Nuansanya
    berbeda antarmerek; cocokkan dengan bagan pada kemasan yang dipakai di kelas.
  - Label cuka "asam asetat 4%" adalah contoh, mengikuti praktikum.
- Halaman Pengembang menautkan ilustrasi dari `i.pinimg.com` (Pinterest). Pembuat dan lisensinya tidak diketahui, sehingga
  tidak disalin ke repo; diganti inisial.
- `src/assets/icon/*` dan `resources/*.png`: ikon buatan sendiri (tetes titran di atas labu erlenmeyer berisi larutan merah muda).
