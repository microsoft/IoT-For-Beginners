import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { preview } from 'vite';

let server;
let browser;
let base;

before(async () => {
  server = await preview({
    root: fileURLToPath(new URL('..', import.meta.url)),
    preview: { host: '127.0.0.1', port: 0 },
  });
  base = `http://127.0.0.1:${server.httpServer.address().port}`;
  browser = await chromium.launch();
});

after(async () => {
  if (browser) await browser.close();
  if (server) await new Promise((resolve, reject) =>
    server.httpServer.close(error => error ? reject(error) : resolve()));
});

async function messages(locale) {
  return JSON.parse(await readFile(
    new URL(`../src/assets/translations/${locale}.json`, import.meta.url), 'utf8'))[0];
}

for (const locale of ['en', 'ar', 'bn', 'zh-cn']) {
  test(`loads, answers and reloads quizzes in ${locale}`, async () => {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    try {
      const content = await messages(locale);
      await page.goto(`${base}/?loc=${locale}`);
      await page.getByRole('heading', { name: content.title, exact: true }).waitFor();
      assert.equal(await page.locator('a.link').count(), content.quizzes.length);
      const quizzes = locale === 'en' ? content.quizzes : content.quizzes.slice(0, 1);
      for (const quiz of quizzes) {
        await page.getByRole('link', { name: quiz.title, exact: true }).click();
        await page.getByRole('heading', { name: quiz.title, exact: true }).waitFor();
        for (const question of quiz.quiz) {
          await page.getByRole('heading', { name: question.questionText, exact: true }).waitFor();
          const incorrect = question.answerOptions.find(answer => answer.isCorrect === 'false');
          await page.getByRole('button', { name: incorrect.answerText, exact: true }).click();
          await page.getByText(content.error, { exact: true }).waitFor();
          const correct = question.answerOptions.find(answer => answer.isCorrect === 'true');
          await page.getByRole('button', { name: correct.answerText, exact: true }).click();
        }
        await page.getByText(content.complete, { exact: true }).waitFor();
        await page.getByRole('link', { name: 'Home', exact: true }).click();
      }
      await page.goto(`${base}/quiz/1?loc=${locale}`);
      await page.reload();
      await page.getByRole('heading', { name: content.quizzes[0].quiz[0].questionText, exact: true }).waitFor();
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  });
}

test('switches locale and rejects unsupported or prototype-named locale inputs', async () => {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(base);
    for (const locale of ['en', 'ar', 'bn', 'zh-cn']) {
      const content = await messages(locale);
      await page.locator('#locale').selectOption({ label: {
        en: 'English', ar: 'العربية', bn: 'বাংলা', 'zh-cn': '中文 - 大陆简体',
      }[locale] });
      await page.getByRole('heading', { name: content.title, exact: true }).waitFor();
    }
    const english = await messages('en');
    for (const query of ['xx', '__proto__', 'constructor', 'toString', 'en&loc=bn']) {
      await page.goto(`${base}/quiz/1?loc=${query}`);
      await page.getByRole('heading', { name: english.title, exact: true }).waitFor();
    }
    await page.goto(`${base}/not-a-route`);
    await page.getByText('Sorry, wrong number!', { exact: true }).waitFor();
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test('resets quiz progress when changing language', async () => {
  const page = await browser.newPage();
  try {
    const english = await messages('en');
    await page.goto(`${base}/quiz/1`);
    for (const question of english.quizzes[0].quiz) {
      const correct = question.answerOptions.find(answer => answer.isCorrect === 'true');
      await page.getByRole('button', { name: correct.answerText, exact: true }).click();
    }
    await page.getByText(english.complete, { exact: true }).waitFor();
    await page.locator('#locale').selectOption({ label: 'العربية' });
    const arabic = await messages('ar');
    await page.getByRole('heading', { name: arabic.quizzes[0].quiz[0].questionText, exact: true }).waitFor();
    assert.equal(await page.locator('.message').count(), 0);
    await page.locator('#locale').selectOption({ label: 'English' });
    await page.getByRole('heading', { name: english.quizzes[0].quiz[0].questionText, exact: true }).waitFor();
  } finally {
    await page.close();
  }
});
