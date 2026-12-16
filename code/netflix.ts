// 004-T001. 파일은 브라우저에서만 읽어요. 결과와 오류에 작품명과 원문을 남기지 않아요.
export const MAX_NETFLIX_BYTES = 5 * 1024 * 1024;
export type NetflixDateOrder = "auto" | "mdy" | "dmy";
export type NetflixAnalysis = {
  count: number;
  days: number;
  last: string | null;
  start: string;
  end: string;
  total: number;
};

const badRow = "시청 기록에 비어 있거나 잘못된 행이 있어요. 넷플릭스에서 전체 CSV를 다시 받아 주세요.";
const badDate = "시청 날짜를 확인할 수 없어요. 월과 일의 순서나 CSV 날짜 형식을 확인해 주세요.";

// 한 번에 한 행만 읽어요. 따옴표로 감싼 제목에는 쉼표, 줄바꿈, 겹따옴표가 들어갈 수 있어요.
function* records(text: string) {
  const separator = text.match(/[,;]/)?.[0] ?? ",";
  let pos = 0;
  function readField(): string {
    while (text[pos] === " " || text[pos] === "\t") pos++;
    if (text[pos] !== '"') {
      const start = pos;
      while (pos < text.length && text[pos] !== separator && text[pos] !== "\r" && text[pos] !== "\n") {
        if (text[pos] === '"') throw new Error(badRow);
        pos++;
      }
      return text.slice(start, pos).trim();
    }
    const start = ++pos;
    while (pos < text.length) {
      if (text[pos++] !== '"') continue;
      if (text[pos] === '"') {
        pos++;
        continue;
      }
      const value = text
        .slice(start, pos - 1)
        .replaceAll('""', '"')
        .trim();
      while (text[pos] === " " || text[pos] === "\t") pos++;
      return value;
    }
    throw new Error(badRow);
  }

  while (pos < text.length) {
    while (pos < text.length && /[ \t\r\n]/.test(text[pos])) pos++;
    if (pos === text.length) break;
    const left = readField();
    if (text[pos++] !== separator) throw new Error(badRow);
    const right = readField();
    if (!left || !right || (pos < text.length && text[pos] !== "\r" && text[pos] !== "\n")) {
      throw new Error(badRow);
    }
    yield [left, right];
  }
}

function isoDay(year: number, month: number, day: number) {
  if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) return null;
  const value = new Date(Date.UTC(year, month - 1, day));
  return value.getUTCDate() === day ? value.toISOString().slice(0, 10) : null;
}

function dateChoices(raw: string) {
  if (raw.length > 40) throw new Error(badDate);
  const ymd = /^(\d{4})\s*([./-])\s*(\d{1,2})\s*\2\s*(\d{1,2})\.?$/.exec(raw);
  const ko = /^(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일$/.exec(raw);
  if (ymd || ko) {
    const value = ymd
      ? isoDay(Number(ymd[1]), Number(ymd[3]), Number(ymd[4]))
      : isoDay(Number(ko![1]), Number(ko![2]), Number(ko![3]));
    return { mdy: value, dmy: value };
  }

  const date = /^(\d{1,2})\s*([./-])\s*(\d{1,2})\s*\2\s*(\d{4}|\d{2})$/.exec(raw);
  if (!date) throw new Error(badDate);
  const a = Number(date[1]);
  const b = Number(date[3]);
  const year = Number(date[4]) + (date[4].length === 2 ? 2000 : 0);
  return { mdy: isoDay(year, a, b), dmy: isoDay(year, b, a) };
}

function windowStats(start: string, end: string) {
  const watched = new Set<string>();
  let count = 0;
  let last: string | null = null;
  return {
    add(day: string) {
      if (!last || day > last) last = day;
      if (day >= start && day <= end) {
        count++;
        watched.add(day);
      }
    },
    result(total: number): NetflixAnalysis {
      if (last && last > end)
        throw new Error("오늘보다 뒤의 시청 날짜가 있어요. 파일과 날짜 순서를 확인해 주세요.");
      return { count, days: watched.size, last, start, end, total };
    },
  };
}

/** 오늘은 한국 날짜를 YYYY-MM-DD로 받아요. 기준일을 포함한 달력 날짜 30개를 세요. */
export function analyzeNetflix(
  text: string,
  today: string,
  order: NetflixDateOrder = "auto",
): NetflixAnalysis {
  if (text.length > MAX_NETFLIX_BYTES || new TextEncoder().encode(text).length > MAX_NETFLIX_BYTES) {
    throw new Error("5MB 이하의 넷플릭스 시청 기록 CSV를 선택해 주세요.");
  }
  if (text.includes("\u0000") || text.includes("\ufffd"))
    throw new Error("UTF-8 형식의 CSV를 선택해 주세요.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today) || dateChoices(today).mdy !== today) throw new Error(badDate);
  const start = new Date(Date.parse(today + "T00:00:00Z") - 29 * 86400000).toISOString().slice(0, 10);
  const rows = records(text.replace(/^\uFEFF/, ""));
  const header = rows.next().value?.map((name) => name.toLowerCase().replace(/\s/g, ""));
  const title = header?.findIndex((s) => ["title", "제목", "타이틀", "콘텐츠제목", "작품명"].includes(s));
  const date = header?.findIndex((s) => ["date", "날짜", "시청날짜", "시청일", "시청일자"].includes(s));
  if (title === undefined || title < 0 || date === undefined || date < 0) {
    throw new Error("제목과 날짜 두 열이 있는 넷플릭스 프로필의 시청 기록 CSV를 선택해 주세요.");
  }

  // 날짜 순서를 파일 전체에서 대조해요. 두 해석이 모두 가능하면 임의로 정하지 않아요.
  let mdy = order === "dmy" ? null : windowStats(start, today);
  let dmy = order === "mdy" ? null : windowStats(start, today);
  let ambiguous = false;
  let total = 0;
  for (const row of rows) {
    const choice = dateChoices(row[date]);
    if (!choice.mdy) mdy = null;
    else mdy?.add(choice.mdy);
    if (!choice.dmy) dmy = null;
    else dmy?.add(choice.dmy);
    if (!mdy && !dmy) throw new Error(badDate);
    if (choice.mdy !== choice.dmy) ambiguous = true;
    total++;
  }
  if (!total) throw new Error("시청 기록이 비어 있어요. 전체 기록이 있는 CSV를 선택해 주세요.");
  if (mdy && dmy && ambiguous)
    throw new Error("날짜 순서가 모호해요. 월/일/년 또는 일/월/년을 선택해 주세요.");
  return (mdy ?? dmy)!.result(total);
}
