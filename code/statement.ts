import type { StatementMail } from "./gmail";

export type Entry = {
  date: string;
  merchant: string;
  amount: number;
  category: string;
};

// 분류를 사용자가 바로잡아도 같은 거래를 또 가져오지 않아요.
export function entryKey(entry: Entry): string {
  return [
    entry.date,
    entry.merchant.normalize("NFKC").replace(/\s/g, "").toLowerCase(),
    entry.amount,
  ].join("|");
}

function categorize(merchant: string): string {
  if (
    /넷플릭스|유튜브\s*프리미엄|디즈니\+|스포티파이|쿠팡\s*와우|netflix|youtube\s*premium|spotify|chatgpt|canva\s*pro/i.test(
      merchant,
    )
  )
    return "구독";
  if (/스타벅스|카페|커피|투썸|이디야|starbucks|coffee/i.test(merchant)) return "카페";
  if (/택시|버스|티머니|지하철|코레일|KTX|교통카드/i.test(merchant)) return "교통";
  if (/올리브영|무신사|다이소|백화점|쿠팡|쇼핑/.test(merchant)) return "쇼핑";
  if (/식당|식사|김밥|파스타|치킨|버거|국밥|떡볶이|배달의민족|배민|편의점|GS25|CU\b/i.test(merchant))
    return "식비";
  return "기타";
}

function transactionDate(input: string): string | null {
  const match = /^(20\d\d)([-./])(\d{1,2})\2(\d{1,2})(?: (?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?)?$/.exec(
    input,
  );
  if (!match) return null;
  const date = [match[1], match[3].padStart(2, "0"), match[4].padStart(2, "0")].join("-");
  const instant = Date.parse(date);
  return Number.isFinite(instant) && new Date(instant).toISOString().startsWith(date) ? date : null;
}

// 원화 단위가 없으면 금액인지 승인번호인지 알 수 없으므로 합산하지 않아요.
const money = /^(₩|KRW)?\s*([1-9]\d{0,8}|[1-9]\d{0,2}(?:,\d{3}){1,2})\s*(원|KRW)?$/i;
const summary =
  /합계|총액|총.{0,10}(?:금액|대금)|소계|잔액|한도|청구|예정|할인|혜택|포인트|이월|연체|수수료|카드대금|결제금액|납부|입금|대출|누계|누적|리볼빙|total|balance/i;

export function parseStatements(mails: StatementMail[]) {
  const unique = new Map<string, Entry>();
  const reversed = new Set<string>();
  let locked = 0,
    unsupported = 0,
    cancelled = 0,
    duplicates = 0;
  for (const { subject, text, attachment } of mails) {
    if (
      /광고|이벤트|프로모션|명세서\s*(신청|변경)/.test(subject) ||
      !/명세서|카드.{0,16}(청구서|이용내역)|card statement/i.test(subject)
    ) {
      unsupported++;
      continue;
    }
    if (
      /보안\s*(메일|명세서)|암호화|비밀번호\s*(입력|확인)|메일\s*확인\s*번호|password.protected/i.test(
        subject + "\n" + text,
      )
    ) {
      locked++;
      continue;
    }
    let found = false;
    let unitHeader = false;
    for (const raw of text.split(/\r\n?|\n/)) {
      if (raw.length > 400) continue;
      const line = raw.trim();
      const separator = line.includes("|") ? "|" : line.includes("\t") ? "\t" : / {2,}/;
      const cells = line.split(separator).map((value) => value.trim());
      if (cells.length < 3 || cells.length > 4) continue;
      const [when, merchant, price, status = ""] = cells;
      if (/^(이용일시?|결제일|승인일|거래일)$/.test(when)) {
        unitHeader =
          /^(가맹점명?|이용처|사용처)$/.test(merchant) && /^(이용|승인|결제)?금액\s*\(원\)$/.test(price);
        continue;
      }
      const date = transactionDate(when);
      if (
        !date ||
        !/[가-힣a-z]/i.test(merchant) ||
        merchant.length > 60 ||
        /[<>{}@]|https?:|[0-9* -]{12}/i.test(merchant) ||
        summary.test(merchant.replace(/\s/g, ""))
      )
        continue;
      const value = money.exec(price.replace(/^[-−]\s*/, ""));
      if (!value || !(value[1] || value[3] || unitHeader)) continue;
      const entry = {
        date,
        merchant,
        amount: Number(value[2].replaceAll(",", "")),
        category: categorize(merchant),
      };
      const key = entryKey(entry);
      if (/취소|환불|반품|철회/.test(merchant + status) || /^[-−]/.test(price)) {
        found = true;
        cancelled++;
        reversed.add(key);
        continue;
      }
      if (!/^(승인|정상|일시불|결제|사용|매입)?$/.test(status) || /거절|미승인|승인실패/.test(merchant))
        continue;
      found = true;
      if (unique.has(key)) duplicates++;
      else unique.set(key, entry);
    }
    if (!found) {
      if (attachment) locked++;
      else unsupported++;
    }
  }
  // 같은 날짜, 가맹점, 금액에 취소 행이 있으면 원승인도 후보에서 빼요.
  for (const key of reversed) unique.delete(key);
  return { entries: Array.from(unique.values()), locked, unsupported, cancelled, duplicates };
}
