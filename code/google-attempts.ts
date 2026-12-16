// 로그인과 가입 화면이 같은 시작 쿠키를 써요. 이전 응답이 쿠키를 지운 뒤에만
// 다음 쿠키를 발급해요. 통신 오류 때도 이미 제출한 난수는 다시 쓰지 않아요.
export function googleAttempts<T extends object>(start: () => Promise<T | null>) {
  let pending: Promise<T | null> | undefined;
  let unused: T | null = null;
  let finished = Promise.resolve();

  async function prepare() {
    await finished;
    try {
      unused = await start();
      return unused;
    } finally {
      pending = undefined;
    }
  }

  return {
    get: () => unused ? Promise.resolve(unused) : (pending ??= prepare()),
    current: (challenge: T) => unused === challenge,
    consume(request: Promise<unknown>) {
      unused = null;
      finished = request.then(() => undefined, () => undefined);
    },
  };
}
