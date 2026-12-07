"use client";

import { useEffect, useState } from "react";
import DialogueBox, { VnButton } from "./DialogueBox";
import { tr } from "./lang";
import { C, headline, IconSkip, Photo, RoomPlaceholder } from "./look";

type Line = { text: string; choice?: { yes: string; no: string } };

const OPENING_KO: Line[] = [
  { text: "당신은 면접을 앞두고 있습니다..." },
  {
    text: "긴장되시나요?",
    choice: {
      yes: "괜찮아요! 저희가 도와드리겠습니다.",
      no: "멋지네요! 그래도 마지막으로 연습을 한 번 하고 가는 편이 안심이 되지 않겠어요?",
    },
  },
];

const OPENING_JA: Line[] = [
  { text: "あなたは面接を控えています..." },
  {
    text: "緊張していますか？",
    choice: {
      yes: "大丈夫です！私たちがお手伝いします。",
      no: "素晴らしいですね！それでも、最後に一度練習しておいたほうが安心できると思いませんか？",
    },
  },
];

const REST_KO: Line[] = [
  {
    text: "개발자의 예산 이슈로 인해 real한 3D 모델링이라든지, 쌈박한 질문을 만들어주고 녹화 영상을 분석해주는 고오급 AI 기술은 아쉽게도 탑재되어 있지 않습니다.\n(하지만 무료랍니다!)",
  },
  { text: "사전 셋팅을 들어가면 우리의 면접을 도와줄 면접관을 입맛대로 꾸밀 수 있어요.\n(이름도 지어줄 수 있답니다!)" },
  { text: "면접 질문을 미리 작성해주시면, 모의 면접에서 면접관이 직접 질문을 읽어줍니다! 원하는 목소리도 직접 선택할 수 있답니다." },
  { text: "원한다면 모의 면접을 진행하는 당신의 모습을 다운로드할 수 있게 녹화해드려요! 서버에는 저장되지 않으니 걱정 마세요." },
  { text: "자 그럼, 합격을 위해 면접실로 들어가볼까요?" },
];

const REST_JA: Line[] = [
  {
    text: "開発者の予算の都合で、リアルな3Dモデリングや、イケてる質問を作ってくれたり録画を分析してくれたりする高級AI技術は、残念ながら搭載されていません。\n(でも無料です！)",
  },
  { text: "事前設定に入ると、面接を手伝ってくれる面接官をお好みどおりに仕立てられます。\n(名前もつけられますよ！)" },
  { text: "面接の質問をあらかじめ書いておけば、模擬面接で面接官が質問を読み上げてくれます！声もお好みで選べます。" },
  { text: "ご希望なら、模擬面接をしているあなたの姿を録画して、ダウンロードできるようにします！サーバーには保存されないのでご安心ください。" },
  { text: "それでは、合格を目指して面接室に入ってみましょうか？" },
];

/** 처음 들어왔을 때 재생하는 비주얼 노벨식 프롤로그. 건너뛸 수 있다 */
export default function Prologue({ onDone }: { onDone: () => void }) {
  const [lines, setLines] = useState<Line[]>(() => tr(OPENING_KO, OPENING_JA));
  const [index, setIndex] = useState(0);
  const line = lines[index];
  const waitingChoice = !!line.choice && index === lines.length - 1;

  const advance = () => {
    if (waitingChoice) return;
    if (index + 1 < lines.length) setIndex(index + 1);
    else onDone();
  };

  const choose = (answer: string) => {
    setLines([...lines, { text: answer }, ...tr(REST_KO, REST_JA)]);
    setIndex(index + 1);
  };

  // Space·Enter는 대사창이 받고, Esc는 어디서든 건너뛴다
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDone]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      <Photo
        srcs={[]}
        alt=""
        className="absolute inset-0 opacity-60"
        imgClassName="h-full w-full object-cover blur-[2px]"
        fallback={<RoomPlaceholder />}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.7))]" />

      <button
        type="button"
        onClick={onDone}
        className={`${headline} absolute top-3 right-3 z-20 inline-flex items-center gap-1 border-[3px] border-black px-3 py-1 text-sm text-black`}
        style={{ background: C.yellow, boxShadow: "3px 3px 0 #000" }}
      >
        {tr("건너뛰기", "スキップ")} <IconSkip />
      </button>

      <p className="absolute top-4 left-4 z-10 text-xs font-bold text-white/70">
        {index + 1} / 8
      </p>

      <div className="absolute inset-x-0 bottom-0 z-10 p-4 pb-6 sm:p-8">
        <DialogueBox
          key={index}
          text={line.text}
          onAdvance={advance}
          actions={
            waitingChoice && line.choice ? (
              <>
                <VnButton onClick={() => choose(line.choice!.yes)}>{tr("네", "はい")}</VnButton>
                <VnButton tone="white" onClick={() => choose(line.choice!.no)}>
                  {tr("아니오", "いいえ")}
                </VnButton>
              </>
            ) : undefined
          }
        />
      </div>
    </div>
  );
}
