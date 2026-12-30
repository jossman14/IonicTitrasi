import { Routes } from '@angular/router';

const title = (name: string) => `${name} · Chemistry is Fun`;

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Chemistry is Fun',
    loadComponent: () => import('./main-menu/main-menu.page').then((m) => m.MainMenuPage),
  },
  { path: 'kd', title: title('Kompetensi Dasar'), loadComponent: () => import('./kd/kd.page').then((m) => m.KdPage) },
  { path: 'ipk', title: title('Indikator Pencapaian'), loadComponent: () => import('./ipk/ipk.page').then((m) => m.IpkPage) },
  { path: 'materi', title: title('Materi'), loadComponent: () => import('./materi/materi.page').then((m) => m.MateriPage) },
  {
    path: 'materi/pengenalan',
    title: title('Pengenalan'),
    loadComponent: () => import('./materi/pengenalan/pengenalan.page').then((m) => m.PengenalanPage),
  },
  {
    path: 'materi/titrasi',
    title: title('Titrasi'),
    loadComponent: () => import('./materi/titrasi/titrasi.page').then((m) => m.TitrasiPage),
  },
  {
    path: 'materi/titik-ekuivalen',
    title: title('Titik Ekuivalen'),
    loadComponent: () => import('./materi/titik-ekuivalen/titik-ekuivalen.page').then((m) => m.TitikEkuivalenPage),
  },
  {
    path: 'materi/indikator-as-ba',
    title: title('Indikator Asam Basa'),
    loadComponent: () => import('./materi/indikator-as-ba/indikator-as-ba.page').then((m) => m.IndikatorAsBaPage),
  },
  {
    path: 'materi/indikator-alami',
    title: title('Indikator Alami'),
    loadComponent: () => import('./materi/indikator-alami/indikator-alami.page').then((m) => m.IndikatorAlamiPage),
  },
  {
    path: 'materi/indikator-buatan',
    title: title('Indikator Buatan'),
    loadComponent: () => import('./materi/indikator-buatan/indikator-buatan.page').then((m) => m.IndikatorBuatanPage),
  },
  {
    path: 'materi/kurva-titrasi',
    title: title('Kurva Titrasi'),
    loadComponent: () => import('./materi/kurva-titrasi/kurva-titrasi.page').then((m) => m.KurvaTitrasiPage),
  },
  {
    path: 'materi/praktikum',
    title: title('Praktikum'),
    loadComponent: () => import('./materi/praktikum/praktikum.page').then((m) => m.PraktikumPage),
  },
  {
    path: 'materi/video',
    title: title('Video'),
    loadComponent: () => import('./materi/video/video.page').then((m) => m.VideoPage),
  },
  { path: 'uji', title: title('Uji Pemahaman'), loadComponent: () => import('./uji/uji.page').then((m) => m.UjiPage) },
  {
    path: 'kalkulator',
    title: title('Kalkulator'),
    loadComponent: () => import('./kalkulator/kalkulator.page').then((m) => m.KalkulatorPage),
  },
  {
    path: 'pengembang',
    title: title('Pengembang'),
    loadComponent: () => import('./pengembang/pengembang.page').then((m) => m.PengembangPage),
  },
  // Alamat lama "/folder/..." (sisa templat Ionic) dan alamat tak dikenal kembali ke beranda.
  { path: '**', redirectTo: '' },
];
