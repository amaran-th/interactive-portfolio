"use client";

import { useCallback, useEffect, useState } from "react";
import { blackHan, delaGothic } from "./font";
import InterviewRoom from "./InterviewRoom";
import { setLang, type Lang } from "./lang";
import { countQuestions } from "./interview";
import MainMenu from "./MainMenu";
import Prologue from "./Prologue";
import Setup from "./Setup";
import { markPrologueSeen, prologueSeen, usePhotos, useSettings } from "./storage";

type Screen = "loading" | "prologue" | "main" | "setup" | "room";

/** 밤티 면접 시뮬레이션 — 프롤로그 → 메인 → 사전 셋팅 / 모의 면접실. lang으로 한국어·일본어판을 고른다 */
export default function BamtiInterview({ lang = "ko" }: { lang?: Lang }) {
  // 아래 모든 화면과 모듈의 문구가 이 언어를 따른다(설정 불러오기보다 먼저 정해야 한다)
  setLang(lang);
  const [settings, setSettings, loaded] = useSettings();
  const [photos, setPhotos, photosPersisted] = usePhotos();
  const [screen, setScreen] = useState<Screen>("loading");

  // 처음 온 사람에게만 프롤로그를 튼다
  useEffect(() => {
    if (!loaded || screen !== "loading") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 저장소를 읽은 뒤에야 첫 화면을 정한다
    setScreen(prologueSeen() ? "main" : "prologue");
  }, [loaded, screen]);

  const endPrologue = useCallback(() => {
    markPrologueSeen();
    setScreen("main");
  }, []);

  const count = countQuestions(settings);
  const enter = () => setScreen(count > 0 ? "room" : "setup");

  return (
    <div
      lang={lang}
      className={`${blackHan.variable} ${lang === "ja" ? delaGothic.variable : ""} h-full w-full`}
      style={{ "--font-bamti-stack": lang === "ja" ? "var(--font-bamti), var(--font-bamti-ja)" : "var(--font-bamti)" } as React.CSSProperties}
    >
      {screen === "loading" && <div className="h-full w-full bg-[#e9ecef]" />}
      {screen === "prologue" && <Prologue onDone={endPrologue} />}
      {screen === "main" && (
        <MainMenu
          settings={settings}
          questionCount={count}
          onSetup={() => setScreen("setup")}
          onEnter={enter}
          onPrologue={() => setScreen("prologue")}
        />
      )}
      {screen === "setup" && (
        <Setup
          settings={settings}
          setSettings={setSettings}
          photos={photos}
          setPhotos={setPhotos}
          photosPersisted={photosPersisted}
          onHome={() => setScreen("main")}
          onEnter={enter}
        />
      )}
      {screen === "room" && <InterviewRoom settings={settings} photos={photos} onHome={() => setScreen("main")} />}
    </div>
  );
}
