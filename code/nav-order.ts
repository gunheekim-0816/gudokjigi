// 005-T001. 저장된 주소를 링크로 직접 쓰지 않고 현재 메뉴에서 찾아요.
export function restoreOrder<T extends { href: string }>(items: readonly T[], raw: string | null): T[] {
  if (!raw) return [...items];
  let saved: unknown;
  try {
    saved = JSON.parse(raw);
  } catch {
    return [...items];
  }
  if (!Array.isArray(saved)) return [...items];
  const available = new Map(items.map((item) => [item.href, item]));
  const result: T[] = [];
  for (const href of saved) {
    const item = available.get(href);
    if (!item) continue;
    result.push(item);
    available.delete(href);
  }
  return [...result, ...available.values()];
}

export function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) return items;
  const next = [...items];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
}
