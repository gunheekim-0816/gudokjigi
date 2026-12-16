// 004-T002. 관측 불가와 사용량 0을 구분하고, 다음 갱신부터의 비용만 보여 줘요.
import type { UpcomingPayment } from "../dal/dashboard";

export type Plan = Pick<
  UpcomingPayment,
  "id" | "serviceId" | "category" | "name" | "planName" | "period" | "priceKrw" | "nextBillingOn" | "inTrial"
>;
export type UsageRow = Plan & { minutes: number | null; observedDays: number };

export function isNetflix(plan: Plan) {
  return (
    plan.serviceId === "netflix" ||
    (plan.serviceId === null && /^(넷플릭스|netflix)$/i.test(plan.name.trim()))
  );
}
export function reviewable(plan: Plan) {
  return !plan.inTrial && Number.isSafeInteger(plan.priceKrw) && plan.priceKrw > 0;
}
export function dormant(row: UsageRow) {
  return row.observedDays === 30 && row.minutes === 0 && reviewable(row);
}
export function estimate(plans: Plan[]) {
  const seen = new Set<string>();
  let yearly = 0;
  for (const plan of plans) {
    if (seen.has(plan.id) || !reviewable(plan)) continue;
    yearly += plan.period === "month" ? plan.priceKrw * 12 : plan.priceKrw;
    seen.add(plan.id);
  }
  return { yearly, monthly: Math.round(yearly / 12), count: seen.size };
}

export function csvCandidate(
  plan: Plan | undefined,
  result: { count: number; total: number; start: string; last: string | null } | null,
  confirmed: boolean,
) {
  if (!confirmed || !plan || !isNetflix(plan) || !reviewable(plan) || !result) return false;
  return result.total > 0 && result.count === 0 && !!result.last && result.last < result.start;
}

export function windowStart(today: string) {
  const date = new Date(today + "T00:00:00.000Z");
  date.setUTCDate(date.getUTCDate() - 29);
  return date.toISOString().slice(0, 10);
}
