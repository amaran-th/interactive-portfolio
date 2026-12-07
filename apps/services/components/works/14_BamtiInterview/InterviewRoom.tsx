"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DialogueBox, { useAdvanceKeys, VnButton, VnIconButton } from "./DialogueBox";
import { loadAiVoice, synthesize } from "./aiVoice";
import { buildSteps, cameraUse, formatDuration, recordingFileName, resolveAiVoice, type Settings, type Step } from "./interview";
import { Burst, C, headline, Outlined, IconDownload, IconCheck, IconHome, IconNext, IconPrev, IconReplay, IconStop, RecBadge } from "./look";
import { mediaError, openStream, speak, startRecorder, stopSpeaking, stopStream, useStreamVideo } from "./media";
import { getLang, tr } from "./lang";
import Stage from "./Stage";
import type { CustomPhotos } from "./storage";

type Phase = "preparing" | "waiting" | "asking" | "closing" | "result";
type Result = { url: string; name: string } | null;

const closingLine = () => tr("수고하셨습니다. 오늘 면접은 여기까지입니다.", "お疲れさまでした。本日の面接は以上です。");

export default function InterviewRoom({
  settings,
  photos,
  onHome,
}: {
  settings: Settings;
  photos: CustomPhotos;
  onHome: () => void;
}) {
  const iv = settings.interviewer;
  const speaker = iv.name || tr("면접관", "面接官");
  const use = cameraUse(settings);
  const needMedia = use.record || use.selfView;
  const wantAi = settings.voice.enabled && settings.voice.engine === "ai";

  const [steps, setSteps] = useState<Step[]>(() => buildSteps(settings));
  const [phase, setPhase] = useState<Phase>(needMedia || wantAi ? "preparing" : "waiting");
  const [mediaDone, setMediaDone] = useState(!needMedia);
  const [aiDone, setAiDone] = useState(!wantAi);
  const [aiOk, setAiOk] = useState(false);
  const [aiNotice, setAiNotice] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [mediaNotice, setMediaNotice] = useState<string | null>(null);
  const [startedAt, setStartedAt] = useState(0);
  const [endedAt, setEndedAt] = useState(0);
  const [now, setNow] = useState(0);
  // 질문마다 머문 시간(ms). 이전 질문으로 돌아가 다시 답하면 더한다
  const [spent, setSpent] = useState<number[]>([]);
  // 지금 질문을 띄운 시각(면접 시작 기준 ms)
  const [enteredAt, setEnteredAt] = useState(0);
  const [result, setResult] = useState<Result>(null);
  const [saving, setSaving] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<ReturnType<typeof startRecorder> | null>(null);
  const resultUrlRef = useRef<string | null>(null);
  const videoRef = useStreamVideo(stream);

  // 카메라·마이크 — 녹화나 내 모습 보기가 켜져 있을 때만
  useEffect(() => {
    if (!needMedia) return;
    let cancelled = false;
    openStream(settings.cameraId, settings.micId)
      .catch(() => openStream("", ""))
      .then((s) => {
        if (cancelled) return stopStream(s);
        streamRef.current = s;
        setStream(s);
      })
      .catch((e) => {
        if (!cancelled) setMediaNotice(`${mediaError(e)} ${tr("녹화 없이 진행해요.", "録画なしで進めます。")}`);
      })
      .finally(() => {
        if (!cancelled) setMediaDone(true);
      });
    return () => {
      cancelled = true;
    };
    // 들어올 때 한 번만 연다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // AI 목소리 — 받아 둔 모델만 올린다. 못 쓰면 브라우저 목소리로 읽는다
  useEffect(() => {
    if (!wantAi) return;
    let cancelled = false;
    loadAiVoice(false)
      .then(() => !cancelled && setAiOk(true))
      .catch((e: Error) => !cancelled && setAiNotice(`${e.message} ${tr("기본 목소리로 읽어요.", "標準ボイスで読み上げます。")}`))
      .finally(() => !cancelled && setAiDone(true));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // 카메라와 AI 목소리가 모두 준비되면 넘긴다
    if (phase === "preparing" && mediaDone && aiDone) setPhase("waiting");
  }, [phase, mediaDone, aiDone]);

  // 나갈 때 모두 정리
  useEffect(
    () => () => {
      stopSpeaking();
      void recorderRef.current?.stop();
      stopStream(streamRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    },
    [],
  );

  // 진행 시간
  useEffect(() => {
    if (phase !== "asking") return;
    setNow(performance.now());
    const t = window.setInterval(() => setNow(performance.now()), 250);
    return () => window.clearInterval(t);
  }, [phase]);

  const greeting = tr(
    `안녕하세요. ${iv.title ? `${iv.title} ` : ""}${speaker}입니다.\n준비되셨으면 '시작하기'를 눌러 주세요.`,
    `こんにちは。${iv.title ? `${iv.title}の` : ""}${speaker}です。\n準備ができたら「始める」を押してください。`,
  );
  const step = steps[index];

  // 목소리가 실제로 나오기 시작한 대사 — 그 전에는 대사 대신 로딩을 보여 준다
  const [voicedKey, setVoicedKey] = useState<string | null>(null);
  // 가장 최근에 읽기 시작한 대사 번호 — 끊긴 앞 대사가 늦게 끝나며 지금 대사의 표시를 덮어쓰지 않게 한다
  const sayIdRef = useRef(0);
  const say = useCallback(
    (text: string, key?: string) => {
      const id = key ? ++sayIdRef.current : sayIdRef.current;
      const mark = () => {
        if (key && sayIdRef.current === id) setVoicedKey(key);
      };
      // 소리가 안 나거나 너무 오래 걸려도 10초 뒤에는 대사를 보여 준다
      const t = key ? window.setTimeout(mark, 10000) : 0;
      return speak(text, settings.voice, iv.gender, () => {
        window.clearTimeout(t);
        mark();
      }).finally(() => {
        window.clearTimeout(t);
        mark();
      });
    },
    [settings.voice, iv.gender],
  );

  // AI 목소리는 만드는 데 시간이 걸려, 다음에 읽을 문장을 미리 만들어 둔다
  const prefetch = useCallback(
    (text: string | undefined) => {
      if (!aiOk || !text) return;
      void synthesize(text, resolveAiVoice(settings.voice, iv.gender), settings.voice.rate).catch(() => {});
    },
    [aiOk, settings.voice, iv.gender],
  );

  // 대사가 바뀔 때마다 읽는다
  useEffect(() => {
    if (phase === "waiting") {
      void say(greeting.replace("\n", " "), "greet");
      prefetch(steps[0]?.text);
    }
    if (phase === "asking" && step) {
      void say(step.text, `q-${index}`);
      prefetch(index + 1 < steps.length ? steps[index + 1].text : closingLine());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, index]);

  const start = () => {
    const t = performance.now();
    setStartedAt(t);
    setNow(t);
    setSpent([]);
    setEnteredAt(0);
    setIndex(0);
    if (use.record && streamRef.current) recorderRef.current = startRecorder(streamRef.current);
    setPhase(steps.length > 0 ? "asking" : "closing");
  };

  /** 지금 질문에 머문 시간을 적고, 다음에 띄울 질문의 시작 시각을 돌려준다 */
  const leaveStep = useCallback(() => {
    const t = performance.now() - startedAt;
    setSpent((s) => {
      const out = [...s];
      out[index] = (out[index] ?? 0) + Math.max(0, t - enteredAt);
      return out;
    });
    setEnteredAt(t);
  }, [index, startedAt, enteredAt]);

  const finish = useCallback(() => {
    const t = performance.now();
    // 면접 끝내기는 질문 중에만 보이므로 늘 지금 질문 시간을 적는다
    leaveStep();
    setEndedAt(t);
    setPhase("closing");
    stopSpeaking();
    const rec = recorderRef.current;
    recorderRef.current = null;
    if (rec) {
      setSaving(true);
      void rec.stop().then((r) => {
        setSaving(false);
        if (!r) return;
        const url = URL.createObjectURL(r.blob);
        resultUrlRef.current = url;
        setResult({ url, name: recordingFileName(new Date(), r.mime, getLang()) });
      });
    }
    void say(closingLine(), "closing").then(() => setPhase((p) => (p === "closing" ? "result" : p)));
  }, [say, leaveStep]);

  const next = useCallback(() => {
    if (index + 1 < steps.length) {
      leaveStep();
      setIndex(index + 1);
    } else finish();
  }, [index, steps.length, leaveStep, finish]);

  // 이전 질문으로 — 다시 답한 시간은 그 질문에 더한다
  const prev = useCallback(() => {
    if (index === 0) return;
    leaveStep();
    setIndex(index - 1);
  }, [index, leaveStep]);

  // 대사창이 없을 때도 Enter·Space·→ 로 넘기고 ← 로 되돌린다
  useAdvanceKeys({ onNext: next, onBack: prev, enabled: phase === "asking" && !settings.showQuestionText });

  const retry = () => {
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    resultUrlRef.current = null;
    setResult(null);
    setSteps(buildSteps(settings));
    setVoicedKey(null);
    setIndex(0);
    setPhase("waiting");
  };

  const elapsed = phase === "asking" ? now - startedAt : endedAt - startedAt;
  const last = index === steps.length - 1;
  const recording = phase === "asking" && use.record && !!stream;

  // 지금 대사의 목소리를 아직 준비하는 중인지(읽기를 꺼 두면 기다리지 않는다)
  const lineKey = phase === "waiting" ? "greet" : phase === "asking" ? `q-${index}` : phase === "closing" ? "closing" : null;
  const voiceLoading = settings.voice.enabled && lineKey !== null && voicedKey !== lineKey;

  // 몇 번째 질문인지 — 꼬리 질문은 본 질문 번호를 그대로 쓴다
  const counter =
    settings.showQuestionCount && step ? `${step.number} / ${steps.filter((s) => !s.followUp).length}` : undefined;

  // 이전·다시 듣기·다음 질문(마지막은 면접 마치기) — 아이콘 버튼
  const controls = step ? (
    <>
      <VnIconButton label={tr("이전 질문", "前の質問")} onClick={prev} disabled={index === 0}>
        <IconPrev className="h-6 w-6 sm:h-7 sm:w-7" />
      </VnIconButton>
      {settings.voice.enabled && (
        <VnIconButton label={tr("다시 듣기", "もう一度聞く")} onClick={() => void say(step.text)}>
          <IconReplay className="h-6 w-6 sm:h-7 sm:w-7" />
        </VnIconButton>
      )}
      <VnIconButton label={last ? tr("면접 마치기", "面接を終える") : tr("다음 질문", "次の質問")} tone={last ? "danger" : "primary"} onClick={next}>
        {last ? <IconCheck className="h-6 w-6 sm:h-7 sm:w-7" /> : <IconNext className="h-6 w-6 sm:h-7 sm:w-7" />}
      </VnIconButton>
    </>
  ) : null;

  return (
    <div className="relative h-full w-full bg-black">
      <Stage settings={settings} photos={photos}>
        {/* 윗줄: 시간·녹화·나가기 */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-2 p-3">
          <div className="flex flex-col items-start gap-2">
            {(phase === "waiting" || phase === "preparing") && (
              <button
                type="button"
                onClick={onHome}
                className="inline-flex items-center gap-1 border-2 border-black bg-white px-2 py-1 text-xs font-bold text-black"
                style={{ boxShadow: "2px 2px 0 #000" }}
              >
                <IconHome /> {tr("메인", "メイン")}
              </button>
            )}
            {phase === "asking" && settings.showTimer && (
              <Outlined color="#fff" stroke="#000" width={5} className="text-3xl tabular-nums sm:text-4xl">
                {formatDuration(elapsed)}
              </Outlined>
            )}
            {[mediaNotice, aiNotice].filter(Boolean).map((n) =>
              phase === "result" ? null : (
                <span key={n} className="max-w-[60vw] bg-black/70 px-2 py-1 text-xs font-bold text-white">
                  {n}
                </span>
              ),
            )}
          </div>
          <div className="flex flex-col items-end gap-2">
            {use.selfView && stream && (
              <div className="relative w-[20cqw] max-w-[300px] min-w-[110px] border-[3px] border-white shadow-[3px_3px_0_#000]">
                <video ref={videoRef} muted playsInline className="aspect-video w-full -scale-x-100 bg-black object-cover" />
              </div>
            )}
            {phase === "asking" && (
              <button
                type="button"
                onClick={finish}
                className="inline-flex items-center gap-1 border-2 border-black bg-white px-2 py-1 text-xs font-bold text-black"
                style={{ boxShadow: "2px 2px 0 #000" }}
              >
                <IconStop className="h-3.5 w-3.5" /> {tr("면접 끝내기", "面接終了")}
              </button>
            )}
          </div>
        </div>

        {recording && <RecBadge pulse />}

        {/* 대사 */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-3 pb-5 sm:p-6">
          {phase === "preparing" && (
            <p className="mx-auto w-fit bg-black/70 px-4 py-2 text-sm font-bold text-white">
              {!mediaDone ? tr("카메라와 마이크를 켜는 중이에요…", "カメラとマイクを起動しています…") : tr("고오급 목소리를 올리는 중이에요…", "高級ボイスを読み込んでいます…")}
            </p>
          )}
          {voiceLoading && (
            // 목소리가 금방 나오면 깜빡이지 않게 0.3초 뒤에 나타난다
            <div
              style={{ animation: "bamti-fadein 0.2s ease-out 0.3s both" }}
              className="mx-auto flex w-fit items-center gap-3 border-[3px] border-black bg-white px-6 py-4 text-lg font-bold text-black shadow-[5px_5px_0_#000] sm:text-xl">
              <span className="h-6 w-6 animate-spin rounded-full border-[3px] border-black/15 border-t-black" aria-hidden />
              {tr("면접관이 말할 준비를 하고 있어요…", "面接官が話す準備をしています…")}
              <style>{"@keyframes bamti-fadein{from{opacity:0}to{opacity:1}}"}</style>
            </div>
          )}
          {phase === "waiting" && !voiceLoading && (
            <DialogueBox
              key="greet"
              text={greeting}
              actions={
                <VnButton tone="red" onClick={start}>
                  {tr("시작하기", "始める")} <IconNext />
                </VnButton>
              }
            />
          )}
          {phase === "asking" && step && settings.showQuestionText && !voiceLoading && (
            <DialogueBox
              key={`q-${index}`}
              counter={counter}
              onBack={prev}
              text={step.text}
              onAdvance={next}
              actions={
                controls
              }
            />
          )}
          {phase === "asking" && step && !settings.showQuestionText && !voiceLoading && (
            <div className="flex items-center justify-center gap-2">
              {controls}
              {counter && (
                <span className="bg-black/60 px-2 py-0.5 text-xs font-black text-white tabular-nums">{counter}</span>
              )}
            </div>
          )}
          {phase === "closing" && !voiceLoading && (
            <DialogueBox
              key="closing"
              text={closingLine()}
              onAdvance={() => setPhase("result")}
              actions={<VnButton onClick={() => setPhase("result")}>{tr("결과 보기", "結果を見る")}</VnButton>}
            />
          )}
        </div>
      </Stage>

      {phase === "result" && (
        <ResultModal
          elapsed={elapsed}
          steps={steps}
          spent={spent}
          recorded={use.record}
          saving={saving}
          result={result}
          onHome={onHome}
          onRetry={retry}
        />
      )}
    </div>
  );
}

function ResultModal({
  elapsed,
  steps,
  spent,
  recorded,
  saving,
  result,
  onHome,
  onRetry,
}: {
  elapsed: number;
  steps: Step[];
  spent: number[];
  recorded: boolean;
  saving: boolean;
  result: Result;
  onHome: () => void;
  onRetry: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const asked = steps.map((s, i) => ({ s, ms: spent[i] ?? 0 })).filter((x) => x.ms > 0);

  return (
    <div className="absolute inset-0 z-30 grid place-items-center overflow-y-auto bg-black/60 p-3">
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={tr("면접 결과", "面接結果")}
        className="relative w-full max-w-lg border-[3px] border-black outline-none"
        style={{ background: C.cream, boxShadow: "8px 8px 0 #000" }}
      >
        <div className="border-b-[3px] border-black px-4 py-3 text-center" style={{ background: C.yellow }}>
          <h2 className={`${headline} text-3xl text-black`}>{tr("면접 끝!", "面接終了!")}</h2>
        </div>
        <Burst size={86} className="absolute -top-6 -right-4 rotate-12">
          {tr("수고", "お疲れ")}
          <br />
          {tr("했어요!", "さま!")}
        </Burst>

        <div className="flex flex-col gap-4 p-4">
          <div className="text-center">
            <p className="text-sm font-bold text-black/60">{tr("소요 시간", "所要時間")}</p>
            <p className={`${headline} text-5xl tabular-nums`} style={{ color: C.red }}>
              {formatDuration(elapsed)}
            </p>
          </div>

          {recorded && (
            <div>
              {saving && <p className="text-center text-sm font-bold text-black">{tr("영상을 정리하는 중이에요…", "動画を書き出しています…")}</p>}
              {!saving && result && (
                <>
                  <video src={result.url} controls playsInline className="aspect-video w-full border-[3px] border-black bg-black" />
                  <a
                    href={result.url}
                    download={result.name}
                    className={`${headline} mt-2 flex items-center justify-center gap-1.5 border-[3px] border-black px-4 py-2 text-lg text-white`}
                    style={{ background: C.cyan, boxShadow: "3px 3px 0 #000" }}
                  >
                    <IconDownload className="h-5 w-5" /> {tr("영상 내려받기", "動画をダウンロード")}
                  </a>
                  <p className="mt-1 text-center text-xs text-black/60">{result.name} · {tr("페이지를 떠나면 영상이 사라져요.", "ページを離れると動画は消えます。")}</p>
                </>
              )}
              {!saving && !result && <p className="text-center text-sm font-bold text-black/60">{tr("녹화된 영상이 없어요.", "録画された動画はありません。")}</p>}
            </div>
          )}

          {asked.length > 0 && (
            <details className="border-2 border-black/30 bg-white px-3 py-2 text-sm text-black">
              <summary className="cursor-pointer font-bold">{tr("질문별 소요 시간", "質問ごとの所要時間")} ({asked.length})</summary>
              <ol className="mt-2 flex flex-col gap-1">
                {asked.map(({ s, ms }, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="w-12 shrink-0 font-mono text-black/60 tabular-nums">{formatDuration(ms)}</span>
                    <span className={s.followUp ? "pl-3 text-black/70" : ""}>
                      {s.followUp ? "└ " : ""}
                      {s.text}
                    </span>
                  </li>
                ))}
              </ol>
            </details>
          )}

          <div className="flex flex-wrap justify-center gap-2">
            <VnButton tone="white" onClick={onRetry}>
              <IconReplay /> {tr("한 번 더", "もう一度")}
            </VnButton>
            <VnButton tone="red" onClick={onHome}>
              <IconHome /> {tr("메인 화면으로", "メイン画面へ")}
            </VnButton>
          </div>
        </div>
      </div>
    </div>
  );
}
