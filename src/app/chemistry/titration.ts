/**
 * Titrasi asam-basa monoprotik pada 25 °C.
 *
 * pH dihitung dari neraca muatan lengkap (termasuk autoionisasi air), sehingga satu rumus
 * berlaku untuk sebelum, tepat, dan sesudah titik ekuivalen, juga untuk larutan sangat encer.
 * Aktivitas ion diabaikan (larutan dianggap ideal).
 */
export const KW = 1e-14;

export type TitrationType = 'sa-sb' | 'wa-sb' | 'wb-sa';

export interface Titration {
  type: TitrationType;
  /** Larutan di erlenmeyer (dicari konsentrasinya). */
  analyteM: number;
  analyteMl: number;
  /** Larutan standar di buret. */
  titrantM: number;
  /** Ka asam lemah atau Kb basa lemah. */
  k?: number;
}

export const LIMITS = { minM: 1e-8, maxM: 20, minMl: 0.01, maxMl: 10000, minK: 1e-12, maxK: 0.1 };

export function validate(t: Titration): string[] {
  const errors: string[] = [];
  const within = (value: number, min: number, max: number) => value >= min && value <= max;
  if (!within(t.analyteM, LIMITS.minM, LIMITS.maxM)) errors.push('Konsentrasi analit harus antara 1e-8 dan 20 M.');
  if (!within(t.titrantM, LIMITS.minM, LIMITS.maxM)) errors.push('Konsentrasi titran harus antara 1e-8 dan 20 M.');
  if (!within(t.analyteMl, LIMITS.minMl, LIMITS.maxMl)) errors.push('Volume analit harus antara 0,01 dan 10.000 mL.');
  if (t.type !== 'sa-sb' && !within(t.k ?? Number.NaN, LIMITS.minK, LIMITS.maxK)) {
    errors.push(`${t.type === 'wa-sb' ? 'Ka' : 'Kb'} harus antara 1e-12 dan 0,1.`);
  }
  return errors;
}

export function equivalenceVolume(t: Titration): number {
  return (t.analyteM * t.analyteMl) / t.titrantM;
}

/**
 * Fraksi analit yang terion pada [H+] = h: 1 untuk asam kuat, Ka/(Ka+h) untuk asam lemah,
 * h/(h+Kw/Kb) untuk basa lemah (bagian yang sudah menjadi asam konjugasi).
 */
function ionised(t: Titration, h: number): number {
  if (t.type === 'sa-sb') return 1;
  const k = t.k!;
  return t.type === 'wa-sb' ? k / (k + h) : h / (h + KW / k);
}

/** Muatan positif dikurangi negatif; naik terhadap h, nol pada pH larutan. */
function chargeBalance(t: Titration, titrantMl: number, h: number): number {
  const total = t.analyteMl + titrantMl;
  const analyte = ((t.analyteM * t.analyteMl) / total) * ionised(t, h);
  const titrant = (t.titrantM * titrantMl) / total;
  const water = h - KW / h;
  return t.type === 'wb-sa' ? water + analyte - titrant : water + titrant - analyte;
}

export function phAt(t: Titration, titrantMl: number): number {
  // Biseksi pada skala pH: rentang -2..16 mencakup semua masukan yang lolos validate().
  let low = -2;
  let high = 16;
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (chargeBalance(t, titrantMl, 10 ** -mid) > 0) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

/**
 * Volume titran yang membuat larutan mencapai pH tertentu (penyelesaian langsung neraca muatan).
 * Negatif berarti pH itu sudah terlewati sebelum titrasi; Infinity berarti tidak pernah tercapai.
 */
export function titrantVolumeAtPh(t: Titration, ph: number): number {
  const h = 10 ** -ph;
  const water = h - KW / h;
  const analyte = t.analyteM * ionised(t, h);
  const sign = t.type === 'wb-sa' ? -1 : 1;
  const numerator = t.analyteMl * (analyte - sign * water);
  const denominator = t.titrantM + sign * water;
  return denominator > 0 ? numerator / denominator : Number.POSITIVE_INFINITY;
}

export interface EquivalenceValues {
  acidM: number;
  acidMl: number;
  acidN: number;
  baseM: number;
  baseMl: number;
  baseN: number;
}

export type Unknown = 'acidM' | 'acidMl' | 'baseM' | 'baseMl';

/** M asam x V asam x n asam = M basa x V basa x n basa. */
export function solveEquivalence(v: EquivalenceValues, unknown: Unknown): number {
  const acid = v.acidM * v.acidMl * v.acidN;
  const base = v.baseM * v.baseMl * v.baseN;
  switch (unknown) {
    case 'acidM':
      return base / (v.acidMl * v.acidN);
    case 'acidMl':
      return base / (v.acidM * v.acidN);
    case 'baseM':
      return acid / (v.baseMl * v.baseN);
    case 'baseMl':
      return acid / (v.baseM * v.baseN);
  }
}
