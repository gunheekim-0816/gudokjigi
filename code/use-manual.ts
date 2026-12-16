"use client";

import { useMemo, useSyncExternalStore } from "react";
import { editManual, manualKey, parseManual } from "./manual";
import type { Entry } from "./statement";

const changed = "gudokjigi:manual-ledger-changed";
function subscribe(refresh: () => void) {
  window.addEventListener(changed, refresh);
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    window.removeEventListener(changed, refresh);
    window.removeEventListener("storage", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

function snapshot(id: string | null) {
  if (!id) return null;
  try {
    return window.localStorage.getItem(manualKey(id));
  } catch {
    return undefined;
  }
}

// 서버에는 거래를 보내지 않아요. 두 화면이 같은 브라우저의 계정별 원본을 구독해요.
export function useManual(id: string | null) {
  const raw = useSyncExternalStore(
    subscribe,
    () => snapshot(id),
    () => null,
  );
  return useMemo(() => {
    if (raw !== undefined) {
      try {
        return { rows: parseManual(raw), blocked: false };
      } catch {
        // 기존 데이터를 빈 목록으로 덮어쓰지 않아요.
      }
    }
    return { rows: [], blocked: true };
  }, [raw]);
}

export function changeManual(
  id: string,
  previous: Entry | null,
  next: Entry | null,
) {
  try {
    editManual(window.localStorage, id, previous, next);
    window.dispatchEvent(new Event(changed));
    return "";
  } catch (e) {
    return e instanceof Error &&
      !(e instanceof DOMException) &&
      !(e instanceof SyntaxError) &&
      !(e instanceof TypeError)
      ? e.message
      : "저장하지 못했어요. 브라우저의 저장 권한과 여유 공간을 확인해 주세요.";
  }
}
