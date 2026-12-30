import { describe, expect, it } from 'vitest';

import { formatFixed } from '../chemistry/number';
import { phAt, solveEquivalence, Titration } from '../chemistry/titration';
import { QUESTIONS } from './quiz';

const correct = (start: string) => {
  const q = QUESTIONS.find((item) => item.question.startsWith(start))!;
  return q.options[q.answer];
};
const molar = (value: number) => `${formatFixed(value, 3)} M`;

describe('soal uji pemahaman', () => {
  it('setiap soal punya kunci yang sah, pilihan unik, dan pembahasan', () => {
    for (const q of QUESTIONS) {
      expect(q.options[q.answer]).toBeDefined();
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.explanation.length).toBeGreaterThan(20);
    }
  });

  it('kunci soal hitungan cocok dengan perhitungan', () => {
    const base = { acidM: 0, baseM: 0.1, baseN: 1 };
    expect(correct('20 mL larutan HCl')).toBe(
      molar(solveEquivalence({ ...base, acidMl: 20, acidN: 1, baseMl: 25 }, 'acidM')),
    );
    expect(correct('25 mL larutan H₂SO₄')).toBe(
      molar(solveEquivalence({ ...base, acidMl: 25, acidN: 2, baseMl: 30 }, 'acidM')),
    );
    const hcl: Titration = { type: 'sa-sb', analyteM: 0.1, analyteMl: 25, titrantM: 0.1 };
    expect(correct('25 mL HCl')).toBe(formatFixed(phAt(hcl, 12.5)));
  });
});
