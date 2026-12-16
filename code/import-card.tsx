"use client";

import { unstable_rethrow } from "next/navigation";
import { startTransition, useEffect, useRef, useState, type MouseEvent } from "react";
import { importDemoReceipts } from "./actions";
import s from "./import-card.module.css";

const messages = {
  idle: "예시 영수증에서 구독료와 결제일을 찾아요.",
  open: "예시 영수증을 열고 있어요.",
  read: "구독료와 결제일을 확인하고 있어요.",
  apply: "대시보드에 반영하고 있어요.",
  error: "불러오지 못했어요. 다시 시도해 주세요.",
};

function Envelope() {
  return (
    <svg className={s.mail} viewBox="0 0 96 88" aria-hidden="true" focusable="false">
      <path fill="#096657" d="M12 39q0-3 4-6L43 15q5-3 10 0l27 18q4 3 4 6v34H12Z" />
      <g className={s.paper}>
        <rect x="23" y="17" width="50" height="47" rx="6" fill="#fff" stroke="#a8ded0" />
        <path stroke="#096657" strokeWidth="4" strokeLinecap="round" d="M32 27h12" />
        <path stroke="#b2d7c4" strokeWidth="3" strokeLinecap="round" d="M32 36h24m6 0h2m-32 7h16m14 0h2" />
        <path className={s.scan} d="M20 24h56" stroke="#096657" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <path fill="#55ba9c" d="m12 36 43 25-28 17h-7q-8 0-8-8Z" />
      <path fill="#35a587" d="M84 36 41 61l28 17h7q8 0 8-8Z" />
      <path fill="#85d5bc" d="M13 74 43 55q5-3 10 0l30 19q-2 4-8 4H21q-6 0-8-4Z" />
      <path className={s.star} fill="currentColor" d="M83 5q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10Z" />
    </svg>
  );
}

export function ImportCard() {
  const [phase, setPhase] = useState<keyof typeof messages>("idle");
  const busy = phase !== "idle" && phase !== "error";
  const job = useRef({ locked: false, read: 0, apply: 0 });
  useEffect(() => {
    const current = job.current;
    // Next가 화면을 캐시해 뒀다가 뒤로 가기로 복원해도 다시 누를 수 있게 해요.
    function reset() {
      window.clearTimeout(current.read);
      window.clearTimeout(current.apply);
      current.locked = false;
      setPhase("idle");
    }
    window.addEventListener("pagehide", reset);
    return () => {
      window.removeEventListener("pagehide", reset);
      reset();
    };
  }, []);

  function apply() {
    setPhase("apply");
    startTransition(async () => {
      try {
        // 성공하면 서버가 세션 쿠키를 갱신하고 같은 대시보드에서 이 카드를 교체해요.
        if ((await importDemoReceipts()).ok) return;
      } catch (error) {
        unstable_rethrow(error);
      }
      job.current.locked = false;
      setPhase("error");
    });
  }

  function load(event: MouseEvent<HTMLButtonElement>) {
    const current = job.current;
    if (current.locked) return;
    current.locked = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const button = event.currentTarget;
    const path = window.location.pathname;
    setPhase("open");
    current.read = window.setTimeout(() => setPhase("read"), 700);
    current.apply = window.setTimeout(() => {
      if (!button.isConnected || window.location.pathname !== path) {
        current.locked = false;
        setPhase("idle");
        return;
      }
      apply();
    }, 1750);
  }

  return (
    <section className={s.card} id="receipts" aria-labelledby="receipts-title" aria-busy={busy} data-loading={busy}>
      <div className={s.body}>
        <Envelope />
        <div className={s.copy}>
          <h2 id="receipts-title">등록한 구독 0개</h2>
          <p role="status" aria-atomic="true" className={phase === "error" ? s.error : undefined}>
            {messages[phase]}
          </p>
        </div>
        <div className={s.action}>
          <button type="button" disabled={busy} aria-busy={busy} onClick={load}>
            {busy ? "불러오는 중" : phase === "error" ? "다시 시도" : "구독 정보 불러오기"}
            {!busy && <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 10h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>}
          </button>
          <small>실제 메일은 읽지 않아요. 로그아웃하면 초기화돼요.</small>
        </div>
      </div>
    </section>
  );
}
