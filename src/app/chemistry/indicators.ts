import { equivalenceVolume, Titration, titrantVolumeAtPh } from './titration';

export interface Indicator {
  name: string;
  low: number;
  high: number;
  from: string;
  to: string;
}

/**
 * Trayek pH indikator. Batasnya sedikit berbeda antarbuku; sumber dan perubahan dari isi asli
 * dicatat di docs/CHEMISTRY.md.
 */
export const INDICATORS: readonly Indicator[] = [
  { name: 'Metil hijau', low: 0.2, high: 1.8, from: 'kuning', to: 'biru' },
  { name: 'Timol biru', low: 1.2, high: 2.8, from: 'merah', to: 'kuning' },
  { name: 'Metil orange', low: 3.2, high: 4.4, from: 'merah', to: 'kuning' },
  { name: 'Etil merah', low: 4.0, high: 5.8, from: 'tak berwarna', to: 'merah' },
  { name: 'Metil ungu', low: 4.8, high: 5.4, from: 'ungu', to: 'hijau' },
  { name: 'Bromokresol ungu', low: 5.2, high: 6.8, from: 'kuning', to: 'ungu' },
  { name: 'Bromotimol biru', low: 6.0, high: 7.6, from: 'kuning', to: 'biru' },
  { name: 'Fenol merah', low: 6.4, high: 8.2, from: 'kuning', to: 'merah' },
  { name: 'Lakmus', low: 4.7, high: 8.3, from: 'merah', to: 'biru' },
  { name: 'Kresol merah', low: 7.0, high: 8.8, from: 'kuning', to: 'merah' },
  { name: 'Timol biru', low: 8.0, high: 9.6, from: 'kuning', to: 'biru' },
  { name: 'Fenolftalein', low: 8.2, high: 10.0, from: 'tak berwarna', to: 'merah muda' },
  { name: 'Timolftalein', low: 9.4, high: 10.6, from: 'tak berwarna', to: 'biru' },
  { name: 'Alizarin kuning', low: 10.1, high: 12.0, from: 'kuning', to: 'merah' },
  { name: 'Clayton kuning', low: 12.0, high: 13.0, from: 'kuning', to: 'kuning kecokelatan' },
];

export type Verdict = 'cocok' | 'cukup' | 'tidak';

export interface IndicatorCheck {
  /** Volume titran saat warna mulai dan selesai berubah. */
  startMl: number;
  endMl: number;
  verdict: Verdict;
}

/**
 * Membandingkan volume saat indikator berubah warna dengan volume ekuivalen:
 * seluruh perubahan dalam ±0,5% = cocok, dalam ±2% = cukup, selebihnya tidak cocok.
 */
export function checkIndicator(t: Titration, indicator: Indicator): IndicatorCheck {
  const [first, last] = t.type === 'wb-sa' ? [indicator.high, indicator.low] : [indicator.low, indicator.high];
  const startMl = titrantVolumeAtPh(t, first);
  const endMl = titrantVolumeAtPh(t, last);
  const ve = equivalenceVolume(t);
  const error = Math.max(Math.abs(startMl - ve), Math.abs(endMl - ve)) / ve;
  return { startMl, endMl, verdict: error <= 0.005 ? 'cocok' : error <= 0.02 ? 'cukup' : 'tidak' };
}
