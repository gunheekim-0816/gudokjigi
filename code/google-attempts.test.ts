import { expect, test, vi } from "vitest";
import { googleAttempts } from "./google-attempts";

test("두 화면은 시작 요청을 공유하되 409 뒤에는 새 난수를 써요", async () => {
  const start = vi.fn().mockResolvedValueOnce({ nonce: "first" }).mockResolvedValueOnce({ nonce: "next" });
  const attempts = googleAttempts(start);
  const [login, signup] = await Promise.all([attempts.get(), attempts.get()]);
  expect(login).toBe(signup);
  expect(await attempts.get()).toBe(login);
  expect(start).toHaveBeenCalledTimes(1);

  const response = Promise.withResolvers<Response>();
  attempts.consume(response.promise);
  expect(attempts.current(login!)).toBe(false);
  const next = attempts.get();
  await Promise.resolve();
  expect(start).toHaveBeenCalledTimes(1);
  response.resolve(new Response(null, { status: 409 }));
  expect(await next).toEqual({ nonce: "next" });
  expect(start).toHaveBeenCalledTimes(2);
});

test("시작 실패, 설정 누락, 제출 중 통신 실패가 다음 시도를 막지 않아요", async () => {
  const start = vi.fn().mockRejectedValueOnce(new Error()).mockResolvedValueOnce(null)
    .mockResolvedValueOnce({ nonce: "first" }).mockResolvedValueOnce({ nonce: "next" });
  const attempts = googleAttempts(start);
  await expect(attempts.get()).rejects.toThrow();
  expect(await attempts.get()).toBeNull();
  expect(await attempts.get()).toEqual({ nonce: "first" });
  attempts.consume(Promise.reject(new Error()));
  expect(await attempts.get()).toEqual({ nonce: "next" });
});
