"use client";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      sessionStorage.setItem("gudokjigi.tab-theme", next);
    } catch {
      // 저장을 차단한 브라우저에서도 현재 화면의 선택은 적용한다.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle}>
      <span className="theme-moon" title="라이트 모드로 전환">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M20.5 14.4A9 9 0 0 1 9.6 3.5a9 9 0 1 0 10.9 10.9Z" />
        </svg>
        <span className="sr">라이트 모드로 전환</span>
      </span>
      <span className="theme-sun" title="다크 모드로 전환">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
        <span className="sr">다크 모드로 전환</span>
      </span>
    </button>
  );
}
