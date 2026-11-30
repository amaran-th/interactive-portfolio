import type { DiagramId } from "../data";

/** 단계 흐름의 한 칸 — accent: 자동화한 단계, human: 사람이 판단하는 단계 */
export type FlowStep = {
  label: string;
  sub?: string;
  tone?: "accent" | "human";
};

export type FlowSpec = {
  title: string;
  steps: FlowStep[];
  /** 전후 비교 지표 이름 */
  metric: string;
  before: { label: string; value: string };
  after: { label: string; value: string };
};

/**
 * 단계 흐름 도식의 내용 — 사이트 슬라이드의 어두운 도식 장(`FlowDiagram`)과
 * PDF 포트폴리오의 흐름 그림이 같이 쓴다.
 */
export const FLOWS: Partial<Record<DiagramId, FlowSpec>> = {
  swagger: {
    title: "/swagger 커맨드 한 번의 흐름",
    steps: [
      { label: "백엔드가 Swagger(OpenAPI) 명세 갱신" },
      {
        label: "/swagger 실행",
        sub: "Claude Code 커스텀 커맨드",
        tone: "accent",
      },
      {
        label: "타입·API 클라이언트 재생성",
        sub: "swagger-typescript-api",
        tone: "accent",
      },
      { label: "변경점 확인", tone: "accent" },
      {
        label: "검토 후 반영",
        sub: "프론트·백엔드가 합의한 같은 검증 방식",
        tone: "human",
      },
    ],
    metric: "API 동기화 작업 시간",
    before: { label: "수동", value: "30분" },
    after: { label: "/swagger", value: "5분 미만" },
  },
  agent: {
    title: "요청 명령 하나가 템플릿이 되기까지",
    steps: [
      { label: "사용자가 요청 명령 입력", tone: "human" },
      {
        label: "AI 에이전트 작업",
        sub: "CopilotKit · @ag-ui/client",
        tone: "accent",
      },
      {
        label: "API 호출 → 화면 갱신",
        sub: "프론트엔드 구조·규격에 맞게 변환",
        tone: "accent",
      },
      {
        label: "템플릿 저장",
        sub: "화면과 서비스 데이터에 함께 반영",
        tone: "accent",
      },
    ],
    metric: "템플릿 구성 시간",
    before: { label: "수동 정의", value: "2시간+" },
    after: { label: "에이전트", value: "10분 사례" },
  },
};
