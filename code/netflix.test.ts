import { describe, expect, test } from "vitest";
import { analyzeNetflix, MAX_NETFLIX_BYTES } from "./netflix";

const today = "2026-12-13";
const csv = (date: string) => 'Title,Date\n"예시 회차",' + date;

describe("004-T001 넷플릭스 프로필 시청 기록", () => {
  test("오늘과 29일 전을 포함하고, 같은 날 여러 회차를 봐도 하루만 세요", () => {
    const text = [
      '\uFEFF"Title","Date"',
      '"예시, ""회차""","11/13/26"',
      '"제목에\r\n줄바꿈","12/13/26"',
      "  ",
      '"2화","11/14/26"',
      '"3화","11/14/26"',
      "",
    ].join("\r\n");
    expect(analyzeNetflix(text, today)).toEqual({
      count: 3,
      days: 2,
      last: today,
      start: "2026-11-14",
      end: today,
      total: 4,
    });
  });

  test("최근 기록이 없을 때도 과거의 마지막 시청일은 찾아요", () => {
    const text = "제목,날짜\r밤,2026. 11. 13.\r낮,2026년 8월 3일\r";
    expect(analyzeNetflix(text, today)).toEqual({
      count: 0,
      days: 0,
      last: "2026-11-13",
      start: "2026-11-14",
      end: today,
      total: 2,
    });
  });

  test.each([
    ["날짜;제목\n2026-12-13;가상 영화", today],
    ["시청 날짜,타이틀\n2026/11/23,가상 영화", "2026-11-23"],
    [' "제목" , "시청일" \n "가상 영화", "2026. 11. 15." ', "2026-11-15"],
    ["Title,Date\nA,12/12/2026", "2026-12-12"],
    ["제목,날짜\nA,30.11.2026", "2026-11-30"],
  ])("헤더와 날짜 형식 %s", (text, last) => {
    expect(analyzeNetflix(text, today)).toMatchObject({ count: 1, days: 1, last });
  });

  test("한 줄의 날짜만으로 결정하지 않고 뒤에 나온 날짜도 대조해요", () => {
    const first = csv("12/1/26");
    expect(analyzeNetflix(first + "\nB,2/28/26", today).last).toBe("2026-12-01");
    expect(analyzeNetflix(first + "\nB,28/2/26", today).last).toBe("2026-02-28");
    expect(() => analyzeNetflix(first, today)).toThrow("날짜 순서");
    expect(analyzeNetflix(first, today, "mdy").count).toBe(1);
    expect(analyzeNetflix(first, today, "dmy").count).toBe(0);
    expect(() => analyzeNetflix(first + "\nB,29/11/26", today, "mdy")).toThrow();
  });

  test("두 행에서 날짜 순서가 충돌하면 어느 쪽으로도 처리하지 않아요", () => {
    expect(() => analyzeNetflix(csv("12/13/26") + "\nB,14/11/26", today)).toThrow();
  });

  test("연말과 윤년 경계에서 달력 기준 30일을 사용해요", () => {
    expect(analyzeNetflix(csv("2025-12-03"), "2026-01-01")).toMatchObject({ start: "2025-12-03", days: 1 });
    expect(analyzeNetflix(csv("2024-02-29"), "2024-03-01")).toMatchObject({ start: "2024-02-01", count: 1 });
    expect(() => analyzeNetflix(csv("2026-02-29"), today)).toThrow();
    expect(() => analyzeNetflix(csv("2026-01-01"), "2026-02-29")).toThrow();
  });

  test.each([
    "",
    "Title,Date\n",
    "제목,날짜\n \n",
    "Name,Date\nA,2025-01-01",
    "Title,Date\n,2025-11-01",
    "Title,Date\n  ,2026-12-12",
    "Title,Date\nA,",
    "Title,Date\nA,2020-01-01\nB",
    "Title,Date\nA,2026-11-01\n,",
    'Title,Date\n"미완성,2025-11-01',
    'Title,Date\n"잘못된"값,2025-11-01',
    'Title,Date\n나"쁜,2025-11-01',
    'Title,Date\nA,"2026-12-01"B',
    "Title,Date\nA,B,2025-11-01",
    "Title,Date,Other\nA,2025-11-01,B",
    "Title,Date\n\ufffd,2026-12-01",
    "Title,Date\n\u0000,2026-12-01",
    csv("2026-12-14"),
    csv("2026/04/31"),
    csv("2026-12-00"),
    csv("2026-13-12"),
    csv("2026-00-05"),
    csv("12/99/26"),
    csv("2026-11/01"),
    csv("2026-11-01T12:00Z"),
    csv("2009-01-01") + "\nB,불명",
  ])("잘못된 파일 %s은 미사용으로 판정하지 않아요", (text) => {
    expect(() => analyzeNetflix(text, today)).toThrow();
  });

  test("UTF-8 바이트 크기 제한을 넘은 입력을 거절해요", () => {
    const text = "Title,Date\n" + "가".repeat(Math.floor(MAX_NETFLIX_BYTES / 3)) + ",2026-11-14";
    expect(() => analyzeNetflix(text, today)).toThrow("5MB");
  });

  test("작품명은 결과와 오류 문구에 노출하지 않아요", () => {
    const marker = "<script>가상작품명</script>";
    const text = "Title,Date\n" + marker + ",2026-11-23";
    expect(JSON.stringify(analyzeNetflix(text, today))).not.toContain(marker);
    expect(() => analyzeNetflix(text + "\n" + marker + ",bad", today)).toThrow(
      /^시청 날짜를 확인할 수 없어요\. 월과 일의 순서나 CSV 날짜 형식을 확인해 주세요\.$/,
    );
  });
});
