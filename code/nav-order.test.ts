import { describe, expect, it } from "vitest";
import { moveItem, restoreOrder } from "./nav-order";

const [dashboard, calendar, ledger] = ["/dashboard", "/calendar", "/ledger"].map((href) => ({ href }));
const items = [dashboard, calendar, ledger];

describe("메뉴 순서", () => {
  it.each([null, "", "not json", "null", "42", "{}"])(
    "유효한 목록이 없으면 기본 순서로 열어요 (%s)",
    (raw) => {
      expect(restoreOrder(items, raw)).toEqual(items);
    },
  );
  it("중복과 알 수 없는 주소를 무시하고 새 항목을 뒤에 붙여요", () => {
    const raw = JSON.stringify(["/ledger", "/ledger", null, 2, "https://example.org", "/old", "/dashboard"]);
    expect(restoreOrder(items, raw)).toEqual([ledger, dashboard, calendar]);
  });
  it("첫 칸과 마지막 칸 사이를 옮겨도 기본 목록을 유지해요", () => {
    const next = moveItem(items, 2, 0);
    expect(next).toEqual([ledger, dashboard, calendar]);
    expect(moveItem(next, 0, 2)).toEqual(items);
    expect(items).toEqual([dashboard, calendar, ledger]);
  });
  it("이동한 순서를 복구할 수 있어요", () => {
    const next = moveItem(items, 1, 0);
    expect(restoreOrder(items, JSON.stringify(next.map((item) => item.href)))).toEqual(next);
  });
  it("목록 범위를 벗어나면 순서를 바꾸지 않아요", () => {
    for (const [from, to] of [
      [-1, 1],
      [0, -1],
      [3, 0],
      [2, 3],
      [1, 1],
    ]) {
      expect(moveItem(items, from, to)).toBe(items);
    }
  });
});
