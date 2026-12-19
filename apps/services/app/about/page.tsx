import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "../_components/SiteFooter";
import { TOOLS } from "@/lib/tools";

export const metadata: Metadata = {
  title: "사이트 소개",
  description:
    "Lans가 혼자 만들고 운영하는 브라우저 도구 모음입니다. 운영 원칙, 문의 방법, 업데이트 기록을 안내합니다.",
  alternates: { canonical: "/about" },
};

// 업데이트 기록 — 최신순. 도구를 추가하거나 큰 기능을 바꾸면 맨 위에 적는다.
const UPDATES: { date: string; slug?: string; text: string }[] = [
  { date: "2026.12", text: "방문 통계(Google Analytics·Vercel Web Analytics) 도입, 개인정보처리방침 갱신" },
  { date: "2026.12", slug: "bamti-interview", text: "밤티 면접 시뮬레이션 추가 — 사전 셋팅·모의 면접실·녹화, 일본어판" },
  { date: "2026.12", text: "도구 페이지마다 표준 주소(canonical) 지정" },
  { date: "2026.11", slug: "voyager", text: "49년만에 도달한 1일 추가 — 보이저 1호 1광일 연대기, 영어판" },
  { date: "2026.11", slug: "char-counter", text: "글자수 세기 추가, 자기소개서 문항 칸과 메모장 보강" },
  { date: "2026.11", slug: "color-picker", text: "스포이트와 팔레트 추출기를 색상 추출기 하나로 합침" },
  { date: "2026.11", slug: "stage-lighting", text: "조명 연습실 추가 — 극장 객석, 사람 모델, 평면도 창, 좌석 시점" },
  { date: "2026.11", slug: "text-encoding", text: "문자 인코딩 변환기 추가" },
  { date: "2026.11", slug: "monorism", text: "모노리즘 추가" },
  { date: "2026.10", text: "개인정보처리방침 게시" },
  { date: "2026.08", slug: "asset-simulator", text: "자산 시뮬레이터 추가" },
  { date: "2026.07", slug: "nemo-nemo-beam", text: "네모네모빔 추가" },
  { date: "2026.07", slug: "visual-novel-studio", text: "비주얼 노벨 스튜디오 추가" },
  { date: "2026.07", slug: "yearly-receipt", text: "올해의 영수증 만들기 추가" },
  { date: "2026.07", slug: "stellar-forge", text: "별들은 굉장한 빛메이커이다 추가" },
  { date: "2026.04", slug: "knit-muffler", text: "뜨개뜨개 추가" },
];

const linkClass =
  "font-bold text-point underline decoration-main decoration-2 underline-offset-4 hover:text-main";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold text-point">{title}</h2>
      <div className="mt-4 flex flex-col gap-3 leading-relaxed">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-dvh bg-white">
      <main className="mx-auto max-w-3xl px-6 py-16 text-ink">
        <h1 className="text-3xl font-extrabold tracking-tight text-point">사이트 소개</h1>
        <p className="mt-6 leading-relaxed">
          이 사이트는 Lans가 혼자 만들고 운영하는 브라우저 도구 모음입니다. 직접 필요해서
          만든 계산·글쓰기·창작 도구와 작은 게임 {TOOLS.length}개를 모았습니다.
        </p>

        <Section title="운영 원칙">
          <ul className="list-disc space-y-2 pl-5">
            <li>설치와 회원가입 없이 브라우저에서 바로 씁니다.</li>
            <li>
              입력한 내용과 불러온 파일은 브라우저 안에서만 처리하고 서버로 보내지 않습니다.
              저장 항목은{" "}
              <Link href="/privacy" className={linkClass}>
                개인정보처리방침
              </Link>
              에 모두 적어 두었습니다.
            </li>
            <li>도구마다 &lsquo;사용 안내&rsquo;에 쓰는 법과 자주 묻는 질문을 실제 동작 그대로 적습니다.</li>
            <li>사실 정보를 다루는 도구는 출처의 원래 값만 씁니다(예: 보이저 연대기는 NASA 공개 자료).</li>
          </ul>
        </Section>

        <Section title="문의">
          <p>오류 제보, 기능 제안, 그 밖의 문의는 이메일로 보내 주세요.</p>
          <p>
            이메일:{" "}
            <a href="mailto:songsy405@naver.com" className={linkClass}>
              songsy405@naver.com
            </a>
          </p>
        </Section>

        <Section title="업데이트 기록">
          <ol className="flex flex-col divide-y divide-sub">
            {UPDATES.map((u, i) => (
              <li key={i} className="flex gap-4 py-2.5">
                <span className="w-16 shrink-0 font-mono text-sm text-main">{u.date}</span>
                <span>
                  {u.slug ? (
                    <Link href={`/${u.slug}`} className="hover:text-point hover:underline">
                      {u.text}
                    </Link>
                  ) : (
                    u.text
                  )}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <p className="mt-16 text-sm">
          <Link href="/" className={linkClass}>
            홈으로 돌아가기
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
