import assert from "node:assert/strict";
import { test } from "vitest";
import { buildSubscriptionInAppNotice, buildSubscriptionMail, notificationKey } from "./notify";
import type { SubscriptionNotice } from "./notify";

const payment: SubscriptionNotice = {
  kind: "payment_due",
  subscriptionId: "42",
  dueOn: "2026-12-01",
  serviceName: "예시 서비스",
  priceKrw: 13_500,
};
const trial: SubscriptionNotice = { ...payment, kind: "trial_end" };
const app = "https://app.example.test";

test("같은 알림은 같은 중복 키를 만들어요", () => {
  assert.equal(notificationKey(payment), "payment_due:42:2026-12-01:email");
  assert.equal(notificationKey(payment), notificationKey({ ...payment }));
});
test("종류, 날짜, 구독, 경로가 다르면 키도 달라요", () => {
  assert.equal(new Set([
    notificationKey(payment), notificationKey(trial), notificationKey(payment, "in_app"),
    notificationKey({ ...payment, subscriptionId: "43" }),
    notificationKey({ ...payment, dueOn: "2026-12-02" }),
  ]).size, 5);
});
test("bigint 구독 ID는 숫자로 바꾸지 않아요", () => {
  assert.equal(notificationKey({ ...payment, subscriptionId: "9223372036854775807" }),
    "payment_due:9223372036854775807:2026-12-01:email");
});
test("올바르지 않은 구독 ID는 거절해요", () => {
  for (const subscriptionId of ["0", "01", "-1", "42:email", "42\n", "9223372036854775808"]) {
    assert.throws(() => notificationKey({ ...payment, subscriptionId }), RangeError);
  }
});
test("결제 3일 전에는 남은 날, 금액, 날짜, 링크가 들어가요", () => {
  const { title, body } = buildSubscriptionMail(payment, "2026-11-28", app);
  assert.match(title, /13,500원.*3일 뒤\(12월 1일\)/);
  assert.match(body, /결제일: 12월 1일/);
  assert.match(body, /남은 날: 3일/);
  assert.ok(body.includes(`${app}/subscriptions/42/checkin?billing=2026-12-01`));
  assert.ok(body.includes(`구독 상세: ${app}/subscriptions/42`));
});
test("재시도할 때 오늘 기준으로 제목과 본문을 다시 만들어요", () => {
  for (const [today, expected] of [["2026-11-29", "2일"], ["2026-11-30", "1일"], ["2026-12-01", "오늘"]]) {
    const { title, body } = buildSubscriptionMail(payment, today, app);
    assert.ok(title.includes(expected));
    assert.ok(body.includes(`남은 날: ${expected}`));
    assert.ok(!title.includes("3일 뒤"));
    assert.equal(notificationKey(payment), "payment_due:42:2026-12-01:email");
  }
});
test("결제 당일은 오늘로 표시해요", () => {
  const mail = buildSubscriptionMail(payment, payment.dueOn, app);
  assert.match(mail.title, /오늘\(12월 1일\)/);
  assert.doesNotMatch(mail.title, /0일 뒤/);
});
test("12월에서 다음 해 1월로 넘어가는 날짜를 계산해요", () => {
  const { title } = buildSubscriptionMail({ ...payment, dueOn: "2027-01-01" }, "2026-12-31", app);
  assert.match(title, /1일 뒤\(2027년 1월 1일\)/);
});
test("윤년의 2월 29일도 계산해요", () => {
  assert.match(buildSubscriptionMail({ ...payment, dueOn: "2028-03-01" }, "2028-02-28", app).title, /2일 뒤/);
});
test("무료체험 알림에는 이후 금액, 이용 확인 링크, 해지 방법 링크가 있어요", () => {
  const { title, body } = buildSubscriptionMail(trial, "2026-11-28", app);
  assert.match(title, /무료체험이 3일 뒤/);
  assert.match(body, /체험 뒤 결제 금액: 13,500원/);
  assert.ok(body.includes(`${app}/subscriptions/42/checkin?billing=2026-12-01`));
  assert.ok(body.includes(`${app}/subscriptions/42/cancel`));
});
test("무료체험 재시도에서도 남은 날을 바꿔요", () => {
  const mail = buildSubscriptionMail(trial, "2026-11-30", app);
  assert.match(mail.title, /1일 뒤/);
  assert.match(mail.body, /남은 날: 1일/);
});
test("메일이 가지 않은 앱 안 알림과 결과 모름을 구분해요", () => {
  for (const notice of [payment, trial]) {
    const failed = buildSubscriptionInAppNotice(notice, false);
    const unknown = buildSubscriptionInAppNotice(notice, true);
    assert.match(failed.body, /보내지 못해 여기에 알려요/);
    assert.match(unknown.body, /갔는지 확인하지 못해 여기에도 알려요/);
    assert.equal(failed.title, unknown.title);
  }
});
test("앱 안 알림에는 상대 날짜가 없고 연월일이 남아요", () => {
  for (const notice of [payment, trial]) {
    const { title, body } = buildSubscriptionInAppNotice(notice, true);
    assert.match(title, /2026년 12월 1일/);
    assert.match(body, /2026년 12월 1일/);
    assert.doesNotMatch(`${title} ${body}`, /오늘|내일|\d일 뒤/);
  }
});
test("결제일이 지난 알림은 메일로 만들지 않되 앱 안 알림은 만들 수 있어요", () => {
  assert.throws(() => buildSubscriptionMail(payment, "2026-12-02", app), RangeError);
  assert.match(buildSubscriptionInAppNotice(payment, false).body, /2026년 12월 1일/);
});
test("원화 0원과 연 금액도 그대로 표시해요", () => {
  assert.match(buildSubscriptionMail({ ...payment, priceKrw: 0 }, payment.dueOn, app).title, /0원/);
  assert.match(buildSubscriptionMail({ ...payment, priceKrw: 129_000 }, payment.dueOn, app).title, /129,000원/);
});
test("존재하지 않는 날짜와 잘못된 모양은 거절해요", () => {
  for (const dueOn of ["2026-02-29", "2026-04-31", "2026-12-32", "2026-1-01", "0000-01-01", "2026-00-01"]) {
    assert.throws(() => notificationKey({ ...payment, dueOn }), RangeError);
  }
  assert.throws(() => buildSubscriptionMail(payment, "2026-11-31", app), RangeError);
});
test("금액 범위를 확인해요", () => {
  for (const priceKrw of [-1, 1.5, 10_000_000, Infinity, NaN]) {
    assert.throws(() => buildSubscriptionMail({ ...payment, priceKrw }, payment.dueOn, app), RangeError);
  }
});
test("메일 제목에 줄바꿈과 제어 문자가 들어가지 않아요", () => {
  for (const serviceName of ["", "  ", "서비스\r\nBcc: test@example.test", "서비스\0"]) {
    assert.throws(() => buildSubscriptionMail({ ...payment, serviceName }, payment.dueOn, app), RangeError);
  }
});
test("앱 주소는 http 또는 https의 사이트 주소로만 받아요", () => {
  for (const url of ["javascript:alert(1)", "https://test.example/path", "https://test.example/?next=other", "https://test.example/#hash", "https://user:pass@test.example", "invalid"]) {
    assert.throws(() => buildSubscriptionMail(payment, payment.dueOn, url), RangeError);
  }
  assert.ok(buildSubscriptionMail(payment, payment.dueOn, "http://localhost:3000/").body.includes("http://localhost:3000/subscriptions/42/checkin?billing=2026-12-01"));
  assert.ok(buildSubscriptionMail(payment, payment.dueOn, `${app}/`).body.includes(`${app}/subscriptions/42/checkin?billing=2026-12-01`));
});

test("잘못된 알림 종류와 경로는 거절해요", () => {
  assert.throws(() => notificationKey({ ...payment, kind: "other" as SubscriptionNotice["kind"] }), RangeError);
  assert.throws(() => notificationKey(payment, "other" as "email"), RangeError);
});


test("결제일이 바뀌어도 알림 링크에는 알림이 가리키는 날짜를 붙여요", () => {
  for (const kind of ["payment_due", "trial_end"] as const) {
    const mail = buildSubscriptionMail({ ...payment, kind, dueOn: "2027-01-01" }, "2026-12-31", app);
    assert.ok(mail.body.includes(`${app}/subscriptions/42/checkin?billing=2027-01-01`));
  }
});
test("앱 주소 설정 전에는 저장용 상대 링크를 만들어요", () => {
  const mail = buildSubscriptionMail(payment, payment.dueOn, null);
  assert.ok(mail.body.includes("/subscriptions/42/checkin?billing=2026-12-01"));
  assert.doesNotMatch(mail.body, /https?:\/\//);
});

test("등록 가능한 유니코드 줄 구분 문자는 알림을 막지 않고 공백으로 표시해요", () => {
  for (const kind of ["payment_due", "trial_end"] as const) {
    for (const separator of ["\u2028", "\u2029"]) {
      const notice = { ...payment, kind, serviceName: "서비스" + separator + "이름" };
      for (const content of [
        buildSubscriptionMail(notice, "2026-11-28", app),
        buildSubscriptionInAppNotice(notice, false),
        buildSubscriptionInAppNotice(notice, true),
      ]) {
        assert.match(content.title, /서비스 이름/);
        assert.match(content.body, /서비스 이름/);
        assert.doesNotMatch(content.title + content.body, /[\u2028\u2029]/u);
      }
    }
  }
});
test("메일 제목을 설계 5.5의 예시와 맞춰요", () => {
  assert.equal(buildSubscriptionMail(payment, "2026-11-28", app).title, "예시 서비스 13,500원이 3일 뒤(12월 1일) 결제돼요");
  assert.equal(buildSubscriptionMail(trial, "2026-11-28", app).title, "예시 서비스 무료체험이 3일 뒤(12월 1일) 끝나요");
});
