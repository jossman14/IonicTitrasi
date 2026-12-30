import AxeBuilder from '@axe-core/playwright';
import { expect, Page, test } from '@playwright/test';

const ROUTES: [path: string, heading: string][] = [
  ['/', 'Chemistry is Fun'],
  ['/kd', 'Kompetensi Dasar'],
  ['/ipk', 'Indikator Pencapaian Kompetensi'],
  ['/materi', 'Materi'],
  ['/materi/pengenalan', 'Pengenalan Titrasi Asam Basa'],
  ['/materi/titrasi', 'Titrasi'],
  ['/materi/titik-ekuivalen', 'Titik Ekuivalen'],
  ['/materi/indikator-as-ba', 'Tabel Indikator Asam Basa'],
  ['/materi/indikator-alami', 'Indikator Alami'],
  ['/materi/indikator-buatan', 'Indikator Buatan'],
  ['/materi/kurva-titrasi', 'Kurva Titrasi Asam Basa'],
  ['/materi/praktikum', 'Praktikum: Kadar Asam Asetat dalam Cuka'],
  ['/materi/video', 'Video'],
  ['/uji', 'Uji Pemahaman'],
  ['/kalkulator', 'Kalkulator Titrasi'],
  ['/pengembang', 'Pengembang'],
];

/** Catat error konsol dan permintaan ke luar; keduanya harus kosong. */
function watch(page: Page) {
  const problems: string[] = [];
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('request', (request) => {
    if (!request.url().startsWith('http://127.0.0.1')) problems.push(`luar: ${request.url()}`);
  });
  return problems;
}

const heading = (page: Page, name: string) => page.getByRole('heading', { level: 1, name, exact: true });

for (const scheme of ['light', 'dark'] as const) {
  test(`semua rute: judul, tanpa geser mendatar di 360 px, lolos axe (${scheme})`, async ({ page }) => {
    test.setTimeout(150_000);
    const problems = watch(page);
    await page.setViewportSize({ width: 360, height: 740 });
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    for (const [path, name] of ROUTES) {
      await page.goto(path);
      await expect(heading(page, name)).toBeVisible();
      const overflow = await page
        .locator('ion-content .page')
        .evaluate((element) => element.scrollWidth - element.clientWidth);
      expect(overflow, `${path} melebar`).toBeLessThanOrEqual(0);
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(
        axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`),
        `axe ${path}`,
      ).toEqual([]);
    }
    expect(problems).toEqual([]);
  });
}

test('alur dari beranda, penanda menu, tombol kembali, dan alamat lama', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/folder/Inbox');
  await expect(heading(page, 'Chemistry is Fun')).toBeVisible();
  await page.locator('.path').getByRole('link', { name: 'Materi' }).click();
  await expect(heading(page, 'Materi')).toBeVisible();
  const menu = page.getByRole('navigation', { name: 'Halaman' });
  await expect(menu.locator('[aria-current="page"], .selected')).toHaveText(/Materi/);
  await page.locator('.path').getByRole('link', { name: 'Titrasi', exact: true }).click();
  await expect(heading(page, 'Titrasi')).toBeVisible();
  await page.getByRole('button', { name: 'Kembali' }).click();
  await expect(heading(page, 'Materi')).toBeVisible();
});

test('menu di ponsel bisa dibuka dan dipakai dengan papan ketik', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Buka menu' }).focus();
  await page.keyboard.press('Enter');
  const link = page.getByRole('navigation', { name: 'Halaman' }).getByRole('link', { name: 'Kalkulator' });
  await expect(link).toBeInViewport();
  // Tekan Tab seperti pengguna sampai tautannya terfokus.
  await expect(async () => {
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused({ timeout: 100 });
  }).toPass();
  await page.keyboard.press('Enter');
  await expect(heading(page, 'Kalkulator Titrasi')).toBeVisible();
});

test('kalkulator: kosong, contoh, dan masukan salah', async ({ page }) => {
  await page.goto('/kalkulator');
  await expect(page.getByText('Isi semua kolom')).toBeVisible();
  await page.getByRole('button', { name: 'Isi contoh' }).click();
  await expect(page.getByTestId('result')).toContainText('Molaritas asam = 0,06 M');
  await page.getByLabel('Volume basa (mL)').fill('-5');
  await expect(page.getByText('Isi angka antara 0,01 dan 10.000 mL.')).toBeVisible();
  await expect(page.getByTestId('result')).toHaveCount(0);
});

test('kurva: asam lemah, penggeser, indikator, dan data tidak sah', async ({ page }) => {
  await page.goto('/materi/kurva-titrasi?jenis=wa-sb');
  await expect(page.getByTestId('ph-eq')).toHaveText('8,72');
  await expect(page.getByTestId('verdict')).toContainText('Cocok.');
  await page.getByLabel(/Titran dari buret/).fill('0.5');
  await expect(page.getByTestId('ph-now')).toHaveText('4,75'); // setengah ekuivalen: pH = pKa = 4,745
  await page.getByLabel('Indikator').selectOption({ label: 'Metil orange (pH 3,2-4,4)' });
  await expect(page.getByTestId('verdict')).toContainText('Tidak cocok.');
  await page.getByRole('button', { name: 'Basa lemah dengan asam kuat' }).click();
  await expect(page.getByTestId('ph-eq')).toHaveText('5,28');
  await page.getByLabel('Volume di erlenmeyer (mL)').fill('abc');
  await expect(page.getByRole('alert')).toContainText('Volume analit');
  await expect(page.getByTestId('ph-now')).toHaveCount(0);
});

test('uji pemahaman: satu salah, sisanya benar, lalu ulangi', async ({ page }) => {
  const { QUESTIONS } = await import('../src/app/uji/quiz');
  await page.goto('/uji');
  for (const [i, q] of QUESTIONS.entries()) {
    await expect(page.getByRole('heading', { name: `Soal ${i + 1} dari ${QUESTIONS.length}` })).toBeVisible();
    const pick = i === 0 ? (q.answer + 1) % q.options.length : q.answer;
    await page.getByRole('radio').nth(pick).check();
    await page.getByRole('button', { name: 'Periksa jawaban' }).click();
    await expect(page.locator('.feedback')).toContainText(i === 0 ? 'Belum tepat.' : 'Benar.');
    await page.getByRole('button', { name: /Soal berikutnya|Lihat hasil/ }).click();
  }
  await expect(page.getByRole('heading', { name: `Hasil: ${QUESTIONS.length - 1} dari` })).toBeVisible();
  await page.getByRole('button', { name: 'Ulangi' }).click();
  await expect(page.getByRole('heading', { name: `Soal 1 dari ${QUESTIONS.length}` })).toBeVisible();
});

test('berjalan luring setelah kunjungan pertama', async ({ page, context }) => {
  await page.goto('/');
  // Tunggu service worker menyimpan semua berkas yang tercantum di manifesnya.
  await expect
    .poll(
      () =>
        page.evaluate(async () => {
          await navigator.serviceWorker.ready;
          const manifest = await (await fetch('/ngsw.json')).json();
          const urls = Object.keys(manifest.hashTable);
          const missing = [];
          for (const url of urls) if (!(await caches.match(url))) missing.push(url);
          return urls.length ? missing.length : -1;
        }),
      { timeout: 30_000 },
    )
    .toBe(0);
  await context.setOffline(true);
  const problems = watch(page);
  for (const [path, name] of ROUTES) {
    await page.goto(path);
    await expect(heading(page, name)).toBeVisible();
  }
  expect(problems).toEqual([]);
});
