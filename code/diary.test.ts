import { afterEach, describe, expect, test, vi } from "vitest";
import {
  calendarDays, clearDiary, emptyDiary, emptyNote, loadDiary, saveDiary,
  type Diary,
} from "./diary";

const sticker = { id: 27, x: 0, y: 93.75, size: 36, angle: -360 };
const note = { text: "산책한 날", mood: 4, ink: 5, stamp: 0, decals: [sticker] };
const diary: Diary = { theme: 7, paper: 3, notes: { "2026-12-13": note } };

function browser() {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => data.set(key, value),
      removeItem: (key: string) => data.delete(key),
    },
  });
  return data;
}

afterEach(() => vi.unstubAllGlobals());

describe("003-T005 소비 일기", () => {
  test("12월 1일은 화요일이고 마지막 날은 목요일이에요", () => {
    const days = calendarDays("2026-12");
    expect(days).toHaveLength(35);
    expect(days.slice(0, 3)).toEqual([null, null, "2026-12-01"]);
    expect(days.slice(-3)).toEqual(["2026-12-31", null, null]);
  });

  test("윤달과 네 줄, 여섯 줄인 달을 구분해요", () => {
    expect(calendarDays("2024-02").filter(Boolean)).toHaveLength(29);
    expect(calendarDays("2026-02")).toHaveLength(28);
    expect(calendarDays("2026-08")).toHaveLength(42);
    expect(() => calendarDays("2026-13")).toThrow();
  });

  test("공용 시연에서는 저장소 접근 자체가 없어요", () => {
    vi.stubGlobal("window", { get localStorage() { throw new Error("접근 금지"); } });
    saveDiary(null, diary);
    expect(loadDiary(null)).toEqual(emptyDiary());
    clearDiary(null);
    expect(() => saveDiary("7", diary)).toThrow();
    expect(() => loadDiary("7")).toThrow();
    expect(() => clearDiary("7")).toThrow();
  });

  test("다른 계정의 일기를 읽거나 지우지 않아요", () => {
    const data = browser();
    saveDiary("7", diary);
    expect(loadDiary("8")).toEqual(emptyDiary());
    saveDiary("8", { ...emptyDiary(), notes: { "2024-02-29": emptyNote() } });
    clearDiary("8");
    expect(loadDiary("7")).toEqual(diary);
    expect([...data.values()]).toEqual([JSON.stringify(diary)]);
    clearDiary("7");
    expect(data.size).toBe(0);
  });

  test("달력 스티커와 일기 안의 스티커는 따로 저장하고 지울 수 있어요", () => {
    browser();
    const day = "2026-12-13";
    expect(emptyNote().stamp).toBeNull();
    saveDiary("7", diary);
    const saved = loadDiary("7");
    expect(saved.notes[day].stamp).toBe(0);
    saved.notes[day].stamp = null;
    saveDiary("7", saved);
    expect(loadDiary("7").notes[day]).toEqual({ ...note, stamp: null });
    saved.notes[day].stamp = 27;
    saved.notes[day].decals = [];
    saveDiary("7", saved);
    expect(loadDiary("7").notes[day]).toEqual({ ...note, stamp: 27, decals: [] });
  });

  test("손상된 기록은 그대로 두고 읽기 오류를 알려요", () => {
    const data = browser();
    saveDiary("7", diary);
    const key = [...data.keys()][0];
    const noStamp = { ...diary, notes: { "2026-12-13": { ...note, stamp: undefined } } };
    for (const raw of ["{", "null", JSON.stringify({ ...diary, budget: 300 }), JSON.stringify(noStamp)]) {
      data.set(key, raw);
      expect(() => loadDiary("7")).toThrow();
      expect(data.get(key)).toBe(raw);
    }
  });

  test("거래와 계정 정보, 유효하지 않은 날짜와 꾸미기 값은 저장하지 않아요", () => {
    browser();
    saveDiary("7", diary);
    const invalid = [
      { ...diary, userId: "7" },
      { ...diary, theme: 8 },
      { ...diary, paper: -1 },
      { ...diary, notes: { "2026-02-29": note } },
      { ...diary, notes: { constructor: note } },
      ...[
        { text: "가".repeat(231) }, { amount: 500 }, { ink: 6 }, { mood: 1.2 },
        { stamp: -1 }, { stamp: 28 }, { stamp: 2.5 },
        { decals: Array(16).fill(sticker) },
        ...[{ id: 28 }, { x: NaN }, { y: 101 }, { angle: -361 }, { size: 8 }, { token: "예시" }]
          .map((patch) => ({ decals: [{ ...sticker, ...patch }] })),
      ].map((patch) => ({ ...diary, notes: { "2026-12-13": { ...note, ...patch } } })),
    ];
    for (const value of invalid) expect(() => saveDiary("7", value)).toThrow();
    expect(loadDiary("7")).toEqual(diary);
  });
});
