import { ChangeDetectionStrategy, Component, computed, model, signal } from '@angular/core';

import { checkIndicator, INDICATORS } from '../chemistry/indicators';
import { formatFixed, formatNumber, parseNumber } from '../chemistry/number';
import { equivalenceVolume, phAt, Titration, TitrationType, validate } from '../chemistry/titration';

export const TYPES: { value: TitrationType; label: string; analyte: string; titrant: string }[] = [
  { value: 'sa-sb', label: 'Asam kuat dengan basa kuat', analyte: 'asam kuat (mis. HCl)', titrant: 'NaOH' },
  { value: 'wa-sb', label: 'Asam lemah dengan basa kuat', analyte: 'asam lemah (mis. CH3COOH)', titrant: 'NaOH' },
  { value: 'wb-sa', label: 'Basa lemah dengan asam kuat', analyte: 'basa lemah (mis. NH3)', titrant: 'HCl' },
];

const SWATCH: Record<string, string> = {
  'tak berwarna': 'transparent',
  merah: '#c9302c',
  'merah muda': '#e0569b',
  kuning: '#f2c230',
  biru: '#2563c9',
  hijau: '#2f8f4e',
  ungu: '#7446ab',
  'kuning kecokelatan': '#a8741a',
};

@Component({
  selector: 'app-titration-lab',
  templateUrl: './titration-lab.component.html',
  styleUrl: './titration-lab.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TitrationLabComponent {
  private static instances = 0;
  /** Unik, karena halaman kalkulator dan kurva bisa sama-sama ada di tumpukan Ionic. */
  readonly titleId = `chart-title-${TitrationLabComponent.instances++}`;

  readonly type = model<TitrationType>('sa-sb');

  readonly types = TYPES;
  readonly indicators = INDICATORS;
  readonly fixed = formatFixed;
  readonly num = formatNumber;

  readonly analyteM = signal('0,1');
  readonly analyteMl = signal('25');
  readonly titrantM = signal('0,1');
  readonly k = signal('1,8e-5');
  readonly indicatorIndex = signal(INDICATORS.findIndex((i) => i.name === 'Fenolftalein'));
  /** Posisi penggeser sebagai kelipatan volume ekuivalen (0 sampai 2). */
  readonly progress = signal(0);

  readonly info = computed(() => TYPES.find((t) => t.value === this.type())!);
  readonly titration = computed<Titration>(() => ({
    type: this.type(),
    analyteM: parseNumber(this.analyteM()),
    analyteMl: parseNumber(this.analyteMl()),
    titrantM: parseNumber(this.titrantM()),
    k: parseNumber(this.k()),
  }));
  readonly errors = computed(() => validate(this.titration()));

  readonly result = computed(() => {
    if (this.errors().length) return null;
    const t = this.titration();
    const ve = equivalenceVolume(t);
    const added = this.progress() * ve;
    const ph = phAt(t, added);
    return { t, ve, added, ph, phEquivalence: phAt(t, ve), region: this.region(this.progress()) };
  });

  readonly indicator = computed(() => this.indicators[this.indicatorIndex()]);

  readonly indicatorCheck = computed(() => {
    const result = this.result();
    return result && checkIndicator(result.t, this.indicator());
  });

  readonly solution = computed(() => {
    const ph = this.result()?.ph;
    const { low, high, from, to } = this.indicator();
    if (ph === undefined) return null;
    if (ph <= low) return { name: from, color: SWATCH[from] };
    if (ph >= high) return { name: to, color: SWATCH[to] };
    const share = Math.round(((ph - low) / (high - low)) * 100);
    return { name: `peralihan ${from} ke ${to}`, color: `color-mix(in srgb, ${SWATCH[to]} ${share}%, ${SWATCH[from]})` };
  });

  /** Kurva dalam koordinat 0..100 (x: 0..2 Ve, y: pH -1..15). */
  readonly chart = computed(() => {
    const result = this.result();
    if (!result) return null;
    const { t, ve } = result;
    const progress = this.progress();
    const fractions = new Set<number>([progress]);
    for (let i = 0; i <= 160; i++) fractions.add(i / 80);
    // Titik rapat di sekitar ekuivalen supaya lonjakan pH tergambar tajam.
    for (const d of [0.0001, 0.0003, 0.001, 0.002, 0.004, 0.008]) fractions.add(1 - d).add(1 + d);
    const x = (fraction: number) => fraction * 50;
    const y = (ph: number) => ((15 - ph) / 16) * 100;
    const points = [...fractions]
      .sort((a, b) => a - b)
      .map((f) => `${x(f).toFixed(3)},${y(phAt(t, f * ve)).toFixed(3)}`)
      .join(' ');
    const { low, high } = this.indicator();
    return {
      points,
      grid: [0, 2, 4, 6, 8, 10, 12, 14].map((ph) => ({ ph, y: y(ph) })),
      ticks: [0, 0.5, 1, 1.5, 2].map((f) => ({ x: x(f), label: formatNumber(f * ve, 3) })),
      band: { y: y(high), height: y(low) - y(high) },
      cursor: { x: x(progress), y: y(result.ph) },
      equivalence: { x: x(1), y: y(result.phEquivalence) },
    };
  });

  /** Tabel pendamping grafik: nilai yang sama dalam bentuk teks. */
  readonly table = computed(() => {
    const result = this.result();
    if (!result) return [];
    return [0, 0.25, 0.5, 0.75, 0.9, 0.99, 1, 1.01, 1.1, 1.5, 2].map((f) => ({
      ml: f * result.ve,
      ph: phAt(result.t, f * result.ve),
    }));
  });

  private region(progress: number): string {
    if (progress === 0) return 'Sebelum titran ditambahkan';
    if (Math.abs(progress - 1) < 1e-9) return 'Tepat di titik ekuivalen';
    return progress < 1 ? 'Sebelum titik ekuivalen' : 'Sesudah titik ekuivalen';
  }

  text(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }

  setType(event: Event): void {
    const type = this.text(event) as TitrationType;
    this.type.set(type);
  }
}
