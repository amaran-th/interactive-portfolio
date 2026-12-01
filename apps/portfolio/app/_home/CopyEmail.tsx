"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * 메일 주소 — 다른 곳으로 보내는 링크가 아니라 주소 글자를 그대로 보여 주고, 옆 버튼으로 복사한다.
 * 복사하면 잠깐 '복사됨'으로 바뀐다.
 */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px]">
      <Mail aria-hidden className="size-4 shrink-0 text-(--sea)" />
      <span className="font-mono tracking-tight text-white/90 select-all">
        {email}
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "메일 주소를 복사했습니다" : "메일 주소 복사"}
        className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xs text-white/70 [text-shadow:none] transition-colors hover:bg-white/15 hover:text-white"
      >
        {copied ? (
          <Check aria-hidden className="size-3.5" />
        ) : (
          <Copy aria-hidden className="size-3.5" />
        )}
        <span aria-live="polite">{copied ? "복사됨" : "복사"}</span>
      </button>
    </div>
  );
}
