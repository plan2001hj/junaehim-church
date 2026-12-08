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

const BOOK = (
  <>
    <path d="M12 7c-2-1.5-5-2-8-1.500v12c3-.500 6 0 8 1.500c2-1.5 5-2 8-1.500v-12c-3-.500-6 0-8 1.500z" />
    <path d="M12 7v12" />
  </>
);

const ICONS: Record<string, ReactNode> = {
  // 에필로그 — 펼친 책
  epilogue: BOOK,
  // 이렇게 하라 — 방향을 가리키는 나침반
  "do-this": (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.5 14.500l1.5-4 4-1.5-1.5 4z" />
    </>
  ),
  // 쉽게 배우는 레위기 — 성막(천막)
  leviticus: (
    <>
      <path d="M3 19.500h18" />
      <path d="M12 5.500L5 19.500M12 5.500l7 14" />
      <path d="M12 12l-2.5 7.500M12 12l2.5 7.5" />
      <path d="M12 5.500V3" />
    </>
  ),
  // 예수이야기 — 십자가
  "jesus-story": <path d="M12 3v18M7 8.500h10" />,
  // 산상수훈 — 산과 해
  "sermon-mount": (
    <>
      <path d="M2.5 19.500l6-10 4 6 3-4 6 8z" />
      <circle cx="17.5" cy="6" r="2" />
    </>
  ),
  // 사사기 — 등잔
  judges: (
    <>
      <path d="M4 14h13l3-3" />
      <path d="M4 14c0 3 3 5 6.5 5s6.5-2 6.5-5" />
      <path d="M10.5 4.500c1.600 2 1.600 3.800 0 5.500c-1.600-1.700-1.600-3.5 0-5.500z" />
    </>
  ),
  // 다시 보는 룻기 — 밀 이삭
  ruth: (
    <>
      <path d="M12 21V8" />
      <path d="M12 8c-2-1-2-3 0-5c2 2 2 4 0 5z" />
      <path d="M12 13c-3 0-4-2-4-4c3 0 4 2 4 4zM12 13c3 0 4-2 4-4c-3 0-4 2-4 4z" />
      <path d="M12 18c-3 0-4-2-4-4c3 0 4 2 4 4zM12 18c3 0 4-2 4-4c-3 0-4 2-4 4z" />
    </>
  ),
};

/** "2026-09-06" → "2026.09" */
const ym = (d: string) => d.slice(0, 7).replace("-", ".");

export default function SeriesShelf() {
  return (
    <div className="ss-grid">
      {seriesList.map((se, i) => {
        const list = seriesMessages(se); // 최신순
        const count = list.length;
        const first = count ? ym(list[count - 1].date) : "";
        const last = count ? ym(list[0].date) : "";
        const period = !count ? "설교 등록 예정" : first === last ? first : `${first} – ${last}`;
        return (
          <Link
            className={`ss-card c${(i % 7) + 1}${count ? "" : " soon"}${i === 0 ? " feat" : ""} rv`}
            style={{ "--d": `${(i % 4) * 0.06}s` } as CSSProperties}
            href={`/sermon/series/${se.id}/`}
            key={se.id}
          >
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
          </Link>
        );
      })}
    </div>
  );
}
