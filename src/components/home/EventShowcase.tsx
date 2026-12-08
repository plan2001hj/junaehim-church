"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { catLabel, eventHref, events, stories, storyHref, type ChurchEvent } from "@/data/stories";
import { Mk, MoreLink } from "@/components/common/Heading";
import { Photo } from "@/components/common/Photo";

/* ---------------------------------------------------------------------
   메인 · 교회 행사 — 스타일: src/styles/components/event.css 의 "메인 교회 행사 (ev3)"
   밝은 바탕에 상자 없이 넓게 펼친 구성입니다.
   - 위 : 가장 가까운 다가오는 행사 한 건 — 왼쪽 큰 사진, 오른쪽 날짜 · 제목 · 시간/장소/신청
          (날짜가 모두 지났으면 가장 최근 행사를 보여 줍니다)
   - 아래 : 교회소식 · 교육·특강 영상 · 자료실 세 칸 게시판 — 칸마다 최근 글 4건과 "더 보기"
   - 행사 내용은 src/data/stories.ts 의 events 에서 고칩니다.
   --------------------------------------------------------------------- */

/** 아래 게시판 한 칸에 보여 줄 글 수 */
const NEWS_COUNT = 4;

/** 아래 게시판의 칸 — 분류(src/data/stories.ts 의 category) · 작은 선 그림 */
const BOARDS: { cat: string; icon: React.ReactNode }[] = [
  {
    cat: "교회소식",
    icon: (
      <>
        <path d="M4 10v4h3l7 4V6l-7 4H4z" />
        <path d="M17.5 9.500a4 4 0 0 1 0 5" />
      </>
    ),
  },
  {
    cat: "교육 및 특강 영상",
    icon: (
      <>
        <rect x="3" y="5.500" width="18" height="13" rx="2.500" />
        <path d="M10.5 9.500v5l4.500-2.500z" />
      </>
    ),
  },
  {
    cat: "서식 및 자료",
    icon: (
      <>
        <path d="M7 3.500h7l4 4V20a.5.5 0 0 1-.5.500h-10A.5.5 0 0 1 7 20z" />
        <path d="M14 3.500v4h4M10 12.500h5M10 16h5" />
      </>
    ),
  },
];

const WEEKDAYS = ["주일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

/** 오늘부터 행사일까지 남은 날 수 (지났으면 음수) */
const daysLeft = (date: string, today: string) => Math.round((Date.parse(date) - Date.parse(today)) / 864e5);
const ddayText = (n: number) => (n < 0 ? "지난 행사" : n === 0 ? "D-DAY" : `D-${n}`);

export default function EventShowcase() {
  // 남은 날짜는 보는 사람의 오늘 날짜로 계산해야 해서, 화면이 뜬 뒤에 채웁니다.
  const [today, setToday] = useState("");
  useEffect(() => {
    const d = new Date();
    setToday(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  }, []);

  if (!events.length) return null;

  const sorted = events.slice().sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = today ? sorted.filter((e) => e.date >= today) : sorted;
  const main: ChurchEvent = upcoming[0] ?? sorted[sorted.length - 1];
  // 날짜: "12.24" + 요일 + 연도
  const dt = new Date(main.date + "T00:00:00Z");
  const date = { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), w: WEEKDAYS[dt.getUTCDay()] };
  const left = today ? daysLeft(main.date, today) : null;

  return (
    <section className="paper events2 ev3">
      <div className="wrap">
        <div className="e2head rv">
          <span className="kicker">Events</span>
          <h2>
            <Mk>
              교회 <em>행사</em>
            </Mk>
          </h2>
          <MoreLink href="/story/">전체 보기</MoreLink>
        </div>

        {/* 대표 행사 */}
        <Link className="ev3-feat rv" href={eventHref(main)}>
          <div className="ev3-ph">
            <Photo name={main.homePhoto ?? main.photo} />
          </div>
          <div className="ev3-txt">
            <div className="ev3-top">
              {left !== null && <span className={left < 0 ? "ev3-dday past" : "ev3-dday"}>{ddayText(left)}</span>}
              <span className="ev3-aud">{main.audience}</span>
              {main.sample && <em>예시</em>}
            </div>
            <div className="ev3-date">
              <b aria-label={`${date.m}월 ${date.d}일`}>
                {date.m}
                <i>.</i>
                {date.d}
              </b>
              <span>{date.w}</span>
              <small>{date.y}</small>
            </div>
            <h3>{main.title}</h3>
            <dl className="ev3-info">
              {(
                [
                  ["시간", main.time],
                  ["장소", main.place],
                  ["신청", main.signup],
                ] as const
              ).map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <span className="ev3-go">
              자세히 보기 <i>→</i>
            </span>
          </div>
        </Link>

        {/* 소식 게시판 — 분류별 최근 글 */}
        <div className="ev3-boards">
          {BOARDS.map((bd, i) => {
            const list = stories.filter((x) => x.category === bd.cat);
            return (
              <div className="ev3-board rv" style={{ "--d": `${i * 0.08}s` } as CSSProperties} key={bd.cat}>
                <div className="ev3-bhead">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {bd.icon}
                  </svg>
                  <h3>{catLabel(bd.cat)}</h3>
                  <em>{list.length}</em>
                  <Link href={`/story/?cat=${encodeURIComponent(bd.cat)}`}>
                    더 보기 <i aria-hidden="true">→</i>
                  </Link>
                </div>
                <ul>
                  {list.slice(0, NEWS_COUNT).map((st, n) => (
                    <li key={st.id}>
                      <Link href={storyHref(st)}>
                        <b>{st.title}</b>
                        {n === 0 && <span className="ev3-new">NEW</span>}
                        <time>{st.date.replace("-", ".")}</time>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
