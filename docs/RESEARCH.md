# Riset pembanding

33 repo GitHub, dilihat 30 Desember 2026 lewat GitHub API (metadata dan isi berkas). Tidak ada kode yang disalin dari repo mana pun.

| Repo | Lisensi | Yang dibaca dan ditemukan | Keputusan |
| --- | --- | --- | --- |
| [jkelowitt/t-builder](https://github.com/jkelowitt/t-builder) | MIT | `titration_class.py`: menghitung fraksi alfa tiap spesi pada deret pH lalu menurunkan volume titran; pKw bergantung suhu. | Ide saja: pendekatan "volume sebagai fungsi pH" dipakai untuk menilai indikator (ditulis sendiri). Suhu tidak diperlukan di SMA. |
| [pgiraldi/titration-curve](https://github.com/pgiraldi/titration-curve) | MIT | `src/titration.py` fungsi `titrate`: dari deret pH menghitung fraksi titrasi phi, nilai di luar rentang dibuang (NaN). | Ide saja: kebalikan analitik yang sama, diuji bolak-balik terhadap `phAt`. |
| [dtharvey/titrationCurves](https://github.com/dtharvey/titrationCurves) | tanpa lisensi | `R/sa_sb.R`: kurva asam kuat-basa kuat dengan pKw sebagai parameter, sumbu volume sampai 1,5 kali Veq. | Ide saja: sumbu kami sampai 2 kali Veq agar daerah kelebihan titran terlihat. |
| [Pyxidatol-C/TitrationCuRve](https://github.com/Pyxidatol-C/TitrationCuRve) | tanpa lisensi | `app.R`: aplikasi Shiny dengan masukan numerik termasuk pengali Kw. | Tidak dipakai: terlalu banyak parameter untuk siswa. |
| [Sthakur27/Acid-Base-Titration](https://github.com/Sthakur27/Acid-Base-Titration) | tanpa lisensi | `titration.py`: program tanya-jawab di terminal; bercabang menurut kuat/lemah sebelum menghitung. | Tidak dipakai: kami pakai satu neraca muatan tanpa cabang wilayah. |
| [staadecker/Titration-Model](https://github.com/staadecker/Titration-Model) | MIT | `titration_lab.py`: grafik skala symlog untuk konsentrasi spesi. | Tidak dipakai: grafik konsentrasi di luar KD 3.13. |
| [AlexanderSouthan/pyTitration](https://github.com/AlexanderSouthan/pyTitration) | MIT | `src/pyTitration/titration.py`: `calc_ph` menyelesaikan persamaan muatan pada rentang pH 0-16, berlaku untuk campuran apa pun. | Ide dipakai: satu persamaan muatan; kami memakai biseksi pada pH -2..16. |
| [hehuasjtu1/Solution-Calculator](https://github.com/hehuasjtu1/Solution-Calculator) | GPL-3.0 | README: kalkulator kesetimbangan dengan koreksi aktivitas Davies/SIT. | Ide saja (GPL): aktivitas tidak dimodelkan, dan batas ini ditulis di antarmuka. |
| [loendtheory-ux/titration-simulator](https://github.com/loendtheory-ux/titration-simulator) | MIT | `index.html`: rumus terpisah per wilayah (`calculateStrongStrong`), Chart.js dimuat dari CDN. | Tidak dipakai: CDN mematikan mode luring; rumus per wilayah salah untuk larutan sangat encer. |
| [vedd2254/Automatic-Titration-Simulator](https://github.com/vedd2254/Automatic-Titration-Simulator) | tanpa lisensi | `index.html`: titrasi kompleksometri EDTA dengan penjelasan mengapa indikator gagal pada pH keliru. | Ide saja: alasan "cocok/tidak cocok" ditampilkan bersama angka. |
| [paritonlang2002-cell/titration-simulator](https://github.com/paritonlang2002-cell/titration-simulator) | tanpa lisensi | `Titration Simulator.html`: contoh warna larutan (swatch) yang berubah mengikuti bromotimol biru. | Ide saja: bentuk labu berwarna mengikuti indikator terpilih. |
| [MicheleBonus/titration_simulator](https://github.com/MicheleBonus/titration_simulator) | tanpa lisensi | `index.html`: pilihan indikator dengan `aria-live`; perlu pesan khusus saat Plotly dari CDN gagal dimuat. | Ide saja: grafik SVG sendiri tanpa pustaka atau CDN. |
| [andrewtong0/TitrationSimulator](https://github.com/andrewtong0/TitrationSimulator) | tanpa lisensi | README: permainan menahan tombol untuk meneteskan titran. | Tidak dipakai: permainan di luar lingkup. |
| [damireo/Titration-Simulator](https://github.com/damireo/Titration-Simulator) | tanpa lisensi | `TitrationSim.cs`: tabel skenario contoh dengan n.M.V, termasuk cuka dan asam oksalat. | Ide saja: praktikum cuka dan contoh n=2. |
| [dalevens/OpenTitration](https://github.com/dalevens/OpenTitration) | CC0-1.0 | README: pernah ada galat konsentrasi yang terisi nilai pH ekuivalen. | Ide saja: tiap keluaran kalkulator diuji terpisah. |
| [daniilS/Musketeer](https://github.com/daniilS/Musketeer) | MIT | README: pencocokan konstanta kesetimbangan dari data titrasi percobaan. | Tidak dipakai: analisis data riset, bukan SMA. |
| [qweersq/ArTitrationApps](https://github.com/qweersq/ArTitrationApps) | tanpa lisensi | `index.html`: petunjuk berurutan untuk simulasi AR titrasi berbahasa Indonesia. | Tidak dipakai: AR butuh kamera dan penanda. |
| [SuryaAWS/pHTitrasi](https://github.com/SuryaAWS/pHTitrasi) | tanpa lisensi | `Unit1.pas`: pH = -log dari sisa asam/basa, per wilayah. | Tidak dipakai: tidak memperhitungkan air. |
| [phetsims/ph-scale](https://github.com/phetsims/ph-scale) | tanpa lisensi terbaca | README: repo tidak lagi dipelihara, kode dipindah ke monorepo yang belum publik. | Tidak dipakai; tidak ada kode atau gambar PhET yang disalin. |
| [phetsims/acid-base-solutions](https://github.com/phetsims/acid-base-solutions) | tanpa lisensi terbaca | README: sama seperti di atas. | Tidak dipakai. |
| [ionic-team/ionic-framework](https://github.com/ionic-team/ionic-framework) | MIT | `core/src/css/palettes/dark.system.scss`: palet gelap diterapkan pada `:root.md`. | Dipakai: palet bawaan; warna sendiri menimpa dengan `:root.md`. |
| [ionic-team/starters](https://github.com/ionic-team/starters) | MIT | `angular-standalone/base`: `provideIonicAngular`, builder `@angular/build:application`, keluaran `www`. | Dipakai: susunan proyek. |
| [ionic-team/capacitor](https://github.com/ionic-team/capacitor) | MIT | `cli/src/declarations.ts`: `appId`, `appName`, `webDir`. | Dipakai: `capacitor.config.json` minimal. |
| [ionic-team/ionic-pwa-toolkit](https://github.com/ionic-team/ionic-pwa-toolkit) | MIT | readme: service worker dan manifest sebagai syarat dasar PWA; berbasis Stencil, terakhir diubah 2022. | Tidak dipakai: bukan Angular. |
| [ionicthemes/ionic-pwa](https://github.com/ionicthemes/ionic-pwa) | MIT | `ngsw-config.json`: cangkang aplikasi `prefetch`, aset `lazy`. | Tidak dipakai untuk aset: semua `prefetch` agar luring setelah kunjungan pertama. |
| [angular/angular](https://github.com/angular/angular) | MIT | `adev/.../service-workers/config.md` dan `devops.md`: arti `installMode`, versi ditentukan hash di `ngsw.json`. | Dipakai: `ngsw-config.json`; tes luring membaca `hashTable`. |
| [angular-university/angular-pwa-course](https://github.com/angular-university/angular-pwa-course) | MIT | `manifest-sample.json`: `start_url` menunjuk localhost dan `theme_color` transparan. | Tidak dipakai (contoh yang dihindari). |
| [ganatan/angular-pwa](https://github.com/ganatan/angular-pwa) | MIT | `ngsw-config.json` dan `public/manifest.webmanifest` untuk Angular versi terkini; ikon `maskable any`. | Ide saja: `maskable` baru dipasang setelah ikon dibuat dengan bidang aman. |
| [jvitor83/angular-pwa-seed](https://github.com/jvitor83/angular-pwa-seed) | MIT | README: satu basis kode untuk PWA, Cordova, dan Electron; tidak diubah sejak 2018. | Tidak dipakai. |
| [avatsaev/angular-contacts-app-example](https://github.com/avatsaev/angular-contacts-app-example) | MIT | README: PWA dengan NgRx dan server NestJS. | Tidak dipakai: aplikasi ini tanpa server dan tanpa store. |
| [MuzaPro/Organic-Chemistry-Quiz-JS](https://github.com/MuzaPro/Organic-Chemistry-Quiz-JS) | MIT | README: tiap jawaban salah punya penjelasan `whyNot`. | Ide saja: pembahasan tampil setelah setiap soal. |
| [dequelabs/axe-core-npm](https://github.com/dequelabs/axe-core-npm) | MPL-2.0 | `packages/playwright/README.md`: `new AxeBuilder({ page }).analyze()`. | Dipakai sebagai dependensi tes. |
| [angular-eslint/angular-eslint](https://github.com/angular-eslint/angular-eslint) | MIT | README: konfigurasi flat `eslint.config.js`. | Dipakai pengganti TSLint. |

## Rujukan kimia

- OpenStax, *Chemistry 2e*, bab 14.7 (CC BY 4.0): tabel pH titrasi, dipakai sebagai nilai uji. <https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations>
- Wikipedia, "pH indicator" dan "Titan yellow": trayek indikator. <https://en.wikipedia.org/wiki/PH_indicator>
