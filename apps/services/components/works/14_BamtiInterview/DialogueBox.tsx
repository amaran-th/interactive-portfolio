"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { C, headline } from "./look";

/** 글자를 한 자씩 찍는다. 텍스트가 바뀌면 처음부터 */
export function useTypewriter(text: string, cps = 28) {
  const [state, setState] = useState({ text, shown: 0 });
  const shown = state.text === text ? state.shown : 0;

  useEffect(() => {
    if (shown >= text.length) return;
    const t = window.setTimeout(() => setState({ text, shown: shown + 1 }), 1000 / cps);
    return () => window.clearTimeout(t);
  }, [text, shown, cps]);

  const done = shown >= text.length;
  return { visible: text.slice(0, shown), done, finish: () => setState({ text, shown: text.length }) };
}

/**
 * Enter·Space·→ 로 넘기고 ← 로 되돌린다. 입력칸·버튼·열린 대화상자(사용 안내)에서 누른 키는 건드리지 않는다
 */
export function useAdvanceKeys({
  onNext,
  onBack,
  enabled = true,
}: {
  onNext?: () => void;
  onBack?: () => void;
  enabled?: boolean;
}) {
  const ref = useRef({ onNext, onBack });
  useEffect(() => {
    ref.current = { onNext, onBack };
  });
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, button, a, dialog, [contenteditable='true']")) return;
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
        if (!ref.current.onNext) return;
        e.preventDefault();
        ref.current.onNext();
      } else if (e.key === "ArrowLeft") {
        if (!ref.current.onBack) return;
        e.preventDefault();
        ref.current.onBack();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled]);
}

/**
 * 비주얼 노벨 대사창. 글자가 찍히는 중에 누르면 문장을 한 번에 다 보이고,
 * 다 보인 뒤 누르면 onAdvance를 부른다.
 */
export default function DialogueBox({
  text,
  counter,
  onAdvance,
  onBack,
  actions,
  hint = true,
  still = false,
}: {
  text: string;
  /** 오른쪽 아래 구석에 작게 보이는 질문 번호(예: "2 / 5") */
  counter?: string;
  onAdvance?: () => void;
  /** ← 키로 이전 대사로 */
  onBack?: () => void;
  /** 다 찍힌 뒤 대사 아래에 보일 버튼들 */
  actions?: ReactNode;
  hint?: boolean;
  /** 미리보기용 — 글자를 한 번에 다 보이고, 포커스·키 입력을 받지 않는다 */
  still?: boolean;
}) {
  const typed = useTypewriter(text);
  const visible = still ? text : typed.visible;
  const done = still || typed.done;
  const finish = typed.finish;
  const boxRef = useRef<HTMLDivElement>(null);

  // 나타나자마자 Space·Enter로 넘길 수 있게 포커스를 둔다
  useEffect(() => {
    if (!still) boxRef.current?.focus({ preventScroll: true });
  }, [still]);

  const click = () => {
    if (!done) finish();
    else onAdvance?.();
  };
  useAdvanceKeys({ onNext: click, onBack, enabled: !still });

  return (
    <div className="pointer-events-auto relative mx-auto w-full max-w-5xl">
      <div
        ref={boxRef}
        // 안에 버튼이 들어가므로 role="button"을 달지 않는다 — 누르기·Space·Enter로 넘기는 건 그대로
        tabIndex={still ? -1 : 0}
        onClick={click}
        className={`relative min-h-[150px] cursor-pointer border-[3px] border-black bg-white/92 px-5 pt-6 pb-4 text-xl leading-relaxed font-bold text-black outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 sm:min-h-[200px] sm:px-8 sm:pt-8 sm:pb-5 sm:text-[28px] ${counter ? "pb-8 sm:pb-9" : ""}`}
        style={{ boxShadow: "5px 5px 0 #000", background: "linear-gradient(#ffffff, #fff8d6)" }}
        aria-live="polite"
      >
        <p className="whitespace-pre-line">{visible}</p>
        {done && actions && (
          <div className="mt-4 flex flex-wrap justify-end gap-2.5 sm:gap-3" onClick={(e) => e.stopPropagation()}>
            {actions}
          </div>
        )}
        {counter && (
          <span className="pointer-events-none absolute right-4 bottom-1.5 text-sm font-black tracking-wide text-black/45 tabular-nums sm:right-6 sm:bottom-2 sm:text-base">
            {counter}
          </span>
        )}
        {done && !actions && hint && onAdvance && !counter && (
          <span className="absolute right-4 bottom-2 animate-bounce text-lg" style={{ color: C.red }} aria-hidden>
            ▼
          </span>
        )}
      </div>
    </div>
  );
}

/** 아이콘만 있는 둥근 버튼(이전·다시 듣기·다음 질문) — 이름은 aria-label과 툴팁으로 */
export function VnIconButton({
  label,
  onClick,
  children,
  tone = "ghost",
  disabled,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  /** ghost: 옅은 회색, primary: 검정, danger: 빨강 */
  tone?: "ghost" | "primary" | "danger";
  disabled?: boolean;
}) {
  const look =
    tone === "primary"
      ? "bg-[#1a1a1a] text-white hover:bg-black"
      : tone === "danger"
        ? "text-white hover:brightness-110"
        : "bg-black/[0.06] text-black/70 hover:bg-black/[0.12] hover:text-black";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`grid h-12 w-12 place-items-center rounded-full sm:h-14 sm:w-14 transition active:scale-95 disabled:pointer-events-none disabled:opacity-30 ${look}`}
      style={tone === "danger" ? { background: C.red } : undefined}
    >
      {children}
    </button>
  );
}

/** 대사창 안의 굵은 버튼 */
export function VnButton({
  children,
  onClick,
  tone = "yellow",
  disabled,
}: {
  children: ReactNode;
  onClick: () => void;
  tone?: "yellow" | "red" | "white";
  disabled?: boolean;
}) {
  const bg = tone === "red" ? C.red : tone === "white" ? "#fff" : C.yellow;
  const fg = tone === "red" ? "#fff" : "#000";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${headline} inline-flex items-center gap-1.5 border-[3px] border-black px-5 py-2 text-lg transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50 sm:text-2xl`}
      style={{ background: bg, color: fg, boxShadow: "3px 3px 0 #000" }}
    >
      {children}
    </button>
  );
}
