import { describe, expect, it } from "vitest";
import { parseStatements, entryKey } from "./statement";

function mail(text: string, subject = "12월 카드 이용대금명세서", attachment = false) {
  return { text, subject, attachment };
}

describe("003-T001 원화 명세서에서 가계부 내역 추출", () => {
  it("수신 월과 다른 실제 거래일, 가맹점, 원화 금액만 남겨요", () => {
    const result = parseStatements([
      mail(
        [
          "이용일 | 가맹점 | 이용금액",
          "2026-11-30 | 스타벅스 | 5,200원",
          "2026.12.4\t넷플릭스\t₩13,500",
          "2026/12/07 12:59  김밥 가게  7400 KRW  일시불",
        ].join("\r\n"),
      ),
    ]);
    expect(result).toEqual({
      entries: [
        { date: "2026-11-30", merchant: "스타벅스", amount: 5200, category: "카페" },
        { date: "2026-12-04", merchant: "넷플릭스", amount: 13500, category: "구독" },
        { date: "2026-12-07", merchant: "김밥 가게", amount: 7400, category: "식비" },
      ],
      locked: 0,
      unsupported: 0,
      duplicates: 0,
      cancelled: 0,
    });
  });

  it("원화 표기된 표에서는 단위 없는 금액도 읽되 다음 편지에는 적용하지 않아요", () => {
    const { entries, unsupported } = parseStatements([
      mail("이용일\t가맹점명\t이용금액(원)\n2024-02-29\t지하철\t1,550"),
      mail("2026-12-13 | 올리브영 | 23500"),
    ]);
    expect(entries).toEqual([
      { date: "2024-02-29", merchant: "지하철", amount: 1550, category: "교통" },
    ]);
    expect(unsupported).toBe(1);
  });

  it("보안 메일과 첨부 전용 문서는 열지 않고, 광고나 미지원 양식을 구분해요", () => {
    const text = "2026-12-03 | 마트 | 1,000원";
    expect(
      parseStatements([
        mail(text, "보안메일 카드 명세서"),
        mail("확인하려면 첨부를 여세요", "이용대금명세서", true),
        mail(text, "카드 승인 안내"),
        mail(text, "(광고) 명세서 신청"),
        mail("알 수 없는 형식"),
      ]),
    ).toMatchObject({ entries: [], locked: 2, unsupported: 3 });
  });

  it("같은 금액이라도 다른 날은 유지하고, 같은 거래의 분류 변경은 중복 판단에 영향이 없어요", () => {
    const result = parseStatements([
      mail("2026-12-03 | GS25  역점 | 1,500원", "12월 카드 이용내역"),
      mail("2026.12.3\tgs25역점\t1500원\n2026-12-04 | GS25 역점 | 1,500원"),
    ]);
    expect(result.entries).toHaveLength(2);
    expect(result.duplicates).toBe(1);
    expect(entryKey(result.entries[0])).toBe(entryKey({ ...result.entries[0], category: "기타" }));
  });

  it("앞뒤 순서와 무관하게 원승인과 취소를 빼고 환불이나 음수를 지출로 바꾸지 않아요", () => {
    const order = "2026-12-02 | 온라인 상점 | 3,900원";
    const reversed = mail(order + " | 취소");
    const refunds = mail("2026-12-11 | 테스트 | -5,000원\n2026-11-10 | 가게 | 2,200원 | 환불");
    for (const group of [
      [mail(order), reversed],
      [reversed, mail(order)],
    ]) {
      expect(parseStatements([...group, refunds])).toMatchObject({
        entries: [],
        cancelled: 3,
        unsupported: 0,
      });
    }
  });

  it("합계, 한도, 결제 예정, 승인 실패, 외화, 모호한 날짜와 금액은 버려요", () => {
    const rows = [
      "2026-12-04 | 총 합계 | 11,000원",
      "2026-12-04 | 잔여한도 | 5,000원",
      "2026-12-04 | 총 이용금액 | 10,000원",
      "2026-12-04 | 결제금액 | 8,000원",
      "2026-12-04 | 결제 예정액 | 24,000원",
      "2026-12-04 | 식당 | 0원",
      "2026-12-04 | 식당 | 1,23원",
      "2026-12-04 | 식당 | 5,000원 | 거절",
      "2026-12-04 | 식당 | 5,000원 | 9,000원",
      "2026-12-04 | 식당 | USD 40.50",
      "2026-02-29 | 식당 | 500원",
      "2026-13-01 | 식당 | 500원",
      "12/03 | 식당 | 500원",
      "2026-12-01 | <img src=x> | 20원",
      "2026-12-01 | 카드 0000-****-****-0000 | 20원",
    ];
    expect(parseStatements([mail(rows.join("\n"))])).toMatchObject({ entries: [], unsupported: 1 });
  });
});
