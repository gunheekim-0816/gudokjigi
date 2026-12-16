import { describe, expect, test } from "vitest";
import { csvCandidate, dormant, estimate, isNetflix, windowStart, type UsageRow } from "./review";

const plan: UsageRow = {
  id: "7",
  name: "넷플릭스",
  serviceId: "netflix",
  planName: "스탠다드",
  category: "video",
  period: "month",
  priceKrw: 13500,
  inTrial: false,
  nextBillingOn: "2026-12-17",
  minutes: 0,
  observedDays: 30,
};
const second: UsageRow = { ...plan, id: "8", serviceId: "spotify", name: "스포티파이", priceKrw: 6600 };
const result = { count: 0, total: 10, start: "2026-11-14", last: "2026-11-13" };

describe("004-T002 이용 기록과 갱신 비용", () => {
  test("확인된 30일간 0분이어야 추천한다", () => {
    expect(dormant(plan)).toBe(true);
    for (const change of [
      { minutes: null },
      { observedDays: 29 },
      { minutes: 1 },
      { priceKrw: 0 },
      { inTrial: true },
    ])
      expect(dormant({ ...plan, ...change })).toBe(false);
  });
  test("다른 기기 이용으로 제외할 때와 모두 제외할 때", () => {
    expect(estimate([plan, second, plan])).toEqual({ count: 2, monthly: 20100, yearly: 241200 });
    expect(estimate([second])).toEqual({ count: 1, monthly: 6600, yearly: 79200 });
    expect(estimate([])).toEqual({ count: 0, monthly: 0, yearly: 0 });
  });
  test("연납은 연 금액을 한 번만 더하고 월 환산 표시만 반올림", () => {
    expect(estimate([plan, { ...second, period: "year", priceKrw: 79999 }])).toEqual({
      count: 2,
      monthly: 20167,
      yearly: 241999,
    });
    expect(
      estimate([
        { ...plan, inTrial: true },
        { ...second, priceKrw: -1 },
      ]).count,
    ).toBe(0);
  });
  test("파일에 최근 기록이 없더라도 사용자 확인 전이나 가입 내역이 없으면 권하지 않는다", () => {
    expect(csvCandidate(plan, result, true)).toBe(true);
    expect(csvCandidate(plan, result, false)).toBe(false);
    expect(csvCandidate(undefined, result, true)).toBe(false);
    expect(csvCandidate(second, result, true)).toBe(false);
    expect(csvCandidate({ ...plan, inTrial: true }, result, true)).toBe(false);
    for (const r of [
      null,
      { ...result, total: 0 },
      { ...result, count: 1 },
      { ...result, last: result.start },
      { ...result, last: null },
    ])
      expect(csvCandidate(plan, r, true)).toBe(false);
  });
  test("직접 입력한 구독의 정확한 이름만 매칭", () => {
    expect(isNetflix({ ...plan, serviceId: null, name: " Netflix " })).toBe(true);
    expect(isNetflix({ ...plan, serviceId: null, name: "넷플릭스 포함 상품" })).toBe(false);
  });
  test("첫날과 오늘을 포함하는 기간", () => {
    expect(windowStart("2026-12-13")).toBe("2026-11-14");
    expect(windowStart("2024-03-01")).toBe("2024-02-01");
  });
});
