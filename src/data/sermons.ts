/* =====================================================================
   주일 설교 · 설교 시리즈
   - realSermons : 실제 등록된 설교 (새 설교는 맨 위에 추가)
   - 그 아래 "예시 아카이브"는 목록·페이지 구조 확인용 자동 생성 데이터입니다.
     실제 데이터를 넣을 때 sampleSermons() 부분을 지우면 됩니다.
   ===================================================================== */
import type { PhotoName } from "./photos";
import { contact } from "./site";

export type Sermon = {
  id: string;
  date: string;
  title: string;
  series: string | null;
  category: string;
  scripture: string | null;
  preacher: string | null;
  youtubeId: string | null;
  book?: string;
  tags: string[];
};

type RawSermon = Omit<Sermon, "id" | "tags" | "youtubeId" | "category" | "preacher"> & {
  youtubeId?: string;
  sample?: boolean;
};

const realSermons: RawSermon[] = [
  { date: "2026-10-25", title: "마지막 때 이렇게 기도하라", series: null, scripture: "누가복음 18:1-8", youtubeId: "Ensg4tUQ6z4" },
  { date: "2026-10-18", title: "먼저 그의 나라와 그의 의를 구하라!", series: null, scripture: null },
  { date: "2026-10-11", title: "마지막 때 이렇게 준비하라", series: null, scripture: null },
  { date: "2026-10-04", title: "나의 아이덴티티!", series: null, scripture: null },
  { date: "2026-09-27", title: "사랑의 이유", series: null, scripture: null },
  { date: "2026-09-20", title: "에필로그 3 – 나의 왕, 나의 하나님", series: "에필로그", scripture: null },
  { date: "2026-09-13", title: "에필로그 2 – 세상에서 분별하며 승리하라", series: "에필로그", scripture: null },
  { date: "2026-09-06", title: "에필로그 1 – 응답하라 예배자여", series: "에필로그", scripture: null },
  { date: "2026-08-30", title: "이렇게 하라 3 – 하나님을 아는 자들의 삶", series: "이렇게 하라", scripture: null },
  { date: "2026-08-23", title: "이렇게 하라 2 – 행동이 삶을 결정한다", series: "이렇게 하라", scripture: null },
  { date: "2026-08-16", title: "이렇게 하라 1 – 이 땅을 사는 자의 마음", series: "이렇게 하라", scripture: null },
  { date: "2026-08-09", title: "목숨처럼 지켜야 할 것", series: null, scripture: null },
  { date: "2026-08-02", title: "절기 – 하나님의 시간표", series: null, scripture: null },
];

/* ---- 예시 아카이브: 100편+ 구조 확인용 (실데이터 이관 시 삭제) ---- */
function sampleSermons(): RawSermon[] {
  const T = ["말씀 앞에 서는 사람", "광야에서 부르는 노래", "다시 일어서는 믿음", "하나님의 때를 기다리며", "작은 순종의 힘", "은혜 위에 은혜러라", "주님이 일하시는 방식", "두려움을 넘어서", "감사로 여는 하루", "함께 지어져 가는 교회", "보이지 않는 것을 바라보라", "끝까지 사랑하신 주님", "기도의 자리로", "말씀이 육신이 되어", "새 노래로 찬양하라", "소망의 닻", "부르심에 합당하게", "빛의 자녀답게", "십자가의 길", "복음에 빚진 자", "포도나무와 가지", "잃은 양을 찾으시는 주님", "믿음의 경주", "성령을 따라 행하라", "평안을 너희에게", "생명의 떡", "주의 집에 거하는 기쁨", "씨 뿌리는 비유", "하나님 나라의 비밀", "다음 세대를 위한 약속"];
  const blocks: [string, string, number][] = [
    ["2025-03-02", "사사기", 8],
    ["2025-09-07", "산상수훈", 8],
    ["2024-03-03", "쉽게 배우는 레위기", 10],
    ["2024-10-06", "다시 보는 룻기", 4],
  ];
  const out: RawSermon[] = [];
  const day = 864e5;
  let i = 0;
  for (let t = Date.UTC(2026, 6, 26); t >= Date.UTC(2024, 0, 7); t -= 7 * day) {
    out.push({ date: new Date(t).toISOString().slice(0, 10), title: T[i % T.length], series: null, scripture: null, sample: true });
    i++;
  }
  // 시리즈 블록: 시작일부터 n주 (오래된→최신 순으로 회차)
  out.reverse();
  blocks.forEach(([start, title, n]) => {
    const at = out.findIndex((x) => x.date >= start);
    for (let j = 0; j < n && out[at + j]; j++) {
      const s = out[at + j];
      s.series = title;
      s.title = `${title} ${j + 1} – ${T[(at + j) % T.length]}`;
    }
  });
  out.reverse();
  return out;
}

/* ---- 설교 시리즈 ---- */
export type Series = {
  id: string;
  title: string;
  /** 표지에 들어가는 영문 제목 */
  en: string;
  /** 성경 권 (전체 설교의 "성경" 필터에 사용) */
  book?: string;
  /** 표지 형태: photo = 사진 / illus = 질감 일러스트 / line = 선 일러스트 */
  coverStyle: "photo" | "illus" | "line";
  photo?: PhotoName;
  art?: string;
  description: string | null;
};

export const seriesList: Series[] = [
  { id: "epilogue", book: "레위기", coverStyle: "photo", photo: "stained", en: "EPILOGUE", title: "에필로그", description: null },
  { id: "do-this", coverStyle: "line", art: "hands", en: "DO THIS", title: "이렇게 하라", description: null },
  { id: "leviticus", book: "레위기", coverStyle: "illus", art: "tent", en: "LEVITICUS", title: "쉽게 배우는 레위기", description: null },
  { id: "jesus-story", coverStyle: "photo", photo: "hands", en: "THE STORY OF JESUS", title: "예수이야기", description: null },
  { id: "sermon-mount", book: "마태복음", coverStyle: "illus", art: "mountains", en: "SERMON ON THE MOUNT", title: "산상수훈", description: null },
  { id: "judges", book: "사사기", coverStyle: "line", art: "lamp", en: "JUDGES", title: "사사기", description: null },
  { id: "ruth", book: "룻기", coverStyle: "illus", art: "wheat", en: "RUTH", title: "다시 보는 룻기", description: null },
];

/* ---- 성경 권 ---- */
export const BOOKS_OLD = "창세기 출애굽기 레위기 민수기 신명기 여호수아 사사기 룻기 사무엘상 사무엘하 열왕기상 열왕기하 역대상 역대하 에스라 느헤미야 에스더 욥기 시편 잠언 전도서 아가 이사야 예레미야 예레미야애가 에스겔 다니엘 호세아 요엘 아모스 오바댜 요나 미가 나훔 하박국 스바냐 학개 스가랴 말라기".split(" ");
export const BOOKS_NEW = "마태복음 마가복음 누가복음 요한복음 사도행전 로마서 고린도전서 고린도후서 갈라디아서 에베소서 빌립보서 골로새서 데살로니가전서 데살로니가후서 디모데전서 디모데후서 디도서 빌레몬서 히브리서 야고보서 베드로전서 베드로후서 요한일서 요한이서 요한삼서 유다서 요한계시록".split(" ");
const BOOKS_BY_LENGTH = [...BOOKS_OLD, ...BOOKS_NEW].sort((a, c) => c.length - a.length);

/** 설교 주제 태그 */
export const SERMON_TAGS = ["예배", "기도", "믿음", "사랑", "소망", "순종", "가정", "다음세대", "교회", "절기"];

/* ---- 최종 설교 목록 (최신순) ---- */
export const sermons: Sermon[] = (() => {
  const SAMPLE_BOOKS = ["창세기", "시편", "이사야", "마태복음", "요한복음", "사도행전", "로마서", "에베소서", "빌립보서", "히브리서", "누가복음", "출애굽기"];
  const KEYWORDS: Record<string, string[]> = { 예배: ["예배", "찬양"], 기도: ["기도"], 믿음: ["믿음", "신뢰", "아이덴티티"], 사랑: ["사랑", "은혜"], 소망: ["소망", "꿈", "때"], 순종: ["순종", "이렇게 하라", "따르"], 가정: ["가정", "부모"], 다음세대: ["세대", "청년", "아이"], 교회: ["교회", "공동체", "함께"], 절기: ["절기", "추수", "성탄", "부활", "감사"] };

  return [...realSermons, ...sampleSermons()].map((s, i) => {
    // 예시 데이터에만 성경 권 자동 부여
    const book = s.sample && !s.series && !s.scripture ? SAMPLE_BOOKS[(i * 5) % SAMPLE_BOOKS.length] : undefined;
    // 주제 태그: 제목 키워드로 자동 부여 (최대 2개)
    const t: string[] = [];
    Object.entries(KEYWORDS).forEach(([k, ws]) => { if (ws.some((w) => s.title.includes(w))) t.push(k); });
    if (!t.length) t.push(SERMON_TAGS[(i * 7 + 3) % 9]);
    if (t.length < 2 && i % 3 === 0) t.push(SERMON_TAGS[(i * 5 + 1) % 9] === t[0] ? SERMON_TAGS[(i + 2) % 9] : SERMON_TAGS[(i * 5 + 1) % 9]);
    return {
      id: "s" + s.date.replaceAll("-", ""),
      date: s.date,
      title: s.title,
      series: s.series,
      category: "주일설교",
      scripture: s.scripture,
      preacher: null,
      youtubeId: s.youtubeId ?? null,
      book,
      tags: t.slice(0, 2),
    };
  });
})();

/* ---- 도우미 ---- */
export const fmtDate = (d: string) => d.replaceAll("-", ".");

export const findSermon = (id: string) => sermons.find((s) => s.id === id) ?? null;
export const findSeries = (id: string) => seriesList.find((s) => s.id === id) ?? null;
export const seriesOf = (s: Sermon | null) => (s && s.series ? seriesList.find((x) => x.title === s.series) ?? null : null);
export const seriesMessages = (se: Series) => sermons.filter((x) => x.series === se.title);
export const seriesPeriod = (list: Sermon[]) =>
  list.length ? `${fmtDate(list[list.length - 1].date)} – ${fmtDate(list[0].date)} · ${list.length}개의 설교` : "등록된 설교 없음";

export const bookOf = (s: Sermon): string | null => {
  if (s.book) return s.book;
  if (s.scripture) {
    const b = BOOKS_BY_LENGTH.find((x) => s.scripture!.startsWith(x));
    if (b) return b;
  }
  return seriesOf(s)?.book ?? null;
};

/** "2026.10.25 · 누가복음 18:1-8 · 주일설교" 형태의 한 줄 정보 */
export const sermonMeta = (s: Sermon) =>
  [fmtDate(s.date), s.preacher, s.scripture, s.series ? s.series + " 시리즈" : s.category].filter(Boolean).join(" · ");

/** 설교 썸네일 사진 — 등록 순서대로 돌아가며 사용
 *  설교자가 설교하는 사진만 넣습니다. (예배당 풍경 · 성경 · 기도 사진은 넣지 않음) */
const THUMBS: PhotoName[] = ["sth_knk02", "sth_knk", "sth_3", "join_sermon", "sth_new1", "sth_new2", "sth_new2b2"];
export const sermonPhoto = (s: Sermon): PhotoName => THUMBS[Math.max(0, sermons.indexOf(s)) % THUMBS.length];

export const youtubeWatchUrl = (s: Sermon) => (s.youtubeId ? `https://www.youtube.com/watch?v=${s.youtubeId}` : contact.youtube);

/** 주일 설교 페이지 맨 위 배경 영상 (유튜브 구간 반복) */
export const heroVideo = { id: "Ensg4tUQ6z4", start: 60, end: 90 };
