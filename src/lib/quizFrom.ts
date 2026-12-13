// Сборный тест (D47): поле from — из каких тестов взять вопросы при сборке. Вопросы не копируются:
// исправление в исходном тесте само попадает в сборный. Номер вопроса в сборном = base + id
// (yakovenko-08 c base 800 → 801–815); в исходном тесте номера не меняются.
// Чистая функция без astro:content — проверяется tests/quiz-from.mjs. Ошибка в данных — исключение, сборка падает.
type Raw = Record<string, any>;
export type FromRef = { key: string; base: number };

export function resolveQuizFrom<E extends { data: Raw }>(entries: E[]): E[] {
  const byKey = new Map(entries.map(e => [e.data.key as string, e.data]));
  return entries.map(e => {
    const q = e.data;
    if (!q.from?.length) return e;
    const err = (m: string) => { throw new Error(`Сборный тест ${q.key}: ${m}`); };
    if (q.lang !== 'uz') err('сборный тест должен быть lang "uz"');
    const pool: Raw[] = [];
    for (const f of q.from as FromRef[]) {
      const src = byKey.get(f.key);
      if (!src) err(`в from нет теста с ключом «${f.key}»`);
      if (src!.from?.length) err(`«${f.key}» сам сборный — вложенные сборные тесты не поддерживаются`);
      if (src!.kind === 'mock') err(`«${f.key}» — пробный экзамен, его вопросы брать нельзя`);
      if (src!.lang !== 'uz') err(`источник «${f.key}» не lang "uz"`);
      for (const p of src!.pool as Raw[]) {
        if (!q.sections[p.s]) err(`вопрос ${f.key}/${p.id}: нет части «${p.s}» в sections сборного теста`);
        pool.push({ ...p, id: f.base + p.id });
      }
    }
    const seen = new Set<number>();
    for (const p of pool) { if (seen.has(p.id)) err(`после перенумерации повторяется номер вопроса ${p.id}`); seen.add(p.id); }
    for (const [s, n] of q.plan as [string, number][]) {
      const have = pool.filter(p => p.s === s).length;
      if (have !== n) err(`часть ${s}: в плане ${n} вопросов, а из источников получено ${have}`);
    }
    return { ...e, data: { ...q, pool } };
  });
}
