"use client";

import { interviewerPhoto, type Settings } from "./interview";
import { tr } from "./lang";
import { Burst, C, headline, IconDoor, IconGear, IconReplay, Oval, Outlined, Photo, PersonPlaceholder } from "./look";

const LEFT_MODEL = [interviewerPhoto({ gender: "female", age: "30s", expression: "kind" })];
const RIGHT_MODEL = [interviewerPhoto({ gender: "male", age: "50s", expression: "neutral" })];

/** 마트 진열대에 걸린 포장지처럼 생긴 메인 화면 */
export default function MainMenu({
  settings,
  questionCount,
  onSetup,
  onEnter,
  onPrologue,
}: {
  settings: Settings;
  questionCount: number;
  onSetup: () => void;
  onEnter: () => void;
  onPrologue: () => void;
}) {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-3 overflow-y-auto px-3 py-4"
      style={{
        // 진열대 선반 줄무늬
        background:
          "repeating-linear-gradient(180deg, #e9ecef 0 46px, #cfd4da 46px 52px, #f5f6f7 52px 120px)",
      }}
    >
      <div
        className="relative flex min-h-[min(780px,calc(100%-64px))] w-full max-w-[540px] shrink-0 flex-col overflow-hidden rounded-[28px] border-[3px] border-[#d8c200] shadow-[6px_10px_0_rgba(0,0,0,0.18)]"
        style={{ background: C.cream }}
      >
        {/* 걸이 구멍이 있는 윗단 */}
        <div className="relative h-12 shrink-0" style={{ background: C.yellow }}>
          <div className="absolute top-3 left-1/2 h-5 w-28 -translate-x-1/2 rounded-full bg-[#5a5a5a] shadow-[inset_0_3px_4px_rgba(0,0,0,0.6)]" />
        </div>

        <div className="relative px-4 pt-3 pb-2 text-center">
          <p className="text-[11px] font-bold tracking-widest text-[#888]">{tr("긴장 해소용 · 1인 가구 · 전자레인지 사용 불가", "緊張ほぐし用・おひとりさま向け・電子レンジ不可")}</p>
          <h1 className="mt-1 flex flex-col items-center leading-[0.95]">
            <Outlined color={C.cyan} stroke={C.navy} width={7} className={tr("text-[clamp(2.6rem,11vw,4.2rem)]", "text-[clamp(1.9rem,8.5vw,3.8rem)]")}>
              {tr("밤티-면접", "バムティ面接")}
            </Outlined>
            <Outlined
              color={C.yellow}
              stroke="#000"
              width={8}
              className={tr("text-[clamp(2.4rem,10vw,3.9rem)]", "text-[clamp(1.6rem,7vw,3.1rem)]")}
              style={{ textShadow: "4px 4px 0 rgba(0,0,0,0.15)" }}
            >
              {tr("시뮬레이션", "シミュレーション")}
            </Outlined>
          </h1>

          <Burst size={98} className="absolute top-2 -left-1 -rotate-12 sm:left-2">
            {tr("긴장", "緊張")}
            <br />
            {tr("완화!", "緩和!")}
          </Burst>
        </div>

        {/* 실사 손 — 제목 아래 한 줄을 따로 두고, 팔이 잘린 끝은 포장지 오른쪽 밖으로 빼서 가린다 */}
        <div className="relative h-16 shrink-0 sm:h-20">
          <span className="absolute top-5 right-[118px] -rotate-3 text-xs font-bold text-[#333] sm:right-[150px] sm:text-sm">
            {tr("손도 안 떨림", "手も震えない")}
            <svg viewBox="0 0 60 20" className="mt-0.5 ml-auto h-4 w-12" aria-hidden>
              <path d="M2 4 C20 18 40 18 58 6" stroke="#333" strokeWidth="2" fill="none" />
              <path d="M50 3 L58 6 L53 13" stroke="#333" strokeWidth="2" fill="none" />
            </svg>
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/bamti-interview/hand-thumbs-up.png"
            alt=""
            draggable={false}
            className="pointer-events-none absolute -top-8 -right-12 z-10 w-[150px] -rotate-[38deg] drop-shadow-[2px_4px_3px_rgba(0,0,0,0.25)] sm:-top-10 sm:-right-14 sm:w-[180px]"
          />
        </div>

        <div className="flex flex-1 flex-col">

        {/* 가운데 블리스터: 버튼 두 개 */}
        <div className="relative mx-auto my-auto flex w-[66%] min-w-[236px] flex-col items-center gap-3 rounded-[50%] border-2 border-white/80 px-5 py-9 shadow-[inset_0_0_30px_rgba(255,255,255,0.9),0_6px_18px_rgba(0,0,0,0.15)]"
          style={{ background: "radial-gradient(ellipse at 35% 30%, #fff 0%, #fff3b0 45%, #f2c94c 100%)" }}
        >
          <MenuButton onClick={onSetup} icon={<IconGear className="h-5 w-5" />} tone="cyan">
            {tr("사전 셋팅", "事前設定")}
          </MenuButton>
          <MenuButton onClick={onEnter} icon={<IconDoor className="h-5 w-5" />} tone="red">
            {tr("모의 면접실 입장", "模擬面接室へ入室")}
          </MenuButton>
        </div>

        {/* 실사 사진 오려 붙이기 */}
        <div className="pointer-events-none relative -mt-28 flex h-44 items-end justify-between sm:h-52">
          <div className="relative h-full w-[34%]">
            <Photo
              srcs={LEFT_MODEL}
              alt=""
              className="absolute inset-0"
              imgClassName="h-full w-full object-contain object-bottom"
              fallback={<PersonPlaceholder label="female-30s-kind.png" />}
            />
            <Oval className="absolute bottom-2 left-1 -rotate-6 text-base">{tr("합격!", "合格!")}</Oval>
          </div>
          <div className="relative h-full w-[30%]">
            <Photo
              srcs={RIGHT_MODEL}
              alt=""
              className="absolute inset-0"
              imgClassName="h-full w-full object-contain object-bottom"
              fallback={<PersonPlaceholder label="male-50s-neutral.png" />}
            />
            <Oval className="absolute top-2 right-0 rotate-6 text-sm">{tr("든든하다", "頼もしい")}</Oval>
          </div>
        </div>

        </div>

        {/* 아랫단 */}
        <div className="relative flex shrink-0 items-center gap-2 px-3 py-2" style={{ background: C.yellow }}>
          <p className="shrink-0 text-[10px] leading-tight font-bold text-black sm:text-xs">
            NET WT: {tr(`질문 ${questionCount}개`, `質問 ${questionCount}問`)}
            <br />
            Includes 1 {settings.interviewer.name || tr("면접관", "面接官")}
          </p>
          <p className={`${headline} flex-1 text-center text-sm text-black sm:text-lg`}>{tr("그냥 들어가서 대답하세요!", "とにかく入って答えるだけ!")}</p>
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[#2f7d32] bg-white text-center text-[9px] leading-tight font-black text-[#2f7d32]">
            {tr("밤티", "バムティ")}
            <br />
            {tr("인증", "認証")}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-3 gap-y-0.5">
        <button
          type="button"
          onClick={onPrologue}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#555] underline underline-offset-2 hover:text-black"
        >
          <IconReplay className="h-3.5 w-3.5" /> {tr("프롤로그 다시 보기", "プロローグをもう一度見る")}
        </button>
        {/* 인물·장소 사진은 실제가 아님을 밝힌다 — 자세한 내용은 사용 안내 */}
        <p className="text-center text-[11px] leading-snug text-[#666] break-keep">{tr("※ 본 서비스의 인물·장소 이미지는 AI로 생성되었으며, 실존 인물·장소와 무관합니다.", "※本サービスの人物・場所の画像はAIで生成したものであり、実在の人物・場所とは関係ありません。")}</p>
      </div>
    </div>
  );
}

function MenuButton({
  children,
  onClick,
  icon,
  tone,
}: {
  children: React.ReactNode;
  onClick: () => void;
  icon: React.ReactNode;
  tone: "cyan" | "red";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${headline} pointer-events-auto relative z-10 inline-flex w-full items-center justify-center gap-2 border-[3px] border-black px-3 py-2.5 text-base whitespace-nowrap text-white transition-transform hover:-rotate-1 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:text-xl`}
      style={{ background: tone === "cyan" ? C.cyan : C.red, boxShadow: "4px 4px 0 #000", textShadow: "2px 2px 0 rgba(0,0,0,0.35)" }}
    >
      {icon}
      {children}
    </button>
  );
}
