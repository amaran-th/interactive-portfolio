import { redirect } from "next/navigation";

/** 이력은 메인의 섹션으로 합쳤다 — 예전 주소는 그 섹션으로 보낸다 */
export default function CareerPage() {
  redirect("/#career");
}
