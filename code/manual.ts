import { entryKey, type Entry } from "./statement";

// 003-T006. 개인 가계부만 사용해요. 시연용 거래나 메일을 불러오는 코드는 이 저장소에 쓰지 않아요.
export const categories = [
  "식비",
  "쇼핑",
  "교통",
  "구독",
  "카페",
  "기타",
  "수입",
];
export const moneyLimit = 999999999;

export function manualKey(id: string) {
  if (!/^[A-Za-z0-9_-]+$/.test(id)) throw new Error("계정을 확인해 주세요.");
  return "gudokjigi:ledger:manual:v1:" + id;
}

function validate(row: Entry): Entry {
  const { merchant, amount, date, category } = row;
  if (
    typeof merchant !== "string" ||
    !merchant.trim() ||
    merchant.length > 60 ||
    !Number.isSafeInteger(amount) ||
    amount <= 0 ||
    amount > moneyLimit ||
    !categories.includes(category) ||
    typeof date !== "string" ||
    !/^20\d{2}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    throw new Error("입력한 사용처, 금액과 이용일을 확인해 주세요.");
  return { date, merchant: merchant.trim(), amount, category };
}

export function parseManual(raw: string | null): Entry[] {
  if (raw === null) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error("가계부 형식을 확인해 주세요.");
  const rows = parsed.map(validate);
  if (new Set(rows.map(entryKey)).size !== rows.length)
    throw new Error("같은 거래가 중복되어 있어요.");
  return rows;
}

export function expensesByDay(rows: Entry[]) {
  const days = new Map<string, Entry[]>();
  for (const row of rows) {
    if (row.category === "수입") continue;
    const items = days.get(row.date) ?? [];
    items.push(row);
    days.set(row.date, items);
  }
  return days;
}

// 저장 직전 다시 읽어 다른 탭의 변경을 보존해요. 이미 바뀐 거래로 편집하던 내용은 덮지 않아요.
export function editManual(
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem">,
  id: string,
  previous: Entry | null,
  replacement: Entry | null,
) {
  const key = manualKey(id);
  const rows = parseManual(storage.getItem(key));
  if (previous) {
    const index = rows.findIndex(
      (row) =>
        row.date === previous.date &&
        row.merchant === previous.merchant &&
        row.amount === previous.amount &&
        row.category === previous.category,
    );
    if (index < 0)
      throw new Error(
        "다른 화면에서 변경된 거래예요. 내역을 다시 열어 주세요.",
      );
    rows.splice(index, 1);
  }
  if (replacement) {
    const row = validate(replacement);
    if (rows.some((other) => entryKey(other) === entryKey(row)))
      throw new Error("같은 날짜, 사용처와 금액의 내역이 이미 있어요.");
    rows.unshift(row);
  }
  if (rows.length) storage.setItem(key, JSON.stringify(rows));
  else storage.removeItem(key);
}
