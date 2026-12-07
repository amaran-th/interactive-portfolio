"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getLang, tr } from "./lang";

// AI 목소리(Supertonic 3) — 무거운 추론은 public/bamti-interview/tts-worker.js 워커가 맡는다.
// 워커는 화면을 오가도 하나만 두어, 한 번 올린 모델을 다시 올리지 않는다.

export const AI_VOICES: { id: string; label: string; ja: string }[] = [
  ...[1, 2, 3, 4, 5].map((n) => ({ id: `M${n}`, label: `남성 ${n}`, ja: `男性 ${n}` })),
  ...[1, 2, 3, 4, 5].map((n) => ({ id: `F${n}`, label: `여성 ${n}`, ja: `女性 ${n}` })),
];

/** 처음 받는 양(모델 + 실행 엔진) */
export const AI_DOWNLOAD_MB = 430;

export type AiState = {
  /** 이 브라우저에 모델을 받아 두었는지(null이면 확인 중) */
  cached: boolean | null;
  webgpu: boolean | null;
  ready: boolean;
  loading: boolean;
  progress: number;
  error: string | null;
};

type Listener = () => void;

let worker: Worker | null = null;
const INITIAL: AiState = { cached: null, webgpu: null, ready: false, loading: false, progress: 0, error: null };
let state: AiState = INITIAL;
const listeners = new Set<Listener>();
const pending = new Map<number, { resolve: (v: { pcm: Float32Array; sampleRate: number }) => void; reject: (e: Error) => void }>();
let loadWaiters: { resolve: () => void; reject: (e: Error) => void }[] = [];
let nextId = 1;

function set(patch: Partial<AiState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

const ERRORS: Record<string, () => string> = {
  "no-webgpu": () =>
    tr(
      "이 브라우저나 기기는 WebGPU를 지원하지 않아 고오급 목소리를 쓸 수 없어요. 최신 크롬·엣지에서 열어 보세요.",
      "このブラウザまたは端末はWebGPUに対応していないため、高級ボイスを使えません。最新のChrome・Edgeで開いてください。",
    ),
  "not-cached": () =>
    tr(
      "고오급 목소리를 아직 받지 않았어요. 사전 셋팅 '면접장·면접관' 탭에서 먼저 받아 주세요.",
      "高級ボイスをまだダウンロードしていません。事前設定の「面接会場・面接官」タブで先にダウンロードしてください。",
    ),
};

function getWorker(): Worker | null {
  if (typeof window === "undefined" || typeof Worker === "undefined") return null;
  if (worker) return worker;
  try {
    worker = new Worker("/bamti-interview/tts-worker.js");
  } catch {
    return null;
  }
  worker.onmessage = (e: MessageEvent) => {
    const m = e.data;
    if (m.type === "status") set({ cached: m.cached, webgpu: m.webgpu, ready: m.ready });
    else if (m.type === "progress") set({ progress: m.total ? m.loaded / m.total : 0 });
    else if (m.type === "ready") {
      set({ ready: true, loading: false, cached: true, progress: 1, error: null });
      loadWaiters.forEach((w) => w.resolve());
      loadWaiters = [];
    } else if (m.type === "cleared") set({ cached: false });
    else if (m.type === "audio") {
      pending.get(m.id)?.resolve({ pcm: m.pcm, sampleRate: m.sampleRate });
      pending.delete(m.id);
    } else if (m.type === "error") {
      if (m.id) {
        pending.get(m.id)?.reject(new Error(m.message));
        pending.delete(m.id);
        return;
      }
      const msg =
        ERRORS[m.code]?.() ??
        tr(
          "고오급 목소리를 준비하지 못했어요. 저장 공간이나 네트워크를 확인해 주세요.",
          "高級ボイスを準備できませんでした。ストレージの空き容量やネットワークを確認してください。",
        );
      set({ loading: false, error: msg, ...(m.code === "no-webgpu" ? { webgpu: false } : {}) });
      loadWaiters.forEach((w) => w.reject(new Error(msg)));
      loadWaiters = [];
    }
  };
  worker.postMessage({ type: "status" });
  return worker;
}

function subscribe(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function useAiVoice(): AiState {
  useEffect(() => {
    getWorker();
  }, []);
  return useSyncExternalStore(subscribe, () => state, () => INITIAL);
}

/** 모델을 올린다. download가 false면 받아 둔 모델만 쓴다 */
export function loadAiVoice(download: boolean): Promise<void> {
  const w = getWorker();
  if (!w) return Promise.reject(new Error(tr("워커를 만들 수 없어요", "ワーカーを作成できません")));
  if (state.ready) return Promise.resolve();
  return new Promise((resolve, reject) => {
    loadWaiters.push({ resolve, reject });
    if (!state.loading) {
      set({ loading: true, error: null, progress: 0 });
      w.postMessage({ type: "load", download });
    }
  });
}

export function clearAiVoice() {
  getWorker()?.postMessage({ type: "clear" });
}

// ── 합성·재생 ─────────────────────────────────────────────

type Pcm = { pcm: Float32Array; sampleRate: number };
const synthCache = new Map<string, Promise<Pcm>>();

/** 같은 문장은 한 번만 합성한다(미리 만들어 두기에도 쓴다) */
export function synthesize(text: string, voice: string, speed: number): Promise<Pcm> {
  const lang = getLang();
  const key = `${lang}|${voice}|${speed}|${text}`;
  const hit = synthCache.get(key);
  if (hit) return hit;
  const w = getWorker();
  if (!w || !state.ready) return Promise.reject(new Error(tr("고오급 목소리가 준비되지 않았어요", "高級ボイスの準備ができていません")));
  const id = nextId++;
  const p = new Promise<Pcm>((resolve, reject) => {
    pending.set(id, { resolve, reject });
    w.postMessage({ type: "speak", id, text, voice, speed, lang });
  });
  p.catch(() => synthCache.delete(key));
  if (synthCache.size > 40) synthCache.delete(synthCache.keys().next().value as string);
  synthCache.set(key, p);
  return p;
}

let ctx: AudioContext | null = null;
let current: { src: AudioBufferSourceNode; done: () => void } | null = null;
let playToken = 0;

export function stopAiAudio() {
  playToken++;
  if (current) {
    const c = current;
    current = null;
    try {
      c.src.stop();
    } catch {
      /* 이미 멈춤 */
    }
    c.done();
  }
}

/** 합성해서 끝까지 재생한다. 다른 문장이 끼어들면 앞 문장은 멈추고 바로 끝난다 */
export async function playAi(text: string, voice: string, speed: number, onStart?: () => void): Promise<void> {
  stopAiAudio();
  const token = playToken;
  const { pcm, sampleRate } = await synthesize(text, voice, speed);
  if (token !== playToken) return;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
  }
  if (ctx.state === "suspended") await ctx.resume().catch(() => {});
  const buf = ctx.createBuffer(1, pcm.length, sampleRate);
  buf.copyToChannel(new Float32Array(pcm), 0);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.connect(ctx.destination);
  await new Promise<void>((resolve) => {
    current = { src, done: resolve };
    src.onended = () => {
      if (current?.src === src) current = null;
      resolve();
    };
    src.start();
    onStart?.();
  });
}
