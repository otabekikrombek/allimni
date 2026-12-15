// Перенос старых ключей браузера после переименования проекта unmuzaj → allimni (2026-12, D49).
// До переименования все ключи localStorage / sessionStorage начинались с «unmuzaj:» (вход, прогресс, имена учеников,
// оформление, язык). Теперь префикс — «allimni:». Перенос одноразовый: для каждого старого ключа, если нового ещё нет,
// значение копируется, затем старый ключ удаляется. Если новый уже есть, он главнее, старый просто удаляется.
// Если записать не удалось (переполнено хранилище), старый ключ не удаляется — данные не теряются, перенос повторится.
// Это единственное место в коде, где осталось старое имя (проверка: grep -rIi unmuzaj).

export const OLD_PREFIX = 'unmuzaj:';
export const PREFIX = 'allimni:';

/** Ключ из старого файла (например, «Сохранить имена в файл» до переименования) → новый ключ; остальные без изменений. */
export const renameLegacyKey = (k: string): string => (k.startsWith(OLD_PREFIX) ? PREFIX + k.slice(OLD_PREFIX.length) : k);

/**
 * Код переноса для inline-скрипта в самом начале <head> (src/layouts/Base.astro): он выполняется раньше,
 * чем любой другой скрипт страницы читает хранилище, и раньше создания клиента Supabase (src/lib/api.ts).
 * Обычный ES5 без импортов; тот же текст исполняет тест tests/storage.mjs.
 */
export const MIGRATE_JS = `(function (w) {
  var O = ${JSON.stringify(OLD_PREFIX)}, N = ${JSON.stringify(PREFIX)};
  function run(s) {
    var old = [], i, k, n, v;
    for (i = 0; i < s.length; i++) { k = s.key(i); if (k && k.indexOf(O) === 0) old.push(k); }
    for (i = 0; i < old.length; i++) {
      k = old[i]; n = N + k.slice(O.length);
      try {
        v = s.getItem(k);
        if (v !== null && s.getItem(n) === null) s.setItem(n, v);
        s.removeItem(k);
      } catch (e) {}
    }
  }
  try { run(w.localStorage); } catch (e) {}
  try { run(w.sessionStorage); } catch (e) {}
})(window);`;
