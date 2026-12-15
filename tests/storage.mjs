// Перенос старых ключей браузера (src/lib/legacyKeys.ts, D49) — без сборки и браузера: node tests/storage.mjs (npm run test:storage)
//  - старые ключи (вход Supabase, кто вошёл, прогресс, имена, оформление, язык, экзамен) переносятся с тем же значением, старые удаляются;
//  - уже существующий новый ключ не перезаписывается; чужие ключи не трогаются; повторный запуск ничего не меняет;
//  - переполненное хранилище: старый ключ остаётся (данные не теряются); недоступное хранилище не ломает страницу;
//  - sessionStorage переносится тоже; renameLegacyKey для старых файлов имён;
//  - в Base.astro перенос стоит первым скриптом <head>, до любого чтения хранилища.
import { readFileSync } from 'node:fs';
import { MIGRATE_JS, renameLegacyKey, OLD_PREFIX, PREFIX } from '../src/lib/legacyKeys.ts';

const fails = [];
const check = (name, cond, info = '') => { if (!cond) fails.push(`${name} ${info}`); };

class Store {
  constructor(init = {}, { quota = Infinity } = {}) { this.m = new Map(Object.entries(init)); this.quota = quota; }
  get length() { return this.m.size; }
  key(i) { return [...this.m.keys()][i] ?? null; }
  getItem(k) { return this.m.has(k) ? this.m.get(k) : null; }
  setItem(k, v) { if (!this.m.has(k) && this.m.size >= this.quota) throw new Error('QuotaExceededError'); this.m.set(k, String(v)); }
  removeItem(k) { this.m.delete(k); }
  obj() { return Object.fromEntries(this.m); }
}
const run = (w) => new Function('window', MIGRATE_JS)(w);
const O = OLD_PREFIX, N = PREFIX;

// 1. обычный перенос
const auth = JSON.stringify({ access_token: 'x', refresh_token: 'y' });
const old = {
  [O + 'auth']: auth, [O + 'auth-code-verifier']: 'cv', [O + 'who']: '{"kind":"pin","token":"t"}',
  [O + 'state:ibrohimov-dars-1:guest']: '{"a":1}', [O + 'names:7']: '{"01":"Ali"}', [O + 'look']: '{"mode":"dark"}',
  [O + 'lang']: 'uz', [O + 'quizbest:q1']: '{"points":5}', [O + 'mock-active']: 'k', 'sb-other': 'keep', ['x' + O + 'y']: 'keep',
};
const ls = new Store(old), ss = new Store({ [O + 'who']: '{"kind":"email"}' });
run({ localStorage: ls, sessionStorage: ss });
for (const [k, v] of Object.entries(old)) {
  if (k.startsWith(O)) {
    const n = N + k.slice(O.length);
    check('перенесён', ls.getItem(n) === v, n);
    check('старый удалён', ls.getItem(k) === null, k);
  } else check('чужой ключ не тронут', ls.getItem(k) === v, k);
}
check('число ключей то же', ls.length === Object.keys(old).length, ls.length);
check('sessionStorage перенесён', ss.getItem(N + 'who') === '{"kind":"email"}' && ss.getItem(O + 'who') === null, JSON.stringify(ss.obj()));

// 2. повторный запуск ничего не меняет
const snap = JSON.stringify(ls.obj());
run({ localStorage: ls, sessionStorage: ss });
check('повторный запуск', JSON.stringify(ls.obj()) === snap);

// 3. новый ключ уже есть — он главнее, старый удаляется
const both = new Store({ [O + 'look']: 'old', [N + 'look']: 'new' });
run({ localStorage: both, sessionStorage: new Store() });
check('новый не перезаписан', both.getItem(N + 'look') === 'new');
check('старый удалён при наличии нового', both.getItem(O + 'look') === null);

// 4. хранилище переполнено — старый ключ не удаляется
const full = new Store({ [O + 'names:3']: '{"02":"Vali"}' }, { quota: 1 });
run({ localStorage: full, sessionStorage: new Store() });
check('при ошибке записи старый ключ остаётся', full.getItem(O + 'names:3') === '{"02":"Vali"}', JSON.stringify(full.obj()));

// 5. localStorage недоступен (запрет cookie) — без исключения, sessionStorage всё равно переносится
const ss2 = new Store({ [O + 'who']: 'w' });
let threw = false;
try { run({ get localStorage() { throw new Error('SecurityError'); }, sessionStorage: ss2 }); } catch { threw = true; }
check('недоступное хранилище не ломает страницу', !threw);
check('sessionStorage при недоступном localStorage', ss2.getItem(N + 'who') === 'w');

// 6. старые файлы «Сохранить имена в файл»
check('renameLegacyKey: имена', renameLegacyKey(O + 'names:12') === N + 'names:12');
check('renameLegacyKey: новый без изменений', renameLegacyKey(N + 'look') === N + 'look');
check('renameLegacyKey: чужой без изменений', renameLegacyKey('foo') === 'foo');

// 7. в Base.astro перенос — первый скрипт <head>, раньше любого обращения к хранилищу
const base = readFileSync(new URL('../src/layouts/Base.astro', import.meta.url), 'utf8');
const html = base.slice(base.indexOf('<head>'));
const mig = html.indexOf('set:html={MIGRATE_JS}');
check('перенос в <head> Base.astro', mig > 0);
check('перенос — первый <script> в <head>', mig > 0 && html.indexOf('<script') === html.lastIndexOf('<script', mig));
check('до переноса хранилище не читается', mig > 0 && !/Storage/.test(html.slice(0, html.lastIndexOf('<script', mig))));

if (fails.length) { console.error('ОШИБКИ:\n- ' + fails.join('\n- ')); process.exit(1); }
console.log('storage: перенос ключей — все проверки пройдены');
