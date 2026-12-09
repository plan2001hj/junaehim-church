/* =====================================================================
   예배 안내 — 예배 시간 · 다음 세대 예배 · 자주 묻는 질문
   ===================================================================== */
import type { PhotoName } from "./photos";

/* day = 예배 안내 페이지 사진 왼쪽 위 작은 표시 글자 */
export const services: { name: string; day: string; time: string; place: string; photo: PhotoName }[] = [
  { name: "주일 1부 대예배", day: "주일 1부", time: "오전 11:00", place: "본당", photo: "worship_hero" },
  { name: "주일 2부 청년부예배", day: "주일 2부", time: "오후 2:30", place: "본당", photo: "worship_hero3" },
  { name: "수요예배", day: "수요일", time: "저녁 7:30", place: "본당", photo: "pray" },
  { name: "샘터모임", day: "교구별", time: "교구별", place: "교구별로 정한 날짜와 시간", photo: "living" },
];

export const deptServices: { name: string; time: string; photo: PhotoName }[] = [
  { name: "유치부", time: "주일 오전 11:00", photo: "kidbible" },
  { name: "초등부", time: "주일 오전 11:00", photo: "offering" },
  { name: "청소년부", time: "주일 오전 11:00", photo: "readers" },
];

export const faq: { q: string; a: string }[] = [
  {
    q: "예배는 언제, 어디서 드리나요?",
    a: "주일 1부 오전 11시, 2부 오후 2시 30분, 수요예배 저녁 7시 30분에 본당(서울 중구 다산로32 남산타운 제2상가 3층)에서 드립니다.",
  },
  {
    q: "처음 방문해도 괜찮나요?",
    a: "언제든 환영합니다. 예배 10분 전에 오시면 안내 위원이 자리를 안내해 드립니다.",
  },
  {
    q: "온라인으로도 예배를 드릴 수 있나요?",
    a: "주일 설교 영상은 주내힘교회 유튜브 채널(@JunahimChurch)에서 보실 수 있습니다.",
  },
  {
    // 위쪽 "다음 세대 예배"(deptServices)의 시간을 그대로 옮겨 적은 항목입니다. 내용이 다르면 고쳐 주세요.
    q: "아이들과 함께 가도 되나요?",
    a: "네, 함께 오세요. 유치부·초등부·청소년부 예배가 주일 오전 11시에 부서별 장소에서 드려집니다.",
  },
];
