// Проверка контента перед сборкой: ссылки и якоря, id подтем, картинки, схемы, тесты.
// Запускается в prebuild. Ошибки останавливают сборку, предупреждения только печатаются.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'content/lessons';
const errors = [];
const warnings = [];

const lessons = readdirSync(ROOT, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

// Все id в уроке: разделы, подтемы и любые другие элементы с id
const idsByLesson = new Map();
const htmlByFile = new Map();
for (const slug of lessons) {
  const dir = join(ROOT, slug, 'sections');
  const ids = new Set();
  if (existsSync(dir)) {
    for (const name of readdirSync(dir).filter((n) => n.endsWith('.html'))) {
      const file = join(dir, name);
      const html = readFileSync(file, 'utf8');
      htmlByFile.set(file, { slug, html });
      for (const m of html.matchAll(/\sid="([^"]+)"/g)) ids.add(m[1]);
    }
  }
  idsByLesson.set(slug, ids);
}

for (const [file, { slug, html: raw }] of htmlByFile) {
  // Примеры кода не проверяем: в них ссылки и стили — часть примера
  const html = raw.replace(/<pre[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g, '');
  // Внутренние ссылки и якоря
  for (const m of html.matchAll(/href="\/lessons\/([a-z0-9-]+)\/?(?:#([^"]+))?"/g)) {
    const [, target, anchor] = m;
    if (!idsByLesson.has(target)) errors.push(`${file}: ссылка на несуществующий урок ${target}`);
    else if (anchor && !idsByLesson.get(target).has(anchor)) errors.push(`${file}: нет якоря #${anchor} в уроке ${target}`);
  }
  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    if (!idsByLesson.get(slug).has(m[1])) errors.push(`${file}: нет якоря #${m[1]} в этом уроке`);
  }
  // Подтемы: у каждого h3 есть id
  for (const m of html.matchAll(/<h3(?![^>]*\sid=")[^>]*>/g)) errors.push(`${file}: h3 без id: ${m[0]}`);
  // Картинки: есть alt, нет внешних адресов
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) errors.push(`${file}: картинка без alt`);
    if (/\ssrc="https?:/.test(m[0])) errors.push(`${file}: внешняя картинка ${m[0]}`);
  }
  // Схемы: подпись и aria-hidden на анимированной части
  for (const m of html.matchAll(/<figure class="dg"[\s\S]*?<\/figure>/g)) {
    if (!m[0].includes('<figcaption')) errors.push(`${file}: схема без figcaption`);
    if (!m[0].includes('aria-hidden="true"')) warnings.push(`${file}: в схеме нет aria-hidden="true"`);
  }
  // Ширина: фиксированная ширина в инлайн-стилях ломает мобильную версию
  for (const m of html.matchAll(/style="[^"]*(?:min-)?width:\s*\d{3,}px/g)) {
    errors.push(`${file}: фиксированная ширина в стиле: ${m[0]}`);
  }
}

// h3 id уникальны в уроке
for (const slug of lessons) {
  const seen = new Map();
  for (const [file, info] of htmlByFile) {
    if (info.slug !== slug) continue;
    for (const m of info.html.matchAll(/<h3 id="([^"]+)"/g)) {
      if (seen.has(m[1])) errors.push(`${file}: id подтемы ${m[1]} повторяется (уже в ${seen.get(m[1])})`);
      else seen.set(m[1], file);
    }
  }
}

// Тесты: 4 варианта, индекс верного в пределах, есть объяснение
for (const slug of lessons) {
  const file = join(ROOT, slug, 'quiz.json');
  if (!existsSync(file)) continue;
  let quiz;
  try {
    quiz = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    errors.push(`${file}: не разбирается как JSON (${e.message})`);
    continue;
  }
  const positions = new Set();
  quiz.forEach((item, i) => {
    const where = `${file}: вопрос ${i + 1}`;
    if (!item.q) errors.push(`${where}: нет текста вопроса`);
    if (!Array.isArray(item.o) || item.o.length !== 4) errors.push(`${where}: вариантов должно быть 4`);
    if (!Number.isInteger(item.a) || item.a < 0 || item.a > 3) errors.push(`${where}: индекс верного ответа вне 0–3`);
    if (!item.why) errors.push(`${where}: нет объяснения why`);
    positions.add(item.a);
  });
  if (quiz.length >= 4 && positions.size < 2) warnings.push(`${file}: все верные ответы на одной позиции`);
}

for (const w of warnings) console.warn(`предупреждение: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`ошибка: ${e}`);
  console.error(`\nПроверка контента: ${errors.length} ошибок.`);
  process.exit(1);
}
console.log(`Проверка контента: ${lessons.length} уроков, ${htmlByFile.size} разделов — ошибок нет${warnings.length ? `, предупреждений: ${warnings.length}` : ''}.`);
