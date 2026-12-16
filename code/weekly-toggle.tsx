"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { setWeeklyDigest } from "./actions";
import styles from "./page.module.css";

export function WeeklyToggle({ enabled }: { enabled: boolean }) {
  const savedNow = useSearchParams().get("status") === "saved";
  const [visible, setVisible] = useState(savedNow);
  const button = useRef<HTMLButtonElement>(null);
  if (savedNow && !visible) setVisible(true);

  useEffect(() => {
    if (!savedNow) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("status");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    // 저장 뒤 포커스를 돌리되, 사용자가 이미 다른 곳으로 이동했으면 그대로 둬요.
    if (document.activeElement === document.body || document.activeElement === document.documentElement) {
      button.current?.focus();
    }
  }, [savedNow]);

  useLayoutEffect(() => () => setVisible(false), []);

  return (
    <div>
      <form action={setWeeklyDigest}>
        <button ref={button} type="submit" name="weeklyDigest" value={enabled ? "off" : "on"}
          aria-label={`주간 요약 메일 수신 ${enabled ? "켜짐" : "꺼짐"}`}
          aria-pressed={enabled} className={styles.toggle}>
          {enabled ? "켜짐" : "꺼짐"}
        </button>
      </form>
      <div role="status">
        {visible && <p className={styles.feedback}>설정을 저장했어요.</p>}
      </div>
    </div>
  );
}
