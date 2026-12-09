"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { catLabel, catPhoto, eventHref, events, stories, storyCategories, storyHref, type ChurchEvent } from "@/data/stories";
import { Photo } from "@/components/common/Photo";
import Pager from "@/components/common/Pager";
import { refreshEffects } from "@/components/layout/ScrollEffects";

/* 주내힘 이야기 · 분류 탭 + 다가오는 행사 카드 + 게시판(목록형/카드형 · 검색 · 12개씩) — 스타일: src/styles/pages/story.css
   분류는 주소로 구분됩니다: /story/?cat=행사 */

const PER_PAGE = 12;
/** "전체" 탭에서 분류 칸마다 보여 줄 최근 글 수 (휴대폰은 4건 — story.css 맨 아래) */
const BOARD_COUNT = 6;
/** "전체" 탭에 놓는 분류 칸 (행사는 위쪽 행사 카드로 따로 보여 줍니다) */
const BOARD_CATS = ["교회소식", "교육 및 특강 영상", "서식 및 자료"];

/* 분류별 카드 모양: 색 이름(kind) · 아래쪽 안내 글 · 작은 선 그림 */
const KINDS: Record<string, { kind: string; action: string; icon: React.ReactNode }> = {
  교회소식: {
    kind: "news",
    action: "소식 읽기",
    icon: (
      <>
        <path d="M4 10v4h3l7 4V6l-7 4H4z" />
        <path d="M17.5 9.5a4 4 0 0 1 0 5" />
      </>
    ),
  },
  "교육 및 특강 영상": {
    kind: "video",
    action: "영상 보기",
    icon: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
        <path d="M10.5 9.5v5l4.5-2.5z" />
      </>
    ),
  },
  "서식 및 자료": {
    kind: "file",
    action: "자료 받기",
    icon: (
      <>
        <path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20z" />
        <path d="M14 3.5v4h4M10 12.5h5M10 16h5" />
      </>
    ),
  },
};
const kindOf = (c: string) => KINDS[c] ?? KINDS["교회소식"];

/** 게시물을 연도별로 묶기 (순서 유지) */
function byYear<T extends { date: string }>(items: T[]) {
  const out: [string, T[]][] = [];
  for (const x of items) {
    const y = x.date.slice(0, 4);
    if (out.length && out[out.length - 1][0] === y) out[out.length - 1][1].push(x);
    else out.push([y, [x]]);
  }
  return out;
}
const ALL = "전체";
const WEEK = ["주일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

/* 작은 선 그림 (행사 카드의 시간 · 장소 · 신청, 보기 전환 버튼) */
const Ico = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

/** 행사 카드 한 장 — 날짜 · 남은 날(D-day) · 대상 · 제목 · 시간/장소/신청 */
function EventCard({ e, today, href }: { e: ChurchEvent; today: number | null; href: string }) {
  const d = new Date(e.date + "T00:00:00Z");
  // 남은 날 수: 화면이 뜬 뒤(오늘 날짜를 안 뒤)에만 표시
  const left = today === null ? null : Math.round((d.getTime() - today) / 86400000);
  const dday = left === null ? "" : left > 0 ? `D-${left}` : left === 0 ? "오늘" : "지난 행사";
  return (
    <Link className={left !== null && left < 0 ? "evcard past" : "evcard"} href={href}>
      <span className="evph">
        <Photo name={e.photo} />
        <span className="evdate">
          <small>{d.getUTCMonth() + 1}월</small>
          <b>{d.getUTCDate()}</b>
          <small>{WEEK[d.getUTCDay()]}</small>
        </span>
        {dday && <span className="evdd">{dday}</span>}
      </span>
      <span className="evbody">
        <span className="evaud">
          {e.audience}
          {e.sample && <em>예시</em>}
        </span>
        <b className="evtitle">{e.title}</b>
        <span className="evmeta">
          <span>
            <Ico>
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" />
            </Ico>
            <small>시간</small>
            {e.time}
          </span>
          <span>
            <Ico>
              <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />
              <circle cx="12" cy="10.5" r="2.3" />
            </Ico>
            <small>장소</small>
            {e.place}
          </span>
          <span>
            <Ico>
              <rect x="5" y="4.5" width="14" height="16" rx="2" />
              <path d="M9 10l2 2 4-4M9 16h6" />
            </Ico>
            <small>신청</small>
            {e.signup}
          </span>
        </span>
      </span>
    </Link>
  );
}

/** 분류별 한 줄 소개 — 최신 게시물 카드 아래 설명에 씁니다 */
const CAT_DESC: Record<string, string> = {
  교회소식: "교회의 새 소식과 안내를 가장 먼저 전해 드립니다.",
  "교육 및 특강 영상": "말씀과 삶을 함께 배우는 교육·특강 영상입니다.",
  "서식 및 자료": "예배 순서지와 교회 서식을 내려받을 수 있습니다.",
};

/** 교회소식 · 교육·특강 영상 · 자료실 탭 맨 위의 "최신 게시물" 카드
 *  PC : 왼쪽 사진 + 오른쪽 글 / 휴대폰 : 사진 위 · 글 아래 — 스타일: story.css 의 .sfeat */
function PostFeature({ post }: { post: (typeof stories)[number] }) {
  const label = catLabel(post.category);
  return (
    <Link className="sfeat rv" href={storyHref(post)}>
      <div className="sfeat-ph">
        <Photo name={catPhoto[post.category] ?? "notes"} />
        <span className="sfeat-badge">{label}</span>
      </div>
      <div className="sfeat-body">
        <small className="sfeat-k">
          <i aria-hidden="true" />
          최신 {label}
          <em>NEW</em>
        </small>
        <h3>{post.title}</h3>
        {CAT_DESC[post.category] && <p>{CAT_DESC[post.category]}</p>}
        <ul className="sfeat-meta">
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
              <path d="M3.5 10h17M8 3v4M16 3v4" />
            </svg>
            {post.date.replace("-", ".")} 등록
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
            </svg>
            {label}
          </li>
        </ul>
        <span className="sfeat-go">
          자세히 보기 <i aria-hidden="true">→</i>
        </span>
      </div>
    </Link>
  );
}

export default function StoryBoard() {
  const router = useRouter();
  const param = useSearchParams().get("cat");
  const cat = param && storyCategories.includes(param) ? param : ALL;
  const [q, setQ] = useState("");
  const [pageNo, setPageNo] = useState(1);
  const [view, setView] = useState<"list" | "card">("list"); // 게시물 보기 방식: 목록형 / 카드형
  const [today, setToday] = useState<number | null>(null);

  // 오늘 날짜(자정 기준) — 행사까지 남은 날 계산용
  useEffect(() => {
    const n = new Date();
    setToday(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
  }, []);

  // 분류가 바뀌면 1쪽으로, 스크롤 효과 다시 연결
  useEffect(() => {
    setPageNo(1);
    refreshEffects();
  }, [cat]);

  const tabs = [ALL, ...storyCategories];
  const countOf = (c: string) => (c === ALL ? stories.length + events.length : c === "행사" ? events.length : stories.filter((x) => x.category === c).length);
  const selectTab = (c: string) => router.replace(c === ALL ? "/story/" : `/story/?cat=${encodeURIComponent(c)}`, { scroll: false });

  const eventMode = cat === ALL || cat === "행사";
  const nextEvent = events[0];
  const pool = cat === ALL ? stories : stories.filter((x) => x.category === cat);
  const firstPost = !eventMode ? pool[0] : null;

  // 게시판
  const query = q.trim();
  const list = pool.filter((x) => !query || x.title.includes(query));
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const page = Math.min(pageNo, pages);
  // "전체" 탭은 검색하지 않는 동안 분류별 칸으로 나눠 보여 줍니다 (검색하면 한 목록으로 합쳐서 결과 표시)
  const boardMode = cat === ALL && !query;
  const goPage = (n: number) => {
    setPageNo(n);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("sboard")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <section className="paper storyx">
      <div className="wrap">
        {/* 분류 탭 */}
        <nav className="stabs" role="tablist" aria-label="분류">
          {tabs.map((c) => (
            <button role="tab" aria-selected={c === cat} className={c === cat ? "on" : ""} onClick={() => selectTab(c)} key={c}>
              {/* 핸드폰에서는 짧은 이름(.st-s)으로 한 줄에 다 들어가게 — story.css 의 '분류 탭 · 핸드폰' */}
              <span className="st-f">{catLabel(c)}</span>
              <span className="st-s" aria-hidden="true">{catLabel(c).replace(/ 영상$/, "")}</span>
              <em>{countOf(c)}</em>
            </button>
          ))}
        </nav>

        {/* 다가오는 행사 (전체 · 행사 탭) / 그 밖의 탭은 최신 게시물 한 건 */}
        {eventMode && events.length ? (
          <div className="sevsec rv" key={cat}>
            <div className="shead">
              <h4>
                다가오는 행사 <em>{events.length}</em>
              </h4>
              <p>날짜와 남은 날을 먼저 확인하세요.</p>
            </div>
            <div className={events.length === 1 ? "evgrid one" : "evgrid"}>
              {events.map((e) => (
                <EventCard e={e} today={today} href={eventHref(e)} key={e.title} />
              ))}
            </div>
          </div>
        ) : firstPost ? (
          <PostFeature post={firstPost} key={cat} />
        ) : (
          <div className="empty">‘{catLabel(cat)}’ 게시물은 관리자에서 등록하면 이곳에 표시됩니다.</div>
        )}

        {/* 게시판 */}
        {cat !== "행사" && (
          <div className="sboard" id="sboard">
            <div className="sbar">
              <h4>
                {cat === ALL ? "전체 게시물" : catLabel(cat)} <em id="sbCount">{list.length}</em>
              </h4>
              <div className="sview" role="group" aria-label="보기 방식" hidden={boardMode}>
                <button className={view === "list" ? "on" : ""} aria-pressed={view === "list"} onClick={() => setView("list")}>
                  <Ico>
                    <path d="M4 6.500h16M4 12h16M4 17.500h16" />
                  </Ico>
                  목록
                </button>
                <button className={view === "card" ? "on" : ""} aria-pressed={view === "card"} onClick={() => setView("card")}>
                  <Ico>
                    <rect x="4" y="4" width="7" height="7" rx="1.5" />
                    <rect x="13" y="4" width="7" height="7" rx="1.5" />
                    <rect x="4" y="13" width="7" height="7" rx="1.5" />
                    <rect x="13" y="13" width="7" height="7" rx="1.5" />
                  </Ico>
                  카드
                </button>
              </div>
              <label className="search">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
                <input
                  id="sbQ"
                  type="search"
                  placeholder="게시물 제목 검색"
                  autoComplete="off"
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setPageNo(1);
                  }}
                />
              </label>
            </div>
            {/* 전체 탭: 분류별 칸 — 칸마다 최근 글과 "전체 보기"(해당 분류 탭으로 이동). 모양은 메인 하단 게시판과 같습니다 (event.css 의 .ev3-board) */}
            {boardMode && (
              <div className="ev3-boards sboards">
                {BOARD_CATS.map((c) => {
                  const items = stories.filter((x) => x.category === c);
                  const k = kindOf(c);
                  return (
                    <div className="ev3-board" key={c}>
                      <div className="ev3-bhead">
                        <Ico>{k.icon}</Ico>
                        <h3>{catLabel(c)}</h3>
                        <em>{items.length}</em>
                        <Link href={`/story/?cat=${encodeURIComponent(c)}`} scroll={false}>
                          전체 보기 <i aria-hidden="true">→</i>
                        </Link>
                      </div>
                      <ul>
                        {items.slice(0, BOARD_COUNT).map((st, n) => (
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
            )}
            {/* 게시물 카드 — 분류마다 색·그림이 다르고, 날짜는 오른쪽 위에 */}
            <div id="sbList" hidden={boardMode} className={!list.length ? "" : view === "card" ? "sgrid" : "slist"}>
              {list.length && view === "list" ? (
                /* 목록형 — 연도별로 묶어 한 줄씩: 월 · 분류 · 제목 · 할 일 */
                byYear(list.slice((page - 1) * PER_PAGE, page * PER_PAGE)).map(([year, items]) => (
                  <div className="syear" key={year}>
                    <h5>{year}</h5>
                    <div className="srows">
                      {items.map((x) => {
                        const k = kindOf(x.category);
                        return (
                          <Link className={`srow k-${k.kind}`} href={storyHref(x)} key={x.id}>
                            <span className="sm">
                              <b>{+x.date.split("-")[1]}</b>월
                            </span>
                            <span className="sc-cat">
                              <Ico>{k.icon}</Ico>
                              {catLabel(x.category)}
                            </span>
                            <b className="sr-title">{x.title}</b>
                            <span className="sr-act">
                              {k.action}
                              <i aria-hidden="true">→</i>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))
              ) : list.length ? (
                list.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((x) => {
                  const k = kindOf(x.category);
                  const [y, m] = x.date.split("-");
                  return (
                    <Link className={`scard k-${k.kind}`} href={storyHref(x)} key={x.id}>
                      <span className="sc-top">
                        <span className="sc-cat">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            {k.icon}
                          </svg>
                          {catLabel(x.category)}
                        </span>
                        <time className="sc-date">
                          {y}.<b>{m}</b>
                        </time>
                      </span>
                      <b className="sc-title">{x.title}</b>
                      <span className="sc-act">
                        {k.action}
                        <i aria-hidden="true">→</i>
                      </span>
                    </Link>
                  );
                })
              ) : (
                <div className="empty">{query ? `‘${query}’ 검색 결과가 없습니다.` : "게시물이 없습니다."}</div>
              )}
            </div>
            {!boardMode && <Pager id="sbPager" page={page} pages={pages} onChange={goPage} />}
          </div>
        )}
      </div>
    </section>
  );
}
