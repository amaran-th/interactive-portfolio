"use client";

import { useEffect, useRef, useState } from "react";
import { playAi, stopAiAudio } from "./aiVoice";
import type { Gender, Settings } from "./interview";
import { pickMimeType, rankVoiceName, resolveAiVoice } from "./interview";
import { getLang, tr } from "./lang";

/** 브라우저 목소리 언어 코드 앞부분 */
const voiceLang = () => getLang();

// ── 음성 합성(TTS) ─────────────────────────────────────────

export function ttsSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/** 지금 언어(한국어·일본어) 목소리 목록. 크롬은 목록을 늦게 채우므로 voiceschanged를 기다린다 */
export function useLangVoices(): SpeechSynthesisVoice[] {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  useEffect(() => {
    if (!ttsSupported()) return;
    const load = () =>
      setVoices(window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(voiceLang())));
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);
  return voices;
}

/** 고른 목소리, 없으면 한국어 목소리 가운데 가장 자연스러운 것 */
function pickBrowserVoice(name: string): SpeechSynthesisVoice | undefined {
  const all = window.speechSynthesis.getVoices();
  const named = name && all.find((v) => v.name === name);
  if (named) return named;
  return all
    .filter((v) => v.lang.toLowerCase().startsWith(voiceLang()))
    .sort((a, b) => rankVoiceName(a.name) - rankVoiceName(b.name))[0];
}

/**
 * 문장을 읽고, 다 읽거나 끊기면 끝난다.
 * AI 목소리를 골랐어도 준비되지 않았으면(받지 않음·WebGPU 없음) 브라우저 목소리로 읽는다.
 */
/** onStart는 실제로 소리가 나기 시작할 때 부른다(모델 합성·목소리 준비가 끝난 뒤) */
export async function speak(
  text: string,
  voice: Settings["voice"],
  gender: Gender = "male",
  onStart?: () => void,
): Promise<void> {
  if (!voice.enabled || !text.trim()) return;
  stopSpeaking();
  if (voice.engine === "ai") {
    try {
      await playAi(text, resolveAiVoice(voice, gender), voice.rate, onStart);
      return;
    } catch {
      /* 브라우저 목소리로 */
    }
  }
  return speakBrowser(text, voice, onStart);
}

let liveUtterance: SpeechSynthesisUtterance | null = null;

function speakBrowser(text: string, voice: Settings["voice"], onStart?: () => void): Promise<void> {
  return new Promise((resolve) => {
    if (!ttsSupported()) {
      resolve();
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    // 크롬은 참조가 없는 utterance를 치워 버려 이벤트가 오지 않을 때가 있어 붙잡아 둔다
    liveUtterance = u;
    let started = false;
    const begin = () => {
      if (started) return;
      started = true;
      window.clearInterval(poll);
      onStart?.();
    };
    // onstart가 빠지는 브라우저가 있어, 실제로 말하기 시작했는지도 직접 살핀다
    const poll = window.setInterval(() => {
      if (synth.speaking && !synth.pending) begin();
    }, 150);
    const finish = () => {
      window.clearInterval(poll);
      if (liveUtterance === u) liveUtterance = null;
      resolve();
    };
    u.lang = getLang() === "ja" ? "ja-JP" : "ko-KR";
    const found = pickBrowserVoice(voice.voiceName);
    if (found) u.voice = found;
    u.rate = voice.rate;
    u.pitch = voice.pitch;
    u.onstart = begin;
    u.onend = finish;
    u.onerror = finish;
    synth.speak(u);
  });
}

export function stopSpeaking() {
  stopAiAudio();
  if (ttsSupported()) window.speechSynthesis.cancel();
}

// ── 카메라·마이크 ──────────────────────────────────────────

export function mediaError(e: unknown): string {
  const name = e instanceof DOMException ? e.name : "";
  if (name === "NotAllowedError") return tr("카메라·마이크 권한이 막혀 있어요. 주소창의 권한 설정에서 허용해 주세요.", "カメラ・マイクの権限がブロックされています。アドレスバーの権限設定から許可してください。");
  if (name === "NotFoundError") return tr("연결된 카메라나 마이크를 찾지 못했어요.", "接続されたカメラまたはマイクが見つかりません。");
  if (name === "NotReadableError") return tr("다른 앱이 카메라나 마이크를 쓰고 있어요.", "ほかのアプリがカメラまたはマイクを使用しています。");
  if (typeof navigator !== "undefined" && !navigator.mediaDevices)
    return tr("이 브라우저(또는 이 화면)에서는 카메라·마이크를 쓸 수 없어요. 새 탭에서 열어 보세요.", "このブラウザ(またはこの画面)ではカメラ・マイクを使えません。新しいタブで開いてください。");
  return tr("카메라·마이크를 켜지 못했어요.", "カメラ・マイクをオンにできませんでした。");
}

export function openStream(cameraId: string, micId: string): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia) return Promise.reject(new Error("unsupported"));
  return navigator.mediaDevices.getUserMedia({
    video: cameraId ? { deviceId: { exact: cameraId } } : { facingMode: "user" },
    audio: micId ? { deviceId: { exact: micId } } : true,
  });
}

export function stopStream(stream: MediaStream | null) {
  stream?.getTracks().forEach((t) => t.stop());
}

/** 마이크 입력 크기(0~1)를 매 프레임 읽는다 */
export function useMicLevel(stream: MediaStream | null): number {
  const [level, setLevel] = useState(0);
  useEffect(() => {
    if (!stream || stream.getAudioTracks().length === 0) return;
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const src = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    src.connect(analyser);
    const buf = new Uint8Array(analyser.fftSize);
    let raf = 0;
    const tick = () => {
      analyser.getByteTimeDomainData(buf);
      let sum = 0;
      for (const v of buf) sum += ((v - 128) / 128) ** 2;
      setLevel(Math.min(1, Math.sqrt(sum / buf.length) * 4));
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      src.disconnect();
      void ctx.close();
    };
  }, [stream]);
  return stream ? level : 0;
}

/** <video>에 스트림을 붙인다 */
export function useStreamVideo(stream: MediaStream | null) {
  const ref = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.srcObject = stream;
    if (stream) void v.play().catch(() => {});
  }, [stream]);
  return ref;
}

// ── 녹화 ──────────────────────────────────────────────────

export type Recording = { blob: Blob; mime: string };

export function startRecorder(stream: MediaStream): {
  stop: () => Promise<Recording | null>;
} {
  if (typeof MediaRecorder === "undefined") return { stop: async () => null };
  const mime = pickMimeType((t) => MediaRecorder.isTypeSupported(t));
  let rec: MediaRecorder;
  try {
    rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
  } catch {
    return { stop: async () => null };
  }
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };
  rec.start(1000);
  return {
    stop: () =>
      new Promise((resolve) => {
        if (rec.state === "inactive") {
          resolve(null);
          return;
        }
        rec.onstop = () => {
          const type = rec.mimeType || mime || "video/webm";
          resolve(chunks.length ? { blob: new Blob(chunks, { type }), mime: type } : null);
        };
        rec.stop();
      }),
  };
}
