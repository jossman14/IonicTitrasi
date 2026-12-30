const NUMBER = /^(\d+([.,]\d*)?|[.,]\d+)(e[+-]?\d+)?$/i;

/** Angka tidak negatif dengan koma atau titik desimal. Masukan lain menghasilkan NaN. */
export function parseNumber(text: string): number {
  const trimmed = text.trim();
  if (!NUMBER.test(trimmed)) return Number.NaN;
  const value = Number(trimmed.replace(',', '.'));
  return Number.isFinite(value) ? value : Number.NaN;
}

/** Format Indonesia (koma desimal) dengan angka penting secukupnya. */
export function formatNumber(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '-';
  return new Intl.NumberFormat('id-ID', { maximumSignificantDigits: digits }).format(value);
}

export function formatFixed(value: number, decimals = 2): string {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}
