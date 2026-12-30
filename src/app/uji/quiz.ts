export interface Question {
  question: string;
  options: string[];
  /** Indeks jawaban benar pada `options`. */
  answer: number;
  explanation: string;
}

export const QUESTIONS: readonly Question[] = [
  {
    question: 'Tujuan titrasi asam basa adalah ...',
    options: [
      'menentukan konsentrasi larutan asam atau basa dengan larutan standar',
      'memisahkan asam dari basa',
      'menguapkan pelarut sampai tersisa garam',
      'menaikkan suhu larutan agar reaksi lebih cepat',
    ],
    answer: 0,
    explanation:
      'Larutan standar yang konsentrasinya diketahui direaksikan dengan larutan yang diperiksa, lalu konsentrasinya dihitung dari volume yang terpakai.',
  },
  {
    question: 'Pada titik ekuivalen titrasi asam basa ...',
    options: [
      'volume asam selalu sama dengan volume basa',
      'mol ekuivalen asam sama dengan mol ekuivalen basa',
      'pH larutan selalu 7',
      'indikator habis bereaksi',
    ],
    answer: 1,
    explanation:
      'Berlaku n × M × V asam = n × M × V basa. pH di titik ekuivalen tidak selalu 7, tergantung kekuatan asam dan basanya.',
  },
  {
    question: 'Titik akhir titrasi adalah saat ...',
    options: [
      'buret kosong',
      'pH larutan tidak berubah sama sekali',
      'indikator menunjukkan perubahan warna',
      'larutan mulai mendidih',
    ],
    answer: 2,
    explanation:
      'Titik akhir diamati dari warna indikator. Indikator yang tepat membuat titik akhir sangat dekat dengan titik ekuivalen.',
  },
  {
    question: '20 mL larutan HCl tepat dinetralkan oleh 25 mL NaOH 0,1 M. Konsentrasi HCl adalah ...',
    options: ['0,080 M', '0,100 M', '0,125 M', '0,250 M'],
    answer: 2,
    explanation: 'M HCl = (0,1 M × 25 mL × 1) ÷ (20 mL × 1) = 0,125 M.',
  },
  {
    question: '25 mL larutan H₂SO₄ tepat dinetralkan oleh 30 mL NaOH 0,1 M. Konsentrasi H₂SO₄ adalah ...',
    options: ['0,120 M', '0,060 M', '0,083 M', '0,030 M'],
    answer: 1,
    explanation: 'H₂SO₄ melepas 2 ion H⁺. M = (0,1 × 30 × 1) ÷ (25 × 2) = 0,060 M.',
  },
  {
    question: 'pH titik ekuivalen titrasi CH₃COOH dengan NaOH adalah ...',
    options: ['kurang dari 7', 'tepat 7', 'lebih dari 7', 'tidak dapat ditentukan'],
    answer: 2,
    explanation:
      'Yang tersisa adalah natrium asetat. Ion asetat terhidrolisis menghasilkan OH⁻, sehingga larutan bersifat basa.',
  },
  {
    question: 'Indikator yang paling tepat untuk titrasi CH₃COOH 0,1 M dengan NaOH 0,1 M adalah ...',
    options: ['metil orange', 'metil ungu', 'bromokresol ungu', 'fenolftalein'],
    answer: 3,
    explanation:
      'pH titik ekuivalennya sekitar 8,7. Trayek fenolftalein (8,2-10,0) berada di daerah lonjakan pH; yang lain berubah warna terlalu awal.',
  },
  {
    question: 'Titrasi larutan NH₃ dengan HCl memiliki titik ekuivalen pada pH ...',
    options: ['di bawah 7', 'tepat 7', 'di atas 7', 'selalu 14'],
    answer: 0,
    explanation: 'Di titik ekuivalen terbentuk NH₄Cl. Ion NH₄⁺ terhidrolisis menghasilkan H⁺.',
  },
  {
    question: '25 mL HCl 0,1 M ditambah 12,5 mL NaOH 0,1 M. pH campurannya kira-kira ...',
    options: ['1,00', '1,48', '4,74', '7,00'],
    answer: 1,
    explanation: 'Sisa H⁺ = 2,5 − 1,25 = 1,25 mmol dalam 37,5 mL, yaitu 0,0333 M. pH = −log 0,0333 = 1,48.',
  },
  {
    question: 'Pada titrasi asam lemah dengan basa kuat, di setengah volume ekuivalen berlaku ...',
    options: ['pH = 7', 'pH = pKa', 'pH = pKb', 'pH = 14 − pKa'],
    answer: 1,
    explanation: 'Saat itu jumlah asam dan basa konjugasinya sama, sehingga [H⁺] = Ka.',
  },
  {
    question: 'Kertas lakmus merah dicelupkan ke larutan basa akan ...',
    options: ['tetap merah', 'berubah menjadi biru', 'menjadi tidak berwarna', 'berubah menjadi kuning'],
    answer: 1,
    explanation: 'Lakmus merah menjadi biru dalam basa, dan tetap merah dalam asam atau netral.',
  },
  {
    question: 'Kurva yang berawal di pH sekitar 1, melonjak tajam, dengan titik ekuivalen pH 7 adalah ...',
    options: [
      'asam lemah dengan basa kuat',
      'basa lemah dengan asam kuat',
      'asam kuat dengan basa kuat',
      'asam lemah dengan basa lemah',
    ],
    answer: 2,
    explanation: 'Garam dari asam kuat dan basa kuat tidak terhidrolisis, jadi titik ekuivalennya netral.',
  },
];
