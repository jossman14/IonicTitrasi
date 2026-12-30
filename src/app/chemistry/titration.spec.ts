import { describe, expect, it } from 'vitest';

import { checkIndicator, INDICATORS } from './indicators';
import { parseNumber } from './number';
import { equivalenceVolume, phAt, solveEquivalence, Titration, titrantVolumeAtPh, validate } from './titration';

const saSb: Titration = { type: 'sa-sb', analyteM: 0.1, analyteMl: 25, titrantM: 0.1 };
const waSb: Titration = { ...saSb, type: 'wa-sb', k: 1.8e-5 };
const wbSa: Titration = { ...saSb, type: 'wb-sa', k: 1.8e-5 };

/**
 * OpenStax Chemistry 2e, bab 14.7, Tabel 14.2: 25,00 mL asam 0,100 M dititrasi NaOH 0,100 M.
 * Buku membulatkan di langkah antara, jadi toleransinya 0,015 satuan pH.
 */
const OPENSTAX: [ml: number, hcl: number, acetic: number][] = [
  [0, 1.0, 2.87],
  [5, 1.18, 4.14],
  [10, 1.37, 4.57],
  [15, 1.6, 4.92],
  [20, 1.95, 5.35],
  [22, 2.2, 5.61],
  [24, 2.69, 6.13],
  [24.5, 3.0, 6.44],
  [24.9, 3.7, 7.14],
  [25, 7.0, 8.72],
  [25.1, 10.3, 10.3],
  [25.5, 11.0, 11.0],
  [26, 11.29, 11.29],
  [28, 11.75, 11.75],
  [30, 11.96, 11.96],
  [35, 12.22, 12.22],
  [40, 12.36, 12.36],
  [45, 12.46, 12.46],
  [50, 12.52, 12.52],
];

describe('phAt: tabel buku teks', () => {
  it.each(OPENSTAX)('%s mL NaOH', (ml, hcl, acetic) => {
    expect(Math.abs(phAt(saSb, ml) - hcl)).toBeLessThan(0.015);
    expect(Math.abs(phAt(waSb, ml) - acetic)).toBeLessThan(0.015);
  });
});

describe('phAt: hitungan tangan basa lemah-asam kuat (NH3, Kb 1,8e-5)', () => {
  it('awal: [OH-] = akar(Kb x C) sehingga pH 11,12', () => expect(phAt(wbSa, 0)).toBeCloseTo(11.12, 2));
  it('setengah ekuivalen: pOH = pKb sehingga pH 14 - 4,745 = 9,255', () => expect(phAt(wbSa, 12.5)).toBeCloseTo(9.255, 2));
  it('ekuivalen: hidrolisis NH4+ 0,05 M, pH 5,28', () => expect(phAt(wbSa, 25)).toBeCloseTo(5.28, 2));
  it('lewat ekuivalen: sisa HCl 2,5 mmol dalam 75 mL, pH 1,48', () => expect(phAt(wbSa, 50)).toBeCloseTo(1.48, 2));
});

describe('phAt: batas', () => {
  it('asam kuat 1e-8 M tetap asam (autoionisasi air), bukan pH 8', () => {
    expect(phAt({ ...saSb, analyteM: 1e-8 }, 0)).toBeCloseTo(6.98, 2);
  });
  it('basa lemah 1e-8 M tetap di sisi basa dekat 7', () => {
    const ph = phAt({ ...wbSa, analyteM: 1e-8 }, 0);
    expect(ph).toBeGreaterThan(7);
    expect(ph).toBeLessThan(7.05);
  });
  it('asam lemah 1e-7 M antara 6 dan 7', () => {
    const ph = phAt({ ...waSb, analyteM: 1e-7 }, 0);
    expect(ph).toBeGreaterThan(6.5);
    expect(ph).toBeLessThan(7);
  });
  it('tidak pernah turun saat basa ditambahkan, tidak pernah naik saat asam ditambahkan', () => {
    for (let ml = 0; ml < 50; ml += 0.05) {
      expect(phAt(waSb, ml + 0.05)).toBeGreaterThan(phAt(waSb, ml));
      expect(phAt(wbSa, ml + 0.05)).toBeLessThan(phAt(wbSa, ml));
    }
  });
  it('volume titran adalah kebalikan dari pH', () => {
    for (const t of [saSb, waSb, wbSa]) {
      for (const ml of [1, 12.5, 24.9, 25, 25.1, 40]) {
        expect(titrantVolumeAtPh(t, phAt(t, ml))).toBeCloseTo(ml, 4);
      }
    }
  });
  it('volume ekuivalen = M analit x V analit / M titran', () => {
    expect(equivalenceVolume({ ...saSb, analyteM: 0.2, titrantM: 0.1 })).toBe(50);
  });
});

describe('solveEquivalence: M1 V1 n1 = M2 V2 n2', () => {
  // H2SO4 25 mL dititrasi NaOH 0,1 M sebanyak 30 mL: M = 0,1 x 30 x 1 / (25 x 2) = 0,06 M
  const values = { acidM: 0.06, acidMl: 25, acidN: 2, baseM: 0.1, baseMl: 30, baseN: 1 };
  it.each(['acidM', 'acidMl', 'baseM', 'baseMl'] as const)('mencari %s', (unknown) => {
    expect(solveEquivalence({ ...values, [unknown]: Number.NaN }, unknown)).toBeCloseTo(values[unknown], 10);
  });
});

describe('validate', () => {
  it('menerima contoh wajar', () => expect(validate(waSb)).toEqual([]));
  it.each([
    ['konsentrasi nol', { ...saSb, analyteM: 0 }],
    ['konsentrasi negatif', { ...saSb, titrantM: -1 }],
    ['konsentrasi mustahil', { ...saSb, analyteM: 100 }],
    ['volume kosong', { ...saSb, analyteMl: Number.NaN }],
    ['Ka tidak ada untuk asam lemah', { ...saSb, type: 'wa-sb' as const }],
    ['Ka terlalu besar untuk asam lemah', { ...waSb, k: 10 }],
  ])('menolak %s', (_name, t) => expect(validate(t).length).toBeGreaterThan(0));
});

describe('parseNumber', () => {
  it.each([
    ['0,1', 0.1],
    ['0.1', 0.1],
    [' 25 ', 25],
    ['1,8e-5', 1.8e-5],
    ['1.8E-5', 1.8e-5],
  ])('menerima %j', (text, value) => expect(parseNumber(text)).toBe(value));
  it.each(['', 'abc', '-1', '1,000.5', '1.2.3', '0x10', 'Infinity', '1e999'])('menolak %j', (text) =>
    expect(parseNumber(text)).toBeNaN(),
  );
});

describe('indikator', () => {
  const by = (name: string) => INDICATORS.find((i) => i.name === name)!;
  const verdict = (t: Titration, name: string) => checkIndicator(t, by(name)).verdict;

  it('trayek yang diperbaiki: timol biru pertama merah ke kuning', () => {
    const first = INDICATORS.find((i) => i.name === 'Timol biru' && i.low === 1.2)!;
    expect([first.from, first.to]).toEqual(['merah', 'kuning']);
  });
  it('asam lemah-basa kuat: fenolftalein cocok, metil orange dan bromotimol biru tidak', () => {
    expect(verdict(waSb, 'Fenolftalein')).toBe('cocok');
    expect(verdict(waSb, 'Metil orange')).toBe('tidak');
    expect(verdict(waSb, 'Bromotimol biru')).toBe('tidak');
  });
  it('basa lemah-asam kuat: fenolftalein tidak cocok, metil orange masih dapat dipakai', () => {
    expect(verdict(wbSa, 'Fenolftalein')).toBe('tidak');
    expect(verdict(wbSa, 'Metil orange')).not.toBe('tidak');
  });
  it('asam kuat-basa kuat 0,1 M: bromotimol biru dan fenolftalein cocok', () => {
    expect(verdict(saSb, 'Bromotimol biru')).toBe('cocok');
    expect(verdict(saSb, 'Fenolftalein')).toBe('cocok');
  });
  it('larutan sangat encer: tidak ada indikator yang cocok', () => {
    const dilute: Titration = { ...saSb, analyteM: 1e-6, titrantM: 1e-6 };
    expect(INDICATORS.every((i) => checkIndicator(dilute, i).verdict === 'tidak')).toBe(true);
  });
});
