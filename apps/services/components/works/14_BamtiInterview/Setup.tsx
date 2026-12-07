"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  AGES,
  buildSteps,
  interviewerPhoto,
  countQuestions,
  defaultSettings,
  optionLabel,
  EXPRESSIONS,
  GENDERS,
  newId,
  ROOMS,
  roomPhoto,
  type RoomId,
  type Category,
  type Expression,
  type Gender,
  type Settings,
  cameraUse,
} from "./interview";
import {
  C,
  headline,
  IconCamera,
  IconCheck,
  IconDoor,
  IconDown,
  IconDownload,
  IconHome,
  IconPlus,
  IconSpeaker,
  IconStop,
  IconTrash,
  IconUp,
  IconNext,
  IconPrev,
  IconReplay,
  IconUpload,
  Outlined,
  RoomPlaceholder,
} from "./look";
import { mediaError, openStream, speak, stopSpeaking, stopStream, ttsSupported, useLangVoices, useMicLevel, useStreamVideo } from "./media";
import { getLang, tr } from "./lang";
import Stage from "./Stage";
import DialogueBox, { VnIconButton } from "./DialogueBox";
import { RecBadge } from "./look";
import { AI_DOWNLOAD_MB, AI_VOICES, clearAiVoice, loadAiVoice, useAiVoice } from "./aiVoice";
import { fileToDataUrl, type CustomPhotos } from "./storage";

type Tab = "scene" | "questions" | "flow";

const TABS: { id: Tab; label: string; ja: string }[] = [
  { id: "scene", label: "면접장·면접관", ja: "面接会場・面接官" },
  { id: "questions", label: "질문 목록", ja: "質問リスト" },
  { id: "flow", label: "진행 방식", ja: "進め方" },
];

type Props = {
  settings: Settings;
  setSettings: (fn: (s: Settings) => Settings) => void;
  photos: CustomPhotos;
  setPhotos: (p: CustomPhotos) => void;
  photosPersisted: boolean;
  onHome: () => void;
  onEnter: () => void;
};

export default function Setup(props: Props) {
  const { settings, photos, onHome, onEnter } = props;
  const [tab, setTab] = useState<Tab>("scene");
  const count = countQuestions(settings);
  // 면접실은 이 화면과 같은 자리를 채운다 — 그 크기 그대로 그린 뒤 미리보기 칸에 맞게 줄인다
  const rootRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const room = useElementSize(rootRef);
  const column = useElementSize(previewRef);
  const fit = fitPreview(room, column);

  return (
    <div ref={rootRef} className="flex h-full w-full flex-col" style={{ background: "#f3f0e4" }}>
      {/* 머리줄 */}
      <header className="flex shrink-0 items-center gap-2 border-b-[3px] border-black px-3 py-2" style={{ background: C.yellow }}>
        <button type="button" onClick={onHome} className="inline-flex items-center gap-1 text-sm font-bold text-black hover:underline">
          <IconHome /> {tr("메인", "メイン")}
        </button>
        <h2 className={`${headline} flex-1 text-center text-xl text-black sm:text-2xl`}>
          {tr("사전 ", "事前")}<span style={{ color: C.red }}>{tr("셋팅", "設定")}</span>
        </h2>
        <button
          type="button"
          onClick={onEnter}
          disabled={count === 0}
          title={count === 0 ? tr("질문을 하나 이상 넣어 주세요", "質問を1つ以上入れてください") : undefined}
          className={`${headline} inline-flex items-center gap-1 border-[3px] border-black px-3 py-1 text-sm text-white disabled:opacity-40 sm:text-base`}
          style={{ background: C.red, boxShadow: "3px 3px 0 #000" }}
        >
          <IconDoor /> {tr("면접실 입장", "面接室へ入室")}
        </button>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* 미리보기 */}
        <div
          ref={previewRef}
          className="grid h-[34vh] shrink-0 place-items-center overflow-hidden border-b-[3px] border-black bg-black lg:h-auto lg:min-w-0 lg:flex-1 lg:border-r-[3px] lg:border-b-0"
        >
          {fit && (
            <div className="relative overflow-hidden" style={{ width: fit.w, height: fit.h }}>
              {/* 실제 면접실 크기로 그린 화면 — 눌러도 반응하지 않는다 */}
              <div
                inert
                aria-hidden
                className="absolute top-0 left-0 origin-top-left"
                style={{ width: room.w, height: room.h, transform: `scale(${fit.scale})` }}
              >
                <Stage settings={settings} photos={photos}>
                  <FlowPreview settings={settings} />
                </Stage>
              </div>
            </div>
          )}
        </div>

        {/* 설정 — 넓은 화면에서는 폭을 고정하고 남는 폭은 미리보기에 준다 */}
        <div className="flex min-h-0 flex-1 flex-col lg:w-[500px] lg:flex-none xl:w-[540px]">
          <nav className="flex shrink-0 gap-1 overflow-x-auto border-b-2 border-black/20 px-2 pt-2" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`shrink-0 rounded-t-md border-2 border-b-0 px-2.5 py-1.5 text-sm font-bold ${
                  tab === t.id ? "border-black bg-white text-black" : "border-transparent text-black/60 hover:text-black"
                }`}
              >
                {optionLabel(t, getLang())}
                {t.id === "questions" && <span className="ml-1 text-xs" style={{ color: C.red }}>{count}</span>}
              </button>
            ))}
          </nav>
          <div className="min-h-0 flex-1 overflow-y-auto bg-white p-4">
            {tab === "scene" && (
              <>
                <Section title={tr("면접장", "面接会場")} first>
                  <RoomPanel {...props} />
                </Section>
                <Section title={tr("면접관의 신상", "面接官のプロフィール")}>
                  <InterviewerInfo {...props} />
                </Section>
                <Section title={tr("면접관의 외관", "面接官の見た目")}>
                  <InterviewerLook {...props} />
                </Section>
                <Section title={tr("면접관의 성대", "面接官の声帯")}>
                  <VoicePanel {...props} />
                </Section>
              </>
            )}
            {tab === "questions" && <QuestionsPanel {...props} />}
            {tab === "flow" && (
              <>
                <Section title={tr("진행", "進行")} first>
                  <FlowPanel {...props} />
                </Section>
                <Section title={tr("녹화", "録画")}>
                  <DevicePanel {...props}>
                    {/* 카메라·마이크를 켜야 고를 수 있다 */}
                    <div className={props.settings.useCamera ? "" : "opacity-45"}>
                      <Toggle
                        checked={cameraUse(props.settings).record}
                        disabled={!props.settings.useCamera}
                        onChange={(record) => props.setSettings((s) => ({ ...s, record }))}
                        label={tr("면접 과정 녹화하기", "面接の様子を録画する")}
                        hint={tr("면접이 시작되면 카메라와 마이크를 녹화합니다. 영상은 서버에 저장되지 않으니 안심하세요! 면접이 끝나면 직접 다운받을 수 있습니다.", "面接が始まるとカメラとマイクを録画します。動画はサーバーに保存されないのでご安心ください！面接が終わったら自分でダウンロードできます。")}
                      />
                      <Toggle
                        checked={cameraUse(props.settings).selfView}
                        disabled={!props.settings.useCamera}
                        onChange={(showSelfView) => props.setSettings((s) => ({ ...s, showSelfView }))}
                        label={tr("내 모습 표시", "自分の映像を表示")}
                        hint={tr("면접 중 오른쪽 위에 내 카메라 화면을 작게 띄워요.", "面接中、右上に自分のカメラ映像を小さく表示します。")}
                      />
                    </div>
                  </DevicePanel>
                </Section>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 미리보기 위 진행 화면 ─────────────────────────────────

/** 진행 방식 설정이 면접실에서 어떻게 보이는지 작게 그린다(움직이지 않는 그림) */
function FlowPreview({ settings }: { settings: Settings }) {
  // InterviewRoom의 질문 단계와 같은 클래스로 그린다 — 면접실 화면을 바꾸면 여기도 맞춘다
  const steps = buildSteps({ ...settings, order: "sequential" });
  const first = steps[0];
  const total = steps.filter((x) => !x.followUp).length;
  const counter = settings.showQuestionCount && first ? `1 / ${settings.limit > 0 ? Math.min(settings.limit, total) : total}` : undefined;
  const noop = () => {};
  const controls = (
    <>
      <VnIconButton label={tr("이전 질문", "前の質問")} onClick={noop} disabled>
        <IconPrev className="h-6 w-6 sm:h-7 sm:w-7" />
      </VnIconButton>
      {settings.voice.enabled && (
        <VnIconButton label={tr("다시 듣기", "もう一度聞く")} onClick={noop}>
          <IconReplay className="h-6 w-6 sm:h-7 sm:w-7" />
        </VnIconButton>
      )}
      <VnIconButton label={tr("다음 질문", "次の質問")} tone="primary" onClick={noop}>
        <IconNext className="h-6 w-6 sm:h-7 sm:w-7" />
      </VnIconButton>
    </>
  );

  return (
    <>
      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-2 p-3">
        <div className="flex flex-col items-start gap-2">
          {settings.showTimer && (
            <Outlined color="#fff" stroke="#000" width={5} className="text-3xl tabular-nums sm:text-4xl">
              00:42
            </Outlined>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          {cameraUse(settings).selfView && (
            <div className="relative w-[20cqw] max-w-[300px] min-w-[110px] border-[3px] border-white shadow-[3px_3px_0_#000]">
              <div className="grid aspect-video w-full place-items-center bg-[#333] text-white/60">
                <IconCamera className="h-8 w-8" />
              </div>
            </div>
          )}
          <span
            className="inline-flex items-center gap-1 border-2 border-black bg-white px-2 py-1 text-xs font-bold text-black"
            style={{ boxShadow: "2px 2px 0 #000" }}
          >
            <IconStop className="h-3.5 w-3.5" /> {tr("면접 끝내기", "面接終了")}
          </span>
        </div>
      </div>

      {cameraUse(settings).record && <RecBadge />}

      <div className="absolute inset-x-0 bottom-0 z-10 p-3 pb-5 sm:p-6">
        {settings.showQuestionText ? (
          <DialogueBox
            still
            counter={counter}
            text={first?.text ?? tr("질문을 넣으면 여기에 보여요.", "質問を入れるとここに表示されます。")}
            actions={controls}
          />
        ) : (
          <div className="flex items-center justify-center gap-2">
            {controls}
            {counter && <span className="bg-black/60 px-2 py-0.5 text-xs font-black text-white tabular-nums">{counter}</span>}
          </div>
        )}
      </div>
    </>
  );
}

/** 요소의 크기를 따라간다(처음 그리기 전에는 0) */
function useElementSize(ref: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setSize((s) => (s.w === Math.round(width) && s.h === Math.round(height) ? s : { w: Math.round(width), h: Math.round(height) }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

/** 면접실(room)을 비율 그대로 미리보기 칸(column)에 넣을 크기 */
function fitPreview(room: { w: number; h: number }, column: { w: number; h: number }) {
  if (!room.w || !room.h || !column.w || !column.h) return null;
  const scale = Math.min(column.w / room.w, column.h / room.h);
  return { scale, w: Math.floor(room.w * scale), h: Math.floor(room.h * scale) };
}

// ── 공용 입력 ─────────────────────────────────────────────

/** 한 탭 안에서 설정 묶음을 나누는 제목 */
function Section({ title, first, children }: { title: string; first?: boolean; children: ReactNode }) {
  return (
    <section className={first ? "" : "mt-4 border-t-2 border-black/10 pt-5"}>
      <h2 className="mb-3 text-lg font-black text-black">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, children, hint }: { label?: string; children: ReactNode; hint?: ReactNode }) {
  return (
    <div className="mb-5">
      {label && <p className="mb-1.5 text-sm font-black text-black">{label}</p>}
      {children}
      {hint && <p className="mt-1 text-xs text-black/60">{hint}</p>}
    </div>
  );
}

function Chips<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`border-2 border-black px-3 py-1 text-sm font-bold ${value === o.id ? "text-white" : "bg-white text-black hover:bg-yellow-100"}`}
          style={value === o.id ? { background: C.cyan, boxShadow: "2px 2px 0 #000" } : undefined}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
  hint,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <label className={`mb-3 flex items-start gap-2 ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 accent-[#e8262a]"
      />
      <span>
        <span className="text-sm font-bold text-black">{label}</span>
        {hint && <span className="block text-xs text-black/60">{hint}</span>}
      </span>
    </label>
  );
}

/** 빠르기는 세 단계만 — 예전에 슬라이더로 저장한 값은 가장 가까운 단계로 보인다 */
const RATES = [
  { id: "slow", label: "조금 느리게", ja: "少しゆっくり", rate: 0.85 },
  { id: "normal", label: "보통", ja: "ふつう", rate: 1 },
  { id: "fast", label: "조금 빠르게", ja: "少し速く", rate: 1.2 },
] as const;
const PITCHES = [
  { id: "low", label: "조금 낮게", ja: "少し低く", pitch: 0.8 },
  { id: "normal", label: "기본", ja: "標準", pitch: 1 },
  { id: "high", label: "조금 높게", ja: "少し高く", pitch: 1.2 },
] as const;
/** 저장된 값과 가장 가까운 단계 — 예전 슬라이더 값도 여기에 맞춰 보인다 */
function nearestStep<T extends { id: string }>(steps: readonly (T & ({ rate: number } | { pitch: number }))[], value: number, fallback: T["id"]): T["id"] {
  let best: T["id"] = fallback;
  let gap = Infinity;
  for (const st of steps) {
    const x = "rate" in st ? st.rate : st.pitch;
    if (Math.abs(x - value) < gap) {
      gap = Math.abs(x - value);
      best = st.id;
    }
  }
  return best;
}

/** 붙어 있는 버튼 그룹(세그먼트) — 한 테두리 안에서 칸만 나눈다 */
function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="radiogroup" className="inline-flex w-full max-w-sm divide-x-2 divide-black overflow-hidden rounded-md border-2 border-black bg-white">
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.id)}
            className={`flex-1 px-3 py-1.5 text-sm font-bold transition-colors ${on ? "bg-black text-white" : "text-black/70 hover:bg-black/5"}`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** 켜고 끄는 스위치(카메라·마이크처럼 곧바로 동작하는 것) */
function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2.5 text-sm font-bold text-black"
    >
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "" : "bg-black/20"}`}
        style={checked ? { background: C.red } : undefined}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : ""}`}
        />
      </span>
      {label} {checked ? tr("켜짐", "オン") : tr("꺼짐", "オフ")}
    </button>
  );
}

const inputClass = "w-full border-2 border-black bg-white px-2 py-1.5 text-sm text-black outline-none focus:bg-yellow-50";

// ── 탭: 면접장 ────────────────────────────────────────────

function RoomPanel({ settings, setSettings, photos, setPhotos, photosPersisted }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const pickRoom = (room: RoomId) => setSettings((s) => ({ ...s, room, customRoom: false }));
  const pickCustom = () => setSettings((s) => ({ ...s, customRoom: true }));
  return (
    <Field>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {ROOMS.map((r) => {
          const src = roomPhoto(r.id);
          return (
            <FaceCard
              key={r.id}
              aspect="aspect-video"
              selected={!settings.customRoom && settings.room === r.id}
              ariaLabel={optionLabel(r, getLang())}
              caption={optionLabel(r, getLang())}
              onClick={() => pickRoom(r.id)}
            >
              {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
              ) : (
                <RoomPlaceholder />
              )}
            </FaceCard>
          );
        })}
        <FaceCard
          aspect="aspect-video"
          selected={settings.customRoom}
          ariaLabel={tr("직접 올린 사진", "アップロードした写真")}
          caption={photos.room ? tr("직접 올린 사진", "アップロードした写真") : tr("사진 업로드", "写真をアップロード")}
          onClick={() => {
            // 올린 사진이 없으면 바로 파일을 고르게 한다
            if (photos.room) pickCustom();
            else fileRef.current?.click();
          }}
        >
          {photos.room ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photos.room} alt="" draggable={false} className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full flex-col items-center justify-center gap-1 text-black/45">
              <IconUpload className="h-6 w-6" />
              <span className="text-[11px] font-bold">{tr("가로 16:9 권장", "横長16:9推奨")}</span>
            </span>
          )}
        </FaceCard>
      </div>
      {photos.room && (
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
          <button type="button" onClick={() => fileRef.current?.click()} className="text-sm font-bold text-black/70 underline hover:text-black">
            {tr("다른 사진으로", "別の写真にする")}
          </button>
          <button
            type="button"
            onClick={() => {
              setPhotos({ ...photos, room: undefined });
              if (settings.customRoom) setSettings((s) => ({ ...s, customRoom: false }));
            }}
            className="text-sm font-bold text-black/50 underline hover:text-[#e8262a]"
          >
            {tr("지우기", "削除")}
          </button>
        </div>
      )}
      <p className="mt-1.5 text-xs text-black/55">
        {error ??
          `${tr("※ 기본 배경 이미지는 AI로 생성되었으며, 실존 장소와 무관합니다. ", "※標準の背景画像はAIで生成したものであり、実在の場所とは関係ありません。")}${tr("직접 올린 사진은 긴 변을 1600px로 줄여 이 브라우저에 저장해요.", "アップロードした写真は長辺を1600pxに縮小してこのブラウザに保存します。")}${
            !photosPersisted && photos.room ? tr(" 저장 공간이 모자라 이번 방문에만 쓰여요.", " 保存容量が足りないため、今回の訪問でのみ使われます。") : ""
          }`}
      </p>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (!file) return;
          try {
            setPhotos({ ...photos, room: await fileToDataUrl(file, 1600) });
            pickCustom();
            setError(null);
          } catch (err) {
            setError(err instanceof Error ? err.message : tr("사진을 읽지 못했어요", "写真を読み込めませんでした"));
          }
        }}
      />
    </Field>
  );
}

// ── 탭: 면접관 ────────────────────────────────────────────

function InterviewerInfo({ settings, setSettings }: Props) {
  const iv = settings.interviewer;
  const set = (patch: Partial<Settings["interviewer"]>) => setSettings((s) => ({ ...s, interviewer: { ...s.interviewer, ...patch } }));
  return (
    <div className="grid gap-x-4 sm:grid-cols-2">
      <Field label={tr("이름", "名前")} hint={tr("책상 위 명찰에 보여요.", "机の上のネームプレートに表示されます。")}>
        <input className={inputClass} value={iv.name} maxLength={12} onChange={(e) => set({ name: e.target.value })} placeholder={tr("김밤티", "栗田バムティ")} />
      </Field>
      <Field label={tr("직함", "肩書き")}>
        <input className={inputClass} value={iv.title} maxLength={12} onChange={(e) => set({ title: e.target.value })} placeholder={tr("인사팀장", "人事部長")} />
      </Field>
    </div>
  );
}

function InterviewerLook({ settings, setSettings, photos, setPhotos, photosPersisted }: Props) {
  const set = (patch: Partial<Settings["interviewer"]>) => setSettings((s) => ({ ...s, interviewer: { ...s.interviewer, ...patch } }));
  return (
    <>
      <Field>
        <FacePicker
          settings={settings}
          photos={photos}
          onPick={(patch) => set(patch)}
          onUpload={(interviewer) => setPhotos({ ...photos, interviewer })}
          persisted={photosPersisted}
        />
      </Field>
    </>
  );
}

/** 얼굴 카드 한 장 */
function FaceCard({
  selected,
  onClick,
  ariaLabel,
  caption,
  aspect = "aspect-[38/35]",
  children,
}: {
  aspect?: string;
  selected: boolean;
  onClick: () => void;
  ariaLabel: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={ariaLabel}
      onClick={onClick}
      className={`group relative flex flex-col overflow-hidden rounded-xl border-2 text-left transition ${
        selected ? "border-[#e8262a] ring-2 ring-[#e8262a]/30" : "border-transparent hover:border-black/30"
      }`}
    >
      <span className={`block overflow-hidden ${aspect} bg-gradient-to-b from-[#e9eef3] to-[#cfd8e2]`}>{children}</span>
      <span className={`grid flex-1 place-items-center px-1 py-0.5 text-center text-[11px] leading-tight font-bold break-keep ${selected ? "bg-[#e8262a] text-white" : "bg-white text-black/70"}`}>
        {caption}
      </span>
      {selected && (
        <span className="absolute top-1 right-1 grid h-5 w-5 place-items-center rounded-full bg-[#e8262a] text-white">
          <IconCheck className="h-3.5 w-3.5" />
        </span>
      )}
    </button>
  );
}

/** 면접관 얼굴 고르기 — 다른 설정과 달리 사진 카드로 보여 준다. 직접 올린 사진도 같은 카드 */
function FacePicker({
  settings,
  photos,
  onPick,
  onUpload,
  persisted,
}: {
  settings: Settings;
  photos: CustomPhotos;
  onPick: (patch: Partial<Settings["interviewer"]>) => void;
  onUpload: (dataUrl: string | undefined) => void;
  persisted: boolean;
}) {
  const iv = settings.interviewer;
  const fileRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const columns: { gender: Gender; expression: Expression }[] = [
    { gender: "female", expression: "neutral" },
    { gender: "female", expression: "kind" },
    { gender: "male", expression: "neutral" },
    { gender: "male", expression: "kind" },
  ];
  const label = (g: Gender, e: Expression) =>
    `${optionLabel(GENDERS.find((x) => x.id === g)!, getLang())} · ${optionLabel(EXPRESSIONS.find((x) => x.id === e)!, getLang())}`;

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-black/55">{tr("※ 면접관 이미지는 AI로 생성된 가상 인물이며, 실존 인물과 무관합니다.", "※面接官の画像はAIで生成した架空の人物であり、実在の人物とは関係ありません。")}</p>
      {AGES.map((age) => (
        <div key={age.id}>
          <p className="mb-1 text-xs font-bold text-black/50">{optionLabel(age, getLang())}</p>
          <div className="grid grid-cols-4 gap-2">
            {columns.map(({ gender, expression }) => (
              <FaceCard
                key={`${gender}-${expression}`}
                selected={!iv.customPhoto && iv.gender === gender && iv.age === age.id && iv.expression === expression}
                ariaLabel={`${optionLabel(age, getLang())} ${label(gender, expression)}`}
                caption={label(gender, expression)}
                onClick={() => onPick({ gender, age: age.id, expression, customPhoto: false })}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={interviewerPhoto({ gender, age: age.id, expression })}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-contain object-bottom transition-transform group-hover:scale-105"
                />
              </FaceCard>
            ))}
          </div>
        </div>
      ))}

      <div>
        <p className="mb-1 text-xs font-bold text-black/50">{tr("직접 올리기", "自分でアップロード")}</p>
        <div className="grid grid-cols-4 gap-2">
          <FaceCard
            selected={iv.customPhoto}
            ariaLabel={tr("직접 올린 사진", "アップロードした写真")}
            caption={photos.interviewer ? tr("직접 올린 사진", "アップロードした写真") : tr("사진 업로드", "写真をアップロード")}
            onClick={() => {
              // 올린 사진이 없으면 바로 파일을 고르게 한다
              if (photos.interviewer) onPick({ customPhoto: true });
              else fileRef.current?.click();
            }}
          >
            {photos.interviewer ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photos.interviewer} alt="" draggable={false} className="h-full w-full object-contain object-bottom" />
            ) : (
              <span className="flex h-full w-full flex-col items-center justify-center gap-1 text-black/45">
                <IconUpload className="h-6 w-6" />
                <span className="text-[11px] font-bold">{tr("PNG 권장", "PNG推奨")}</span>
              </span>
            )}
          </FaceCard>
          {photos.interviewer && (
            <div className="col-span-3 flex flex-col justify-center gap-1.5 pl-1">
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <button type="button" onClick={() => fileRef.current?.click()} className="text-sm font-bold text-black/70 underline hover:text-black">
                  {tr("다른 사진으로", "別の写真にする")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUpload(undefined);
                    if (iv.customPhoto) onPick({ customPhoto: false });
                  }}
                  className="text-sm font-bold text-black/50 underline hover:text-[#e8262a]"
                >
                  {tr("지우기", "削除")}
                </button>
              </div>
            </div>
          )}
        </div>
        {(error || (!persisted && photos.interviewer)) && (
          <p className="mt-1.5 text-xs text-black/55">{error ?? tr("저장 공간이 모자라 이 사진은 이번 방문에만 쓰여요.", "保存容量が足りないため、この写真は今回の訪問でのみ使われます。")}</p>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            try {
              onUpload(await fileToDataUrl(file, 900));
              onPick({ customPhoto: true });
              setError(null);
            } catch (err) {
              setError(err instanceof Error ? err.message : tr("사진을 읽지 못했어요", "写真を読み込めませんでした"));
            }
          }}
        />
      </div>
    </div>
  );
}

// ── 탭: 목소리 ────────────────────────────────────────────

function VoicePanel({ settings, setSettings }: Props) {
  const voices = useLangVoices();
  const ai = useAiVoice();
  const v = settings.voice;
  const set = (patch: Partial<Settings["voice"]>) => setSettings((s) => ({ ...s, voice: { ...s.voice, ...patch } }));
  const supported = ttsSupported();
  const sample = tr(
    `안녕하세요. ${settings.interviewer.title} ${settings.interviewer.name}입니다. 편하게 대답해 주세요.`,
    `こんにちは。${settings.interviewer.title}の${settings.interviewer.name}です。リラックスして答えてください。`,
  );
  // idle: 멈춤, loading: 목소리를 준비하는 중(소리 나기 전), playing: 읽는 중
  const [previewState, setPreviewState] = useState<"idle" | "loading" | "playing">("idle");
  const previewing = previewState !== "idle";
  // 마지막으로 시작한 들어보기만 상태를 바꾼다 — 앞 소리는 끊고 새로 읽는다
  const playId = useRef(0);
  const latest = useRef({ v, sample, gender: settings.interviewer.gender });
  useEffect(() => {
    latest.current = { v, sample, gender: settings.interviewer.gender };
  });

  useEffect(() => stopSpeaking, []);

  const preview = async () => {
    const id = ++playId.current;
    stopSpeaking();
    setPreviewState("loading");
    const { v: voice, sample: text, gender } = latest.current;
    await speak(text, voice, gender, () => {
      if (id === playId.current) setPreviewState("playing");
    });
    if (id === playId.current) setPreviewState("idle");
  };
  const stopPreview = () => {
    playId.current++;
    stopSpeaking();
    setPreviewState("idle");
  };

  // 듣는 중에 빠르기·높낮이·목소리를 바꾸면 앞 소리를 끊고, 손을 멈춘 뒤 바뀐 값으로 다시 읽는다
  const voiceKey = `${v.engine}|${v.voiceName}|${v.aiVoice}|${v.rate}|${v.pitch}`;
  const previewingRef = useRef(previewing);
  useEffect(() => {
    previewingRef.current = previewing;
  });
  useEffect(() => {
    if (!previewingRef.current) return;
    playId.current++;
    stopSpeaking();
    const t = window.setTimeout(() => void preview(), 400);
    return () => window.clearTimeout(t);
  }, [voiceKey]);

  return (
    <>
      <Toggle checked={v.enabled} onChange={(enabled) => set({ enabled })} label={tr("질문을 소리 내어 읽기", "質問を音声で読み上げる")} />
      {v.enabled && (
        <>
          {/* 품질(기본·고오급)과 목소리 고르기를 한 줄에 */}
          <Field
            label={tr("목소리 품질", "声の品質")}
            hint={
              v.engine === "browser" ? (
                !supported
                  ? tr("이 브라우저는 음성 읽기를 지원하지 않아요.", "このブラウザは音声読み上げに対応していません。")
                  : voices.length === 0
                    ? tr("이 브라우저에서 한국어 목소리를 찾지 못했어요.", "このブラウザで日本語の音声が見つかりませんでした。")
                    : tr("음성은 브라우저와 운영체제에 따라 다를 수 있습니다.", "音声はブラウザやOSによって異なる場合があります。")
              ) : (
                <>
                  Supertonic 3 © Supertone Inc. ·{" "}
                  <a href="https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" className="underline">
                    {tr("BigScience OpenRAIL-M 라이선스", "BigScience OpenRAIL-Mライセンス")}
                  </a>
                  {tr("를 따르며, 다른 사람을 흉내 내거나 속이는 데 쓰면 안 돼요.", "に従い、他人のなりすましや人をだます目的には使えません。")}
                  {ai.cached && (
                    <>
                      {" "}
                      <button type="button" onClick={clearAiVoice} className="underline">
                        {tr("받은 모델 지우기", "ダウンロードしたモデルを削除")}
                      </button>
                    </>
                  )}
                </>
              )
            }
          >
            <div className="flex flex-wrap items-center gap-2">
              <Chips
                options={[
                  { id: "browser", label: tr("기본 목소리", "標準ボイス") },
                  { id: "ai", label: tr("고오급 목소리", "高級ボイス") },
                ]}
                value={v.engine}
                onChange={(engine) => set({ engine })}
              />
              {v.engine === "browser" ? (
                <select
                  aria-label={tr("목소리", "声")}
                  className={`${inputClass} w-auto min-w-[12rem] flex-1`}
                  value={v.voiceName}
                  onChange={(e) => set({ voiceName: e.target.value })}
                >
                  <option value="">{tr("자동 (자연스러운 목소리 먼저)", "自動 (自然な声を優先)")}</option>
                  {voices.map((voice) => (
                    <option key={voice.name} value={voice.name}>
                      {voice.name}
                      {voice.localService ? "" : tr(" (온라인)", " (オンライン)")}
                    </option>
                  ))}
                </select>
              ) : (
                <select
                  aria-label={tr("목소리", "声")}
                  className={`${inputClass} w-auto min-w-[12rem] flex-1`}
                  value={v.aiVoice}
                  onChange={(e) => set({ aiVoice: e.target.value })}
                >
                  <option value="">{tr("면접관 성별에 맞추기", "面接官の性別に合わせる")}</option>
                  {AI_VOICES.map((a) => (
                    <option key={a.id} value={a.id}>
                      {optionLabel(a, getLang())}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </Field>

          {v.engine === "ai" && (
            <div className="mb-5 border-[3px] border-black p-3" style={{ background: "#fffbe0", boxShadow: "3px 3px 0 #000" }}>
              <p className="text-sm font-black text-black">{tr(`다운로드가 필요합니다(약 ${AI_DOWNLOAD_MB}MB)`, `ダウンロードが必要です(約${AI_DOWNLOAD_MB}MB)`)}</p>
              <p className="mt-1 text-xs leading-relaxed text-black/70">
                {tr(
                  "공개 음성 합성 모델 Supertonic 3을 사용하면 조금 더 자연스러운 목소리를 사용할 수 있어요. WebGPU를 지원하는 브라우저(최신 크롬·엣지 등)가 필요하며, PC 환경에서 사용하시길 권장합니다.",
                  "公開音声合成モデルSupertonic 3を使うと、より自然な声で読み上げられます。WebGPUに対応したブラウザ(最新のChrome・Edgeなど)が必要で、PCでのご利用をおすすめします。",
                )}
              </p>
              <div className="mt-3">
                {ai.webgpu === false ? (
                  <p className="text-sm font-bold" style={{ color: C.red }}>
                    {tr("이 브라우저나 기기는 WebGPU를 지원하지 않아 고오급 목소리를 쓸 수 없어요. 기본 목소리로 읽어요.", "このブラウザまたは端末はWebGPUに対応していないため、高級ボイスを使えません。標準ボイスで読み上げます。")}
                  </p>
                ) : ai.ready ? (
                  <p className="text-sm font-bold text-[#2f7d32]">{tr("준비됐어요.", "準備できました。")}</p>
                ) : ai.loading ? (
                  <div>
                    <div className="h-4 w-full border-2 border-black bg-white">
                      <div className="h-full transition-[width]" style={{ width: `${Math.round(ai.progress * 100)}%`, background: C.cyan }} />
                    </div>
                    <p className="mt-1 text-xs font-bold text-black">
                      {ai.progress < 1
                        ? tr(
                            `받는 중 ${Math.round(ai.progress * AI_DOWNLOAD_MB)} / ${AI_DOWNLOAD_MB}MB — 이 탭을 닫지 말아 주세요`,
                            `ダウンロード中 ${Math.round(ai.progress * AI_DOWNLOAD_MB)} / ${AI_DOWNLOAD_MB}MB — このタブを閉じないでください`,
                          )
                        : tr("모델을 올리는 중… 잠시만요", "モデルを読み込んでいます… 少々お待ちください")}
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void loadAiVoice(true).catch(() => {})}
                    className="inline-flex items-center gap-1 border-2 border-black px-3 py-1.5 text-sm font-bold text-white"
                    style={{ background: C.red, boxShadow: "2px 2px 0 #000" }}
                  >
                    <IconDownload /> {ai.cached ? tr("고오급 목소리 켜기", "高級ボイスをオンにする") : tr("모델 다운로드", "モデルをダウンロード")}
                  </button>
                )}
                {ai.error && ai.webgpu !== false && (
                  <p className="mt-2 text-xs font-bold" style={{ color: C.red }}>
                    {ai.error}
                  </p>
                )}
              </div>
            </div>
          )}

          <Field label={tr("빠르기", "速さ")}>
            <Segmented
              options={RATES.map((r) => ({ id: r.id, label: optionLabel(r, getLang()) }))}
              value={nearestStep(RATES, v.rate, "normal")}
              onChange={(id) => set({ rate: RATES.find((r) => r.id === id)!.rate })}
            />
          </Field>
          {v.engine === "browser" && (
            <Field label={tr("높낮이", "高さ")} hint={tr("낮추면 굵은 목소리, 높이면 가는 목소리가 돼요.", "低くすると太い声、高くすると細い声になります。")}>
              <Segmented
                options={PITCHES.map((p) => ({ id: p.id, label: optionLabel(p, getLang()) }))}
                value={nearestStep(PITCHES, v.pitch, "normal")}
                onChange={(id) => set({ pitch: PITCHES.find((p) => p.id === id)!.pitch })}
              />
            </Field>
          )}
          <button
            type="button"
            onClick={() => (previewing ? stopPreview() : void preview())}
            // 고오급 목소리를 골랐는데 모델이 아직 준비되지 않았으면 들어볼 수 없다
            disabled={v.engine === "ai" && !ai.ready && !previewing}
            title={v.engine === "ai" && !ai.ready ? tr("모델을 먼저 다운로드해 주세요", "先にモデルをダウンロードしてください") : undefined}
            className="inline-flex items-center gap-1 border-2 border-black bg-white px-3 py-1.5 text-sm font-bold text-black hover:bg-yellow-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
          >
            {previewState === "loading" ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black" aria-hidden />
                {tr("목소리 준비 중…", "音声を準備中…")}
              </>
            ) : previewState === "playing" ? (
              <>
                <IconStop /> {tr("멈추기", "停止")}
              </>
            ) : (
              <>
                <IconSpeaker /> {tr("들어보기", "試聴する")}
              </>
            )}
          </button>
        </>
      )}
    </>
  );
}

// ── 탭: 질문 ──────────────────────────────────────────────

function move<T>(list: T[], i: number, d: number): T[] {
  const j = i + d;
  if (j < 0 || j >= list.length) return list;
  const a = [...list];
  [a[i], a[j]] = [a[j], a[i]];
  return a;
}

/** 테두리 없는 회색 아이콘 버튼 — 입력칸과 겹쳐 보이지 않게 가볍게 둔다 */
/** 위·아래 순서 버튼 — 지우기 버튼과 떨어진 왼쪽에 둔다 */
function MoveBtns({ what, onUp, onDown, first, last }: { what: string; onUp: () => void; onDown: () => void; first: boolean; last: boolean }) {
  const cls =
    "grid h-[18px] w-6 shrink-0 place-items-center rounded text-black/40 hover:bg-black/5 hover:text-black disabled:pointer-events-none disabled:opacity-20";
  return (
    <div className="flex shrink-0 flex-col">
      <button type="button" onClick={onUp} disabled={first} aria-label={`${what} ${tr("위로", "を上へ")}`} title={`${what} ${tr("위로", "を上へ")}`} className={cls}>
        <IconUp className="h-3.5 w-3.5" />
      </button>
      <button type="button" onClick={onDown} disabled={last} aria-label={`${what} ${tr("아래로", "を下へ")}`} title={`${what} ${tr("아래로", "を下へ")}`} className={cls}>
        <IconDown className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function GhostBtn({
  onClick,
  label,
  children,
  disabled,
  danger,
}: {
  onClick: () => void;
  label: string;
  children: ReactNode;
  disabled?: boolean;
  /** 지우기처럼 되돌릴 수 없는 동작 — 올리면 빨갛게 */
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`grid h-7 w-7 shrink-0 place-items-center rounded-md text-black/40 disabled:pointer-events-none disabled:opacity-25 ${danger ? "hover:bg-[#e8262a]/10 hover:text-[#e8262a]" : "hover:bg-black/5 hover:text-black"}`}
    >
      {children}
    </button>
  );
}

const fieldClass =
  "w-full rounded-lg border border-transparent bg-black/[0.045] px-3 py-2 text-[15px] leading-relaxed text-black outline-none placeholder:text-black/35 hover:bg-black/[0.06] focus:border-[#19a8e6] focus:bg-white";

function QuestionsPanel({ settings, setSettings }: Props) {
  const cats = settings.categories;
  const setCats = (fn: (c: Category[]) => Category[]) => setSettings((s) => ({ ...s, categories: fn(s.categories) }));
  const setCat = (ci: number, fn: (c: Category) => Category) => setCats((cs) => cs.map((c, i) => (i === ci ? fn(c) : c)));
  const setQ = (ci: number, qid: string, fn: (q: Category["questions"][number]) => Category["questions"][number]) =>
    setCat(ci, (c) => ({ ...c, questions: c.questions.map((x) => (x.id === qid ? fn(x) : x)) }));

  return (
    <div className="mx-auto max-w-2xl">
      <p className="mb-5 text-[13px] leading-relaxed text-black/55">
        {tr(
          "카테고리로 질문을 묶고, 질문마다 꼬리 질문을 달 수 있어요. 꼬리 질문은 본 질문 바로 다음에 나와요. 빈 질문은 면접에서 빠져요.",
          "質問をカテゴリーでまとめ、質問ごとに深掘り質問をつけられます。深掘り質問は元の質問のすぐ後に出ます。空の質問は面接から外れます。",
        )}
      </p>

      {cats.map((cat, ci) => (
        <section key={cat.id} className={ci > 0 ? "mt-8 border-t border-black/10 pt-6" : ""}>
          {/* 카테고리 머리줄 */}
          <div className="mb-3 flex items-center gap-1">
            <MoveBtns
              what={tr("카테고리", "カテゴリー")}
              onUp={() => setCats((cs) => move(cs, ci, -1))}
              onDown={() => setCats((cs) => move(cs, ci, 1))}
              first={ci === 0}
              last={ci === cats.length - 1}
            />
            <input
              className="min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-1 py-0.5 text-lg font-black text-black outline-none placeholder:text-black/30 hover:border-black/10 focus:border-[#19a8e6] focus:bg-white"
              value={cat.name}
              maxLength={40}
              onChange={(e) => setCat(ci, (c) => ({ ...c, name: e.target.value }))}
              placeholder={tr("카테고리 이름", "カテゴリー名")}
              aria-label={tr("카테고리 이름", "カテゴリー名")}
            />
            <span className="mr-1 shrink-0 text-xs font-bold text-black/40">{tr(`${cat.questions.length}개`, `${cat.questions.length}問`)}</span>
            <GhostBtn danger label={tr("카테고리 지우기", "カテゴリーを削除")} onClick={() => setCats((cs) => cs.filter((_, i) => i !== ci))}>
              <IconTrash />
            </GhostBtn>
          </div>

          <ol className="flex flex-col gap-4">
            {cat.questions.map((q, qi) => (
              <li key={q.id} className="group">
                <div className="flex items-start gap-1">
                  <div className="mt-0.5 opacity-60 group-focus-within:opacity-100 group-hover:opacity-100">
                    <MoveBtns
                      what={tr("질문", "質問")}
                      onUp={() => setCat(ci, (c) => ({ ...c, questions: move(c.questions, qi, -1) }))}
                      onDown={() => setCat(ci, (c) => ({ ...c, questions: move(c.questions, qi, 1) }))}
                      first={qi === 0}
                      last={qi === cat.questions.length - 1}
                    />
                  </div>
                  <span className="mt-2 mr-1 w-7 shrink-0 text-right text-sm font-black" style={{ color: C.cyan }}>
                    Q{qi + 1}
                  </span>
                  <textarea
                    className={`${fieldClass} min-h-[2.75rem] resize-none`}
                    rows={2}
                    value={q.text}
                    maxLength={500}
                    onChange={(e) => setQ(ci, q.id, (x) => ({ ...x, text: e.target.value }))}
                    placeholder={tr("면접관이 물을 질문", "面接官がする質問")}
                    aria-label={tr(`질문 ${qi + 1}`, `質問 ${qi + 1}`)}
                  />
                  <div className="mt-1.5 ml-1 shrink-0 opacity-60 group-focus-within:opacity-100 group-hover:opacity-100">
                    <GhostBtn danger label={tr("질문 지우기", "質問を削除")} onClick={() => setCat(ci, (c) => ({ ...c, questions: c.questions.filter((x) => x.id !== q.id) }))}>
                      <IconTrash />
                    </GhostBtn>
                  </div>
                </div>

                {/* 꼬리 질문 */}
                <div className="mt-2 ml-[4.25rem] border-l-2 border-black/10 pl-3">
                  {q.followUps.map((f, fi) => (
                    <div key={fi} className="mb-1.5 flex items-center gap-1.5">
                      <input
                        className={`${fieldClass} py-1.5 text-sm`}
                        value={f}
                        maxLength={500}
                        onChange={(e) => setQ(ci, q.id, (x) => ({ ...x, followUps: x.followUps.map((y, k) => (k === fi ? e.target.value : y)) }))}
                        placeholder={tr("이어서 물을 질문", "続けてする質問")}
                        aria-label={tr(`질문 ${qi + 1}의 꼬리 질문 ${fi + 1}`, `質問 ${qi + 1}の深掘り質問 ${fi + 1}`)}
                      />
                      <GhostBtn danger label={tr("꼬리 질문 지우기", "深掘り質問を削除")} onClick={() => setQ(ci, q.id, (x) => ({ ...x, followUps: x.followUps.filter((_, k) => k !== fi) }))}>
                        <IconTrash />
                      </GhostBtn>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => setQ(ci, q.id, (x) => ({ ...x, followUps: [...x.followUps, ""] }))}
                    className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-bold text-black/45 hover:bg-black/5 hover:text-black"
                  >
                    <IconPlus className="h-3.5 w-3.5" /> {tr("꼬리 질문", "深掘り質問")}
                  </button>
                </div>
              </li>
            ))}
          </ol>

          <button
            type="button"
            onClick={() => setCat(ci, (c) => ({ ...c, questions: [...c.questions, { id: newId("q"), text: "", followUps: [] }] }))}
            className="mt-3 ml-[4.25rem] inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-bold hover:bg-black/5"
            style={{ color: C.cyan }}
          >
            <IconPlus /> {tr("질문 추가", "質問を追加")}
          </button>
        </section>
      ))}

      <div className="mt-8 flex flex-col items-stretch gap-3 border-t border-black/10 pt-6">
        <button
          type="button"
          onClick={() => setCats((cs) => [...cs, { id: newId("c"), name: "", questions: [{ id: newId("q"), text: "", followUps: [] }] }])}
          className="inline-flex items-center justify-center gap-1 rounded-lg border-2 border-dashed border-black/20 py-2.5 text-sm font-bold text-black/60 hover:border-black/40 hover:text-black"
        >
          <IconPlus /> {tr("카테고리 추가", "カテゴリーを追加")}
        </button>
        <button type="button" onClick={() => setCats(() => defaultSettings(getLang()).categories)} className="self-center text-xs font-bold text-black/40 underline hover:text-black">
          {tr("예시 질문으로 되돌리기", "サンプルの質問に戻す")}
        </button>
      </div>
    </div>
  );
}

// ── 탭: 진행 방식 ─────────────────────────────────────────

function FlowPanel({ settings, setSettings }: Props) {
  const set = (patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch }));
  const total = countQuestions(settings);
  return (
    <>
      <div className="flex flex-wrap items-start gap-x-8">
        <Field label={tr("질문 순서", "質問の順番")}>
          <Chips
            options={[
              { id: "sequential", label: tr("순서대로", "順番どおり") },
              { id: "random", label: tr("랜덤", "ランダム") },
            ]}
            value={settings.order}
            onChange={(order) => set({ order })}
          />
          {settings.order === "random" && (
            <div className="mt-3 -mb-3">
              <Toggle
                checked={settings.keepCategoryOrder}
                onChange={(keepCategoryOrder) => set({ keepCategoryOrder })}
                label={tr("카테고리 순서는 지키기", "カテゴリーの順番は守る")}
                hint={tr("켜면 카테고리 안에서만 섞어요.", "オンにするとカテゴリー内でのみシャッフルします。")}
              />
            </div>
          )}
        </Field>
        <Field label={tr("물어볼 질문 수", "質問する数")} hint={tr(`0이면 전부(${total}개) 물어요.`, `0ならすべて(${total}問)質問します。`)}>
          <input
            type="number"
            min={0}
            max={999}
            className="w-20 border-2 border-black bg-white px-2 py-1.5 text-sm text-black outline-none focus:bg-yellow-50"
            value={settings.limit}
            onChange={(e) => set({ limit: Math.max(0, Math.min(999, Math.round(Number(e.target.value) || 0))) })}
          />
        </Field>
      </div>
      <div className="mt-2 border-t-2 border-black/10 pt-4">
        <Toggle checked={settings.showQuestionText} onChange={(showQuestionText) => set({ showQuestionText })} label={tr("질문 텍스트 표시", "質問テキストを表示")} hint={tr("끄면 대사창 없이 목소리로만 질문해요.", "オフにするとセリフ欄なしで音声だけで質問します。")} />
        {!settings.showQuestionText && !settings.voice.enabled && (
          <p className="mb-3 border-2 px-2 py-1 text-xs font-bold" style={{ borderColor: C.red, color: C.red }}>
            {tr(
              "목소리도 꺼져 있어서 질문을 알 방법이 없어요. ‘면접장·면접관’ 탭의 ‘면접관의 성대’에서 읽기를 켜 주세요.",
              "音声もオフなので質問がわかりません。「面接会場・面接官」タブの「面接官の声帯」で読み上げをオンにしてください。",
            )}
          </p>
        )}
        <Toggle checked={settings.showTimer} onChange={(showTimer) => set({ showTimer })} label={tr("소요 시간 표시", "所要時間を表示")} hint={tr("면접 중 왼쪽 위에 MM:SS로 보여요.", "面接中、左上にMM:SSで表示します。")} />
        <Toggle
          checked={settings.showQuestionCount}
          onChange={(showQuestionCount) => set({ showQuestionCount })}
          label={tr("질문 번호 표시", "質問番号を表示")}
          hint={tr("대사창 오른쪽 아래에 '2 / 5'처럼 몇 번째 질문인지 보여요.", "セリフ欄の右下に「2 / 5」のように何問目かを表示します。")}
        />
      </div>
    </>
  );
}

// ── 진행 방식 탭의 녹화 장비 ───────────────────────────────────────

function DevicePanel({ settings, setSettings, children }: Props & { children?: ReactNode }) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const videoRef = useStreamVideo(stream);
  const level = useMicLevel(stream);
  const streamRef = useRef<MediaStream | null>(null);

  const start = async (cameraId = settings.cameraId, micId = settings.micId) => {
    stopStream(streamRef.current);
    try {
      const s = await openStream(cameraId, micId);
      streamRef.current = s;
      setStream(s);
      setError(null);
      setDevices(await navigator.mediaDevices.enumerateDevices());
    } catch (e) {
      // 고른 장치가 사라졌으면 기본 장치로 한 번 더
      if (cameraId || micId) {
        setSettings((s) => ({ ...s, cameraId: "", micId: "" }));
        return start("", "");
      }
      streamRef.current = null;
      setStream(null);
      setError(mediaError(e));
      // 권한이 없거나 장치를 못 열면 스위치를 다시 끈다
      setSettings((s) => ({ ...s, useCamera: false }));
    }
  };

  // 스위치가 켜져 있는 동안만 카메라·마이크를 연다(탭을 벗어나면 닫는다)
  useEffect(() => {
    if (!settings.useCamera) return;
    void start();
    return () => {
      stopStream(streamRef.current);
      streamRef.current = null;
      setStream(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.useCamera]);

  const cams = devices.filter((d) => d.kind === "videoinput");
  const mics = devices.filter((d) => d.kind === "audioinput");

  return (
    <>
      <div className="mb-4">
        <Switch
          checked={settings.useCamera}
          onChange={(useCamera) => {
            setError(null);
            setSettings((s) => ({ ...s, useCamera }));
          }}
          label={tr("카메라·마이크", "カメラ・マイク")}
        />
      </div>
      {error && <p className="mb-3 text-sm font-bold" style={{ color: C.red }}>{error}</p>}
      {children}

      {settings.useCamera && (
        <div className="mt-2 grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="relative aspect-video border-[3px] border-black bg-[#222]">
            <video ref={videoRef} muted playsInline className="h-full w-full -scale-x-100 object-cover" />
            {!stream && <p className="absolute inset-0 grid place-items-center text-sm font-bold text-white/60">{error ? tr("카메라 꺼짐", "カメラオフ") : tr("카메라를 켜는 중…", "カメラを起動中…")}</p>}
          </div>
          <div>
            <Field label={tr("마이크 음량", "マイク音量")}>
              <div className="h-5 w-full border-2 border-black bg-white">
                <div className="h-full transition-[width] duration-75" style={{ width: `${Math.round(level * 100)}%`, background: level > 0.75 ? C.red : "#2fb34a" }} />
              </div>
              <p className="mt-1 text-xs text-black/60">{stream ? tr("말해 보세요. 막대가 움직이면 잘 들려요.", "話してみてください。バーが動けば聞こえています。") : tr("켜면 소리 크기가 막대로 보여요.", "オンにすると音量がバーで表示されます。")}</p>
            </Field>
            {cams.length > 0 && (
              <Field label={tr("카메라", "カメラ")}>
                <select
                  className={inputClass}
                  value={settings.cameraId}
                  onChange={(e) => {
                    setSettings((s) => ({ ...s, cameraId: e.target.value }));
                    void start(e.target.value, settings.micId);
                  }}
                >
                  <option value="">{tr("기본 카메라", "標準のカメラ")}</option>
                  {cams.map((d, i) => (
                    <option key={d.deviceId} value={d.deviceId}>{d.label || `${tr("카메라", "カメラ")} ${i + 1}`}</option>
                  ))}
                </select>
              </Field>
            )}
            {mics.length > 0 && (
              <Field label={tr("마이크", "マイク")}>
                <select
                  className={inputClass}
                  value={settings.micId}
                  onChange={(e) => {
                    setSettings((s) => ({ ...s, micId: e.target.value }));
                    void start(settings.cameraId, e.target.value);
                  }}
                >
                  <option value="">{tr("기본 마이크", "標準のマイク")}</option>
                  {mics.map((d, i) => (
                    <option key={d.deviceId} value={d.deviceId}>{d.label || `${tr("마이크", "マイク")} ${i + 1}`}</option>
                  ))}
                </select>
              </Field>
            )}
          </div>
        </div>
      )}
    </>
  );
}
