// Сборный тест (поле from, D47): чистая функция src/lib/quizFrom.ts — без сборки: node tests/quiz-from.mjs
//  - настоящие данные: yakovenko-8-9-11 получает 44 вопроса 801–815, 901–915, 1101–1114, тексты — как в источниках;
//  - ошибки сборки: несуществующий ключ, повтор номера после перенумерации, источник не lang "uz", неверное число вопросов.
import { readFileSync } from 'node:fs';
import { resolveQuizFrom } from '../src/lib/quizFrom.ts';

const fails = [];
const check = (name, cond, info = '') => { if (!cond) fails.push(`${name} ${info}`); };
const load = k => ({ data: JSON.parse(readFileSync(new URL(`../src/content/quizzes/${k}.json`, import.meta.url), 'utf8')) });
const srcs = ['yakovenko-08', 'yakovenko-09', 'yakovenko-11'].map(load);
const big = load('yakovenko-8-9-11');
const throws = (entries, re) => { try { resolveQuizFrom(entries); return false; } catch (e) { return re.test(e.message); } };

const out = resolveQuizFrom([...srcs, big]);
const pool = out[3].data.pool;
const want = [...Array(15)].map((_, i) => 801 + i).concat([...Array(15)].map((_, i) => 901 + i), [...Array(14)].map((_, i) => 1101 + i));
check('44 вопроса', pool.length === 44, pool.length);
check('номера 801–815, 901–915, 1101–1114', JSON.stringify(pool.map(p => p.id)) === JSON.stringify(want));
const all = srcs.flatMap((s, i) => s.data.pool.map(p => ({ ...p, id: [800, 900, 1100][i] + p.id })));
check('тексты вопросов, варианты и q_ar — из источников без изменений', JSON.stringify(pool) === JSON.stringify(all));
check('источники не изменились', srcs.every((s, i) => out[i] === s && s.data.pool[0].id === 1));
check('план 44', JSON.stringify(out[3].data.plan) === '[["A",44]]');

const big2 = from => ({ data: { ...big.data, from } });
check('ошибка: несуществующий ключ', throws([...srcs, big2([{ key: 'net-takogo', base: 800 }])], /нет теста с ключом «net-takogo»/));
check('ошибка: повтор номера', throws([...srcs, big2([{ key: 'yakovenko-08', base: 800 }, { key: 'yakovenko-09', base: 805 }, { key: 'yakovenko-11', base: 1100 }])], /повторяется номер вопроса 806/));
const ru = { data: { ...srcs[0].data, lang: 'ru' } };
check('ошибка: источник не lang uz', throws([ru, srcs[1], srcs[2], big], /не lang "uz"/));
check('ошибка: число вопросов не по плану', throws([...srcs, big2([{ key: 'yakovenko-08', base: 800 }])], /в плане 44 вопросов, а из источников получено 15/));

if (fails.length) { console.error('НЕ ПРОШЛО:\n' + fails.join('\n')); process.exit(1); }
console.log('quiz-from: все проверки пройдены (9)');
