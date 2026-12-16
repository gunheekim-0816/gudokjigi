export type Decal = { id: number; x: number; y: number; size: number; angle: number };
export type Note = {
  text: string;
  mood: number | null;
  ink: number;
  stamp: number | null;
  decals: Decal[];
};
export type Diary = { theme: number; paper: number; notes: Record<string, Note> };

export function emptyNote(): Note {
  return { text: "", mood: null, ink: 0, stamp: null, decals: [] };
}

export function emptyDiary(): Diary {
  return { theme: 0, paper: 0, notes: {} };
}

// 한국 날짜로 받은 문자열을 시간대 변환 없이 달력의 칸으로 나눠요.
export function calendarDays(month: string): (string | null)[] {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error("연월을 확인해 주세요.");
  const cursor = new Date(month + "-01T00:00:00Z");
  const days: (string | null)[] = Array(cursor.getUTCDay()).fill(null);
  do {
    days.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  } while (cursor.getUTCDate() !== 1);
  while (days.length % 7) days.push(null);
  return days;
}

function check(valid: boolean): asserts valid {
  if (!valid) throw new Error("소비 일기 형식을 확인해 주세요.");
}

function record(value: unknown, fields?: string[]): Record<string, unknown> {
  check(typeof value === "object" && value !== null && !Array.isArray(value));
  if (fields) check(Object.keys(value).every((key) => fields.includes(key)));
  return value as Record<string, unknown>;
}

function numberIn(value: unknown, min: number, max: number): number {
  check(typeof value === "number" && value >= min && value <= max);
  return value;
}

function index(value: unknown, max: number): number {
  check(Number.isInteger(value));
  return numberIn(value, 0, max);
}

function decal(value: unknown): Decal {
  const d = record(value, ["id", "x", "y", "size", "angle"]);
  return {
    id: index(d.id, 27),
    x: numberIn(d.x, 0, 100),
    y: numberIn(d.y, 0, 100),
    size: numberIn(d.size, 9, 36),
    angle: numberIn(d.angle, -360, 360),
  };
}

// 003-T005. 읽고 쓸 때 모두 검사하고, 거래와 계정 등이 섞이지 않도록 일기 필드만 복사해요.
function checkedDiary(value: unknown): Diary {
  const data = record(value, ["theme", "paper", "notes"]);
  const notes: Record<string, Note> = {};
  for (const [day, entry] of Object.entries(record(data.notes))) {
    check(/^\d{4}-\d{2}-\d{2}$/.test(day));
    const date = new Date(day + "T00:00:00Z");
    check(Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === day);
    const n = record(entry, ["text", "mood", "ink", "stamp", "decals"]);
    check(typeof n.text === "string" && n.text.length <= 230);
    check(Array.isArray(n.decals) && n.decals.length <= 15);
    notes[day] = {
      text: n.text,
      mood: n.mood === null ? null : index(n.mood, 4),
      ink: index(n.ink, 5),
      stamp: n.stamp === null ? null : index(n.stamp, 27),
      decals: Array.from(n.decals, decal),
    };
  }
  return { theme: index(data.theme, 7), paper: index(data.paper, 3), notes };
}

function storageKey(key: string): string {
  check(typeof key === "string" && /^[A-Za-z0-9_-]+$/.test(key));
  return "gudokjigi:diary:v1:" + key;
}

// 공용 시연은 null을 넘겨 브라우저 저장소에 접근하지 않아요.
export function loadDiary(key: string | null): Diary {
  if (key === null) return emptyDiary();
  const raw = window.localStorage.getItem(storageKey(key));
  return raw === null ? emptyDiary() : checkedDiary(JSON.parse(raw));
}

export function saveDiary(key: string | null, diary: Diary): void {
  if (key !== null) window.localStorage.setItem(storageKey(key), JSON.stringify(checkedDiary(diary)));
}

export function clearDiary(key: string | null): void {
  if (key !== null) window.localStorage.removeItem(storageKey(key));
}
