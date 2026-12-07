"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { defaultSettings, parseSettings, type Settings } from "./interview";
import { getLang, tr } from "./lang";

// 제3자 iframe에서는 저장소 접근이 막힐 수 있어 모든 읽기·쓰기를 try/catch로 감싼다.
const SETTINGS_KEY = "bamti-interview-settings";
const PHOTOS_KEY = "bamti-interview-photos";
const PROLOGUE_KEY = "bamti-interview-prologue-seen";

export type CustomPhotos = { interviewer?: string; room?: string };

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function prologueSeen(): boolean {
  return read(PROLOGUE_KEY) === "1";
}

export function markPrologueSeen() {
  write(PROLOGUE_KEY, "1");
}

/** 설정은 바뀔 때마다 조금 늦춰 저장한다 */
/** 설정은 언어마다 따로 둔다 — 일본어판은 일본어 질문으로 시작한다 */
const settingsKey = () => (getLang() === "ja" ? `${SETTINGS_KEY}-ja` : SETTINGS_KEY);

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(() => defaultSettings(getLang()));
  const [loaded, setLoaded] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  // 저장소는 렌더 중에 읽을 수 없어(서버 렌더와 어긋남) 마운트 뒤에 한 번 불러온다
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const raw = read(settingsKey());
    if (raw) {
      try {
        setSettings(parseSettings(JSON.parse(raw), getLang()));
      } catch {
        /* 깨진 값은 기본값으로 */
      }
    }
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!loaded) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => write(settingsKey(), JSON.stringify(settings)), 300);
    return () => window.clearTimeout(timer.current);
  }, [settings, loaded]);

  return [settings, setSettings, loaded] as const;
}

/** 직접 올린 사진(축소한 data URL). 저장 공간이 모자라면 이번 방문에만 쓴다 */
export function usePhotos() {
  const [photos, setPhotos] = useState<CustomPhotos>({});
  const [persisted, setPersisted] = useState(true);

  useEffect(() => {
    const raw = read(PHOTOS_KEY);
    if (!raw) return;
    try {
      const v = JSON.parse(raw) as CustomPhotos;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhotos({
        interviewer: typeof v.interviewer === "string" ? v.interviewer : undefined,
        room: typeof v.room === "string" ? v.room : undefined,
      });
    } catch {
      /* 무시 */
    }
  }, []);

  const update = useCallback((next: CustomPhotos) => {
    setPhotos(next);
    setPersisted(write(PHOTOS_KEY, JSON.stringify(next)));
  }, []);

  return [photos, update, persisted] as const;
}

/** 올린 이미지를 긴 변 max px로 줄여 data URL로 만든다. 투명 배경을 살리려고 PNG를 먼저 시도한다 */
export function fileToDataUrl(file: File, max: number): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error(tr("이미지 파일만 올릴 수 있어요", "画像ファイルのみアップロードできます")));
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      // webp를 못 만드는 브라우저는 png를 돌려준다
      const webp = canvas.toDataURL("image/webp", 0.85);
      resolve(webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/png"));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(tr("이미지를 읽지 못했어요", "画像を読み込めませんでした")));
    };
    img.src = url;
  });
}
