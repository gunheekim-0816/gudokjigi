// T026: 결제 전 알림과 무료체험 종료 알림의 중복 키, 메일, 앱 안 알림 문구.
// 대상 선택과 발송은 T027, 주간 요약 메일은 T038에서 맡아요.
// 모든 날짜는 KST의 YYYY-MM-DD 문자열이에요. 오늘은 billing.ts의 kstDateOf로 구해 넘겨요.
// DB, 환경 변수, 네트워크, 현재 시각을 직접 읽지 않아요.

export type SubscriptionNoticeKind = "payment_due" | "trial_end";
export type NoticeChannel = "email" | "in_app";

export type SubscriptionNoticeKey = {
  kind: SubscriptionNoticeKind;
  /** DB의 bigint id를 문자열 그대로 넘겨요. */
  subscriptionId: string;
  /** 결제일 또는 체험 종료일(KST). */
  dueOn: string;
};

export type SubscriptionNotice = SubscriptionNoticeKey & {
  serviceName: string;
  /** 사용자가 실제로 내는 금액. 연 구독이면 연 금액이에요. */
  priceKrw: number;
};

export type NoticeContent = {
  title: string;
  body: string;
};

const DAY_MS = 86_400_000;
const MAX_BIGINT_ID = "9223372036854775807";
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** KST 날짜 사이의 일수만 구할 수 있도록 날짜를 UTC 자정으로 놓아요. 실제 시각을 변환하는 것이 아니에요. */
function dateTime(date: string): number {
  if (typeof date !== "string" || !DATE_PATTERN.test(date) || date.startsWith("0000")) {
    throw new RangeError("날짜는 YYYY-MM-DD 형식이어야 해요.");
  }
  const value = Date.parse(`${date}T00:00:00.000Z`);
  if (!Number.isFinite(value) || new Date(value).toISOString().slice(0, 10) !== date) {
    throw new RangeError("실제로 있는 날짜를 넣어 주세요.");
  }
  return value;
}

function assertKey(notice: SubscriptionNoticeKey): void {
  if (notice.kind !== "payment_due" && notice.kind !== "trial_end") {
    throw new RangeError("알림 종류가 올바르지 않아요.");
  }
  const id = notice.subscriptionId;
  if (typeof id !== "string" || !/^[1-9]/.test(id) || /\D/.test(id) || id.length > 19 ||
      (id.length === 19 && id > MAX_BIGINT_ID)) {
    throw new RangeError("구독 id가 올바르지 않아요.");
  }
  dateTime(notice.dueOn);
}

/** 이름은 DB에서 읽은 값이지만 메일 제목에도 쓰므로 제어 문자는 받지 않아요. */
function assertNotice(notice: SubscriptionNotice): void {
  assertKey(notice);
  if (typeof notice.serviceName !== "string" || !notice.serviceName.trim()) {
    throw new RangeError("서비스 이름을 넣어 주세요.");
  }
  for (const character of notice.serviceName) {
    const code = character.charCodeAt(0);
    if (code < 32 || (code >= 127 && code <= 159)) {
      throw new RangeError("서비스 이름에 줄바꿈이나 제어 문자를 쓸 수 없어요.");
    }
  }
  if (!Number.isSafeInteger(notice.priceKrw) || notice.priceKrw < 0 || notice.priceKrw > 9_999_999) {
    throw new RangeError("금액은 0~9,999,999원의 정수여야 해요.");
  }
}

/** 설계 8.3: 알림 종류, 구독, 알리는 날짜, 경로마다 키가 하나예요. */
export function notificationKey(
  notice: SubscriptionNoticeKey,
  channel: NoticeChannel = "email",
): string {
  assertKey(notice);
  if (channel !== "email" && channel !== "in_app") {
    throw new RangeError("알림 경로가 올바르지 않아요.");
  }
  return `${notice.kind}:${notice.subscriptionId}:${notice.dueOn}:${channel}`;
}

/** 날짜를 고정해 적어요. 앱 안 알림은 나중에 읽어도 날짜가 달라 보이지 않아야 해요. */
function dateLabel(date: string, includeYear = true): string {
  dateTime(date);
  const [year, month, day] = date.split("-").map(Number);
  return `${includeYear ? `${year}년 ` : ""}${month}월 ${day}일`;
}

function won(amount: number): string {
  return `${amount.toLocaleString("ko-KR")}원`;
}

/** 등록할 수 있는 유니코드 줄 구분 문자는 알림 문구에서 공백으로 표시해요. */
export function noticeServiceName(name: string): string {
  return name.replace(/[\u2028\u2029]/gu, " ");
}

function subject(notice: SubscriptionNotice): string {
  const name = noticeServiceName(notice.serviceName);
  return notice.kind === "payment_due"
    ? `${name} ${won(notice.priceKrw)}`
    : `${name} 무료체험`;
}

/** 설정한 앱의 주소에서만 링크를 만들어요. 환경 변수는 부르는 서버 코드에서 읽어요. */
function appOrigin(appUrl: string | null): string {
  // 앱 주소 설정 전에는 저장용 문구에 상대 경로만 남겨요. 실제 발송은 유효한 앱 주소가 있을 때만 해요.
  if (appUrl === null) return "";
  let url: URL;
  try {
    url = new URL(appUrl);
  } catch {
    throw new RangeError("APP_URL에 앱 주소를 넣어 주세요.");
  }
  if ((url.protocol !== "https:" && url.protocol !== "http:") || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash) {
    throw new RangeError("APP_URL은 경로가 없는 http 또는 https 앱 주소여야 해요.");
  }
  return url.origin;
}

/** 설계 5.5: 메일을 보낼 때마다 보내는 날의 날짜로 제목과 본문을 다시 만들어요. */
export function buildSubscriptionMail(
  notice: SubscriptionNotice,
  today: string,
  appUrl: string | null,
): NoticeContent {
  assertNotice(notice);
  const days = Math.round((dateTime(notice.dueOn) - dateTime(today)) / DAY_MS);
  // 지난 알림은 메일로 보내지 않는 것이 8.3의 규칙이에요. 대상 선택은 T027이 맡아요.
  if (days < 0) throw new RangeError("지난 날짜의 알림은 메일로 만들지 않아요.");
  const date = dateLabel(notice.dueOn, notice.dueOn.slice(0, 4) !== today.slice(0, 4));
  const when = days === 0 ? `오늘(${date})` : `${days}일 뒤(${date})`;
  const origin = appOrigin(appUrl);
  const detail = `${origin}/subscriptions/${notice.subscriptionId}`;
  // T031과 정한 결제일을 전달해 예전 알림에서 현재 결제로 이동했을 때 안내할 수 있게 해요.
  const checkin = `${detail}/checkin?billing=${notice.dueOn}`;
  const price = won(notice.priceKrw);
  const title = notice.kind === "payment_due"
    ? `${subject(notice)}이 ${when} 결제돼요`
    : `${subject(notice)}이 ${when} 끝나요`;
  const body = notice.kind === "payment_due"
    ? [
        `서비스: ${noticeServiceName(notice.serviceName)}`,
        `결제 금액: ${price}`,
        `결제일: ${date}`,
        `남은 날: ${days === 0 ? "오늘" : `${days}일`}`,
        "",
        `이번 달 얼마나 썼나요? ${checkin}`,
        `구독 상세: ${detail}`,
      ].join("\n")
    : [
        `서비스: ${noticeServiceName(notice.serviceName)}`,
        `무료체험 종료일: ${date}`,
        `남은 날: ${days === 0 ? "오늘" : `${days}일`}`,
        `체험 뒤 결제 금액: ${price}`,
        "",
        `이번 달 얼마나 썼나요? ${checkin}`,
        `해지 방법 확인: ${detail}/cancel`,
      ].join("\n");
  return { title, body };
}

/** 설계 8.3: 날짜가 지난 뒤에도 읽을 수 있는 앱 안 알림. maybeSent는 발송 이력에서 T027이 정해요. */
export function buildSubscriptionInAppNotice(
  notice: SubscriptionNotice,
  maybeSent: boolean,
): NoticeContent {
  assertNotice(notice);
  if (typeof maybeSent !== "boolean") throw new RangeError("메일 발송 여부가 올바르지 않아요.");
  const date = dateLabel(notice.dueOn);
  const title = notice.kind === "payment_due"
    ? `${subject(notice)} 결제일: ${date}`
    : `${subject(notice)} 종료일: ${date}`;
  const detail = notice.kind === "payment_due"
    ? `${subject(notice)} 결제일은 ${date}이에요.`
    : `${subject(notice)} 종료일은 ${date}이에요. 체험 뒤 결제 금액은 ${won(notice.priceKrw)}이에요.`;
  const reason = maybeSent
    ? "알림 메일이 갔는지 확인하지 못해 여기에도 알려요."
    : "알림 메일을 보내지 못해 여기에 알려요.";
  return { title, body: `${detail} ${reason}` };
}
