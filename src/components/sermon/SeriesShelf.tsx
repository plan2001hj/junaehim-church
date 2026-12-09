import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { seriesList, seriesMessages } from "@/data/sermons";

/* ---------------------------------------------------------------------
   주일 설교 · 설교 시리즈 (이미지 없이 색 카드 + 흰 선 그림 + 숫자)
   - 카드 한 장 = 시리즈 하나. 편수를 크게 보여 주고, 기간과 성경 권을 아래에 적습니다.
   - 첫 번째(가장 최근) 시리즈는 두 칸 너비의 넓은 카드로, "최근 시리즈" 이름표와 최근 설교 제목이 붙습니다.
   - 색은 순서대로 돌아가며 입혀집니다 (스타일: src/styles/pages/sermon.css 의 "설교 시리즈 카드").
   - 그림은 시리즈 id 로 고릅니다. 새 시리즈를 추가하면 아래 ICONS 에 같은 id 로 그림을 넣으세요.
     (없으면 책 그림이 나옵니다)
   --------------------------------------------------------------------- */

/* 그림 규칙: 24칸 격자 · 선 굵기는 CSS(.ss-ico svg 의 stroke-width) · 모든 그림을 비슷한 크기로 */
const BOOK = (
  <>
    <path d="M12 6.8C9.6 5.3 6.4 5 3.5 5.8v12.4c2.9-.8 6.1-.5 8.5 1 2.4-1.5 5.6-1.8 8.5-1V5.8c-2.9-.8-6.1-.5-8.5 1z" />
    <path d="M12 6.8v12.4" />
    <path d="M6 9.2c1.3-.2 2.7 0 3.8.5M6 12.2c1.3-.2 2.7 0 3.8.5M14.2 9.7c1.1-.5 2.5-.7 3.8-.5M14.2 12.7c1.1-.5 2.5-.7 3.8-.5" />
  </>
);

const ICONS: Record<string, ReactNode> = {
  // 에필로그 — 펼친 책
  epilogue: BOOK,
  // 이렇게 하라 — 방향을 가리키는 나침반
  "do-this": (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15.6 8.4l-2.2 5-5 2.2 2.2-5z" />
      <path d="M12 3.5v1.6M12 18.9v1.6M3.5 12h1.6M18.9 12h1.6" />
    </>
  ),
  // 쉽게 배우는 레위기 — 성막(천막)
  leviticus: (
    <>
      <path d="M3 19.5h18" />
      <path d="M12 5.5L4.6 19.5M12 5.5l7.4 14" />
      <path d="M9.6 19.5L12 13.6l2.4 5.9" />
      <path d="M12 5.5V3.2l2.6 1-2.6 1" />
    </>
  ),
  // 예수이야기 — 십자가와 빛
  "jesus-story": (
    <>
      <path d="M12 4v16M7.5 9h9" />
      <path d="M5 4.5l1.2 1.2M19 4.5l-1.2 1.2M3.8 10h1.4M18.8 10h1.4" />
    </>
  ),
  // 산상수훈 — 산과 해
  "sermon-mount": (
    <>
      <path d="M2.8 19.5l6.2-9.5 3.6 5.2 2.6-3.4 6 7.7z" />
      <circle cx="17" cy="6.2" r="2.2" />
      <path d="M2.8 19.5h18.4" />
    </>
  ),
  // 사사기 — 등잔
  judges: (
    <>
      <path d="M4.5 13.5h12.5l2.5-2" />
      <path d="M4.5 13.5c0 3 3.3 5 7 5s6.8-2 6.8-5" />
      <path d="M8.5 20.5h6.4" />
      <path d="M11.5 3.8c1.8 2 1.8 4 0 5.8-1.8-1.8-1.8-3.8 0-5.8z" />
    </>
  ),
  // 다시 보는 룻기 — 밀 이삭
  ruth: (
    <>
      <path d="M12 21V7.5" />
      <path d="M12 7.5c-1.9-1.1-1.9-3.1 0-4.8 1.9 1.7 1.9 3.7 0 4.8z" />
      <path d="M12 12.6c-2.6 0-3.9-1.6-3.9-3.7 2.6 0 3.9 1.6 3.9 3.7zM12 12.6c2.6 0 3.9-1.6 3.9-3.7-2.6 0-3.9 1.6-3.9 3.7z" />
      <path d="M12 17.4c-2.6 0-3.9-1.6-3.9-3.7 2.6 0 3.9 1.6 3.9 3.7zM12 17.4c2.6 0 3.9-1.6 3.9-3.7-2.6 0-3.9 1.6-3.9 3.7z" />
    </>
  ),
};

/** "2026-09-06" → "2026.09" */
const ym = (d: string) => d.slice(0, 7).replace("-", ".");

/** 카드 바탕색 (sermon.css 의 .ss-card.c1 ~ c7 과 같은 색) — 시리즈 상세 첫 화면의 배경빛에 씁니다 */
export const SERIES_COLORS = [
  ["#80592a", "#4f3516"],
  ["#3f6f34", "#27471f"],
  ["#1c6170", "#113d48"],
  ["#29407e", "#19274f"],
  ["#4a2c7a", "#2c1a4c"],
  ["#6a2262", "#3c123b"],
  ["#7a2740", "#481524"],
];

/** 카드 겉모양 class — 목록과 시리즈 상세 첫 화면이 같은 모양을 쓰도록 */
export const seriesCardClass = (i: number, count: number) => `ss-card c${(i % 7) + 1}${count ? "" : " soon"}${i === 0 ? " feat" : ""}`;

/** 카드 안쪽 내용 (번호 · 그림 · 영문 · 제목 · 편수 · 기간) */
export function SeriesCardBody({ se, i }: { se: (typeof seriesList)[number]; i: number }) {
  const list = seriesMessages(se); // 최신순
  const count = list.length;
  const first = count ? ym(list[count - 1].date) : "";
  const last = count ? ym(list[0].date) : "";
  // 같은 해면 뒤쪽은 달만: 2024.03 – 05
  const period = !count ? "설교 등록 예정" : first === last ? first : first.slice(0, 4) === last.slice(0, 4) ? `${first} – ${last.slice(5)}` : `${first} – ${last}`;
  return (
    <>
            <span className="ss-top">
              <span className="ss-no">
                SERIES {String(i + 1).padStart(2, "0")}
                {/* 첫 번째(가장 최근) 시리즈에만 붙는 이름표 */}
                {i === 0 && <em>최근 시리즈</em>}
              </span>
              <span className="ss-ico">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS[se.id] ?? BOOK}
                </svg>
              </span>
            </span>
            <span className="ss-en">{se.en}</span>
            <b className="ss-title">{se.title}</b>
            {/* 넓은 첫 카드에만 — 그 시리즈의 가장 최근 설교 제목 */}
            {i === 0 && count > 0 && (
              <span className="ss-latest">
                <small>최근 설교</small>
                {list[0].title}
              </span>
            )}
            <span className="ss-foot">
              <span className="ss-count">
                {count ? (
                  <>
                    <b>{count}</b>편
                  </>
                ) : (
                  <em>곧 시작</em>
                )}
              </span>
              <span className="ss-meta">
                {se.book && <span>{se.book}</span>}
                <span>{period}</span>
              </span>
              <i aria-hidden="true">→</i>
            </span>
    </>
  );
}

/** current : 시리즈 상세 하단에서 쓸 때 지금 보고 있는 시리즈 id ("지금 보는 시리즈" 표시) */
export default function SeriesShelf({ current }: { current?: string }) {
  return (
    <div className="ss-grid">
      {seriesList.map((se, i) => {
        const count = seriesMessages(se).length;
        return (
          <Link
            className={`${seriesCardClass(i, count)}${se.id === current ? " cur" : ""} rv`}
            aria-current={se.id === current ? "page" : undefined}
            style={{ "--d": `${(i % 4) * 0.06}s` } as CSSProperties}
            href={`/sermon/series/${se.id}/`}
            key={se.id}
          >
            <SeriesCardBody se={se} i={i} />
          </Link>
        );
      })}
    </div>
  );
}
