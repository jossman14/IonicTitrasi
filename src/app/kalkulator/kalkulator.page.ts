import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

import { formatNumber, parseNumber } from '../chemistry/number';
import { EquivalenceValues, LIMITS, solveEquivalence, Unknown } from '../chemistry/titration';
import { TitrationLabComponent } from '../lab/titration-lab.component';
import { PageComponent } from '../page.component';

type Field = Unknown | 'acidN' | 'baseN';

const FIELDS: { key: Unknown; label: string; unit: 'M' | 'mL' }[] = [
  { key: 'acidM', label: 'Molaritas asam', unit: 'M' },
  { key: 'acidMl', label: 'Volume asam', unit: 'mL' },
  { key: 'baseM', label: 'Molaritas basa', unit: 'M' },
  { key: 'baseMl', label: 'Volume basa', unit: 'mL' },
];

/** Contoh: 25 mL H2SO4 tepat dinetralkan 30 mL NaOH 0,1 M. */
const EXAMPLE: Record<Field, string> = { acidM: '', acidMl: '25', acidN: '2', baseM: '0,1', baseMl: '30', baseN: '1' };
const EMPTY: Record<Field, string> = { acidM: '', acidMl: '', acidN: '1', baseM: '', baseMl: '', baseN: '1' };

@Component({
  selector: 'app-kalkulator',
  imports: [PageComponent, TitrationLabComponent],
  templateUrl: './kalkulator.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KalkulatorPage {
  readonly fields = FIELDS;
  readonly unknown = signal<Unknown>('acidM');
  readonly raw = signal<Record<Field, string>>(EMPTY);

  readonly inputs = computed(() =>
    FIELDS.filter((f) => f.key !== this.unknown()).map((f) => {
      const text = this.raw()[f.key];
      const value = parseNumber(text);
      const max = f.unit === 'M' ? LIMITS.maxM : LIMITS.maxMl;
      const min = f.unit === 'M' ? LIMITS.minM : LIMITS.minMl;
      let error = '';
      if (text.trim() && !(value >= min && value <= max)) {
        error = f.unit === 'M' ? 'Isi angka antara 1e-8 dan 20 M.' : 'Isi angka antara 0,01 dan 10.000 mL.';
      }
      return { ...f, text, value, error };
    }),
  );

  readonly result = computed(() => {
    const inputs = this.inputs();
    if (inputs.some((i) => i.error || Number.isNaN(i.value))) return null;
    const raw = this.raw();
    const values = {
      acidN: Number(raw.acidN),
      baseN: Number(raw.baseN),
      ...Object.fromEntries(inputs.map((i) => [i.key, i.value])),
    } as EquivalenceValues;
    const unknown = this.unknown();
    const value = solveEquivalence(values, unknown);
    const field = FIELDS.find((f) => f.key === unknown)!;
    const shown = { ...values, [unknown]: value };
    const side = (m: number, ml: number, n: number) => `${formatNumber(m)} M × ${formatNumber(ml)} mL × ${n}`;
    return {
      label: field.label,
      unit: field.unit,
      value: formatNumber(value),
      acid: side(shown.acidM, shown.acidMl, shown.acidN),
      base: side(shown.baseM, shown.baseMl, shown.baseN),
      implausible: value > (field.unit === 'M' ? LIMITS.maxM : LIMITS.maxMl),
    };
  });

  text(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }

  set(field: Field, event: Event): void {
    const value = this.text(event);
    this.raw.update((raw) => ({ ...raw, [field]: value }));
  }

  chooseUnknown(event: Event): void {
    this.unknown.set(this.text(event) as Unknown);
  }

  fillExample(): void {
    this.unknown.set('acidM');
    this.raw.set(EXAMPLE);
  }

  clear(): void {
    this.raw.set(EMPTY);
  }
}
