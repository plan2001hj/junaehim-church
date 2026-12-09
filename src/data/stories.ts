/* =====================================================================
   주내힘 이야기 — 행사 · 게시물
   ===================================================================== */
import type { PhotoName } from "./photos";

export type ChurchEvent = {
  title: string;
  date: string;
  time: string;
  place: string;
  audience: string;
  signup: string;
  photo: PhotoName;
  /** 메인 페이지 "교회 행사"에서만 다른 사진을 쓰고 싶을 때 (없으면 photo 를 씁니다) */
  homePhoto?: PhotoName;
  /** 예시로 넣어 둔 행사면 true — 실제 행사로 바꾸면 이 줄을 지우세요 */
  sample?: boolean;
};

/** 교회 행사 — 첫 번째가 메인·이야기 페이지의 대표 행사로 크게 표시됩니다 */
export const events: ChurchEvent[] = [
  // ※ 시간 · 장소 · 신청 내용은 실제처럼 채워 둔 임시 내용입니다. 확정되면 실제 내용으로 고쳐 주세요.
  //   (예시 표시를 다시 붙이려면 끝에 sample: true 를 넣으면 됩니다)
  { title: "크리스마스이브 행사", date: "2026-12-24", time: "저녁 7:30", place: "본당", audience: "전 교인 · 새가족 환영", signup: "신청 없이 참석", photo: "christmas" },
  { title: "청년부 겨울 수련회", date: "2026-12-26", time: "2박 3일 (12.26 – 12.28)", place: "경기 가평 수련원", audience: "청년 1·2부", signup: "12.13(주일)까지 사전 신청", photo: "mb3" },
];

export const storyCategories = ["교회소식", "행사", "교육 및 특강 영상", "서식 및 자료"];

/** 화면에 보이는 분류 이름 */
export const catLabel = (c: string) => (c === "서식 및 자료" ? "자료실" : c === "교육 및 특강 영상" ? "교육·특강 영상" : c);

/** 분류별 기본 썸네일 */
export const catPhoto: Record<string, PhotoName> = {
  교회소식: "welcome",
  행사: "family",
  "교육 및 특강 영상": "readers",
  "서식 및 자료": "notes",
};

export type Story = {
  /** 상세 페이지 주소에 쓰는 번호 ( /story/p3/ ) — 자동으로 붙습니다 */
  id: string;
  date: string;
  title: string;
  category: string;
  /** 예시로 넣어 둔 게시물이면 true */
  sample?: boolean;
};
type StoryInput = Omit<Story, "id">;

/* ---- 예시 게시물: 최근 소식처럼 보이도록 넣어 둔 것 (실제 글을 등록하면 지우세요) ---- */
const recentSamples: StoryInput[] = [
  { date: "2026-12", title: "2026 성탄 감사 예배 안내", category: "교회소식", sample: true },
  { date: "2026-12", title: "2026 성탄예배 순서지", category: "서식 및 자료", sample: true },
  { date: "2026-11", title: "청년부 겨울 수련회 참가 신청 안내", category: "교회소식", sample: true },
  { date: "2026-11", title: "추수감사주일 연합예배 안내", category: "교회소식", sample: true },
  { date: "2026-11", title: "부모 특강 · 자녀와 함께 드리는 예배", category: "교육 및 특강 영상", sample: true },
  { date: "2026-10", title: "새가족 환영회 안내", category: "교회소식", sample: true },
  { date: "2026-10", title: "교사 세미나 · 다음 세대를 세우는 교사", category: "교육 및 특강 영상", sample: true },
  { date: "2026-09", title: "청년 특강 · 일터에서의 신앙", category: "교육 및 특강 영상", sample: true },
  { date: "2026-08", title: "가정예배 가이드 영상", category: "교육 및 특강 영상", sample: true },
];

const realStories: StoryInput[] = [
  { date: "2026-09", title: "2026 추석 가정예배 순서지", category: "서식 및 자료" },
  { date: "2026-02", title: "2026년 추모예배 순서지", category: "서식 및 자료" },
  { date: "2026-02", title: "2026년 설날예배 순서지", category: "서식 및 자료" },
  { date: "2026-01", title: "2025년 주내힘교회 기부금 영수증 안내", category: "교회소식" },
  { date: "2026-01", title: "주내힘교회 2026 사역자 명단", category: "서식 및 자료" },
  { date: "2025-12", title: "2026 신년예배 순서지", category: "서식 및 자료" },
  { date: "2025-10", title: "2025 팀별 예산안 양식 및 사업계획서 양식", category: "서식 및 자료" },
  { date: "2025-09", title: "2025 추석 가정예배 순서지", category: "서식 및 자료" },
  { date: "2025-02", title: "2025 설날 가정예배 순서지", category: "서식 및 자료" },
  { date: "2025-02", title: "2024년 주내힘교회 기부금 영수증 안내", category: "교회소식" },
  { date: "2025-02", title: "2025표어 ‘그래도 예수, 그래서 함께’ 휴대폰 배경화면", category: "서식 및 자료" },
  { date: "2025-02", title: "주내힘교회 2025 사역자 명단", category: "서식 및 자료" },
];

/* ---- 예시 게시물: 게시판 페이지 번호 확인용 (실데이터 이관 시 삭제) ---- */
function sampleStories(): StoryInput[] {
  const T: Record<string, string[]> = {
    교회소식: ["새가족 환영회 안내", "성탄 감사 예배 안내", "교회 주차장 이용 안내", "여름 성경학교 등록 안내", "교구 샘터모임 개편 안내", "연말 감사헌금 안내"],
    "교육 및 특강 영상": ["교사 세미나 · 다음 세대를 세우는 교사", "부모 특강 · 자녀와 함께 드리는 예배", "청년 특강 · 일터에서의 신앙", "가정예배 가이드 영상"],
    "서식 및 자료": ["주일 예배 순서지", "샘터모임 나눔지", "부서 행사 신청서 양식", "가정예배 순서지", "교회 연간 일정표"],
  };
  const out: StoryInput[] = [];
  const cs = Object.keys(T);
  let y = 2024, m = 12, i = 0;
  while (out.length < 34) {
    const c = cs[i % cs.length];
    const t = T[c][Math.floor(i / cs.length) % T[c].length];
    out.push({ date: `${y}-${String(m).padStart(2, "0")}`, title: `${y} ${t}`, category: c, sample: true });
    i++;
    if (i % 2 === 0) { m--; if (m < 1) { m = 12; y--; } }
  }
  return out;
}

/** 전체 게시물 — 최신순. id 는 오래된 글부터 p1, p2 … (새 글을 넣어도 예전 글의 주소가 바뀌지 않습니다) */
export const stories: Story[] = (() => {
  const all = [...recentSamples, ...realStories, ...sampleStories()];
  const oldestFirst = all.slice().reverse();
  return all
    .map((x) => ({ ...x, id: `p${oldestFirst.indexOf(x) + 1}` }))
    .sort((a, b) => b.date.localeCompare(a.date));
})();

/* ---- 상세 페이지 주소 ---- */
export const storyHref = (st: Story) => `/story/${st.id}/`;
export const eventId = (e: ChurchEvent) => `e${events.indexOf(e) + 1}`;
export const eventHref = (e: ChurchEvent) => `/story/${eventId(e)}/`;
export const findStory = (id: string) => stories.find((x) => x.id === id) ?? null;
export const findEvent = (id: string) => events.find((e) => eventId(e) === id) ?? null;
