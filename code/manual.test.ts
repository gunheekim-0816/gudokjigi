import { expect, test } from "vitest";
import { editManual, expensesByDay, manualKey, parseManual } from "./manual";

const lunch = {
  merchant: "점심",
  category: "식비",
  amount: 7000,
  date: "2026-12-16",
};
const coffee = { ...lunch, merchant: "커피", category: "카페", amount: 3000 };
function browser() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, raw: string) => {
      map.set(k, raw);
    },
    removeItem: (k: string) => {
      map.delete(k);
    },
    read: (id: string) => parseManual(map.get(manualKey(id)) ?? null),
  };
}

test("하루의 직접 입력 지출만 모으고 수입은 제외해요", () => {
  const income = { ...coffee, category: "수입", amount: 90000 };
  const days = expensesByDay([
    lunch,
    coffee,
    income,
    { ...income, date: "2026-12-17" },
  ]);
  expect([...days]).toEqual([[lunch.date, [lunch, coffee]]]);
});
test("날짜나 분류를 바꾸거나 삭제하면 해당 일자에서 바로 빠져요", () => {
  const b = browser();
  const moved = { ...lunch, date: "2026-11-30", amount: 9800 };
  editManual(b, "one", null, lunch);
  editManual(b, "one", null, coffee);
  editManual(b, "one", lunch, moved);
  expect(expensesByDay(b.read("one")).get(lunch.date)).toEqual([coffee]);
  expect(expensesByDay(b.read("one")).get(moved.date)).toEqual([moved]);
  editManual(b, "one", moved, null);
  editManual(b, "one", coffee, { ...coffee, category: "수입" });
  expect(expensesByDay(b.read("one")).size).toBe(0);
});
test("계정별로 분리하고 마지막 거래를 지워도 다른 계정과 일기는 보존해요", () => {
  const b = browser();
  b.setItem("diary", "일기");
  editManual(b, "one", null, lunch);
  expect(b.read("two")).toEqual([]);
  editManual(b, "two", null, coffee);
  editManual(b, "one", lunch, null);
  expect(b.getItem(manualKey("one"))).toBeNull();
  expect(b.read("two")).toEqual([coffee]);
  expect(b.getItem("diary")).toBe("일기");
});
test("동일 거래와 다른 탭에서 바뀐 내역을 덮어쓰지 않아요", () => {
  const b = browser();
  editManual(b, "one", null, coffee);
  expect(() =>
    editManual(b, "one", null, { ...coffee, merchant: "커 피" }),
  ).toThrow();
  editManual(b, "one", coffee, lunch);
  expect(() => editManual(b, "one", coffee, null)).toThrow();
  expect(b.read("one")).toEqual([lunch]);
});
test("거래 네 항목만 보관하고 기존 데이터가 손상됐을 때 덮지 않아요", () => {
  const b = browser();
  const extra = { ...coffee, memo: "사라질 내용" };
  editManual(b, "one", null, extra);
  expect(JSON.parse(b.getItem(manualKey("one"))!)).toEqual([coffee]);
  b.setItem(manualKey("one"), "broken");
  expect(() => editManual(b, "one", null, lunch)).toThrow();
  expect(b.getItem(manualKey("one"))).toBe("broken");
});
test("유효하지 않은 날짜, 금액, 사용처와 분류를 거절해요", () => {
  for (const patch of [
    { date: "2026-02-29" },
    { category: "알수없음" },
    { amount: 0 },
    { amount: 1.1 },
    { merchant: " " },
  ]) {
    expect(() =>
      parseManual(JSON.stringify([{ ...lunch, ...patch }])),
    ).toThrow();
  }
});
