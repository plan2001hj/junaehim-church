"use client";

import Link from "next/link";
import { useState } from "react";
import { BOOKS_NEW, BOOKS_OLD, SERMON_TAGS, bookOf, fmtDate, sermonPhoto, sermons, type Sermon } from "@/data/sermons";
import { Eyebrow, Mk } from "@/components/common/Heading";
import { Photo } from "@/components/common/Photo";
import Pager from "@/components/common/Pager";

/* 주일 설교 · 전체 설교 (검색 · 성경 · 기간 · 정렬 · 주제 태그 · 16편씩) — 스타일: src/styles/pages/sermon.css */

const PER_PAGE = 16;
const YEARS = [...new Set(sermons.map((s) => s.date.slice(0, 4)))];
const countBook = (b: string) => sermons.filter((s) => bookOf(s) === b).length;

const BookOptions = ({ label, books }: { label: string; books: string[] }) => {
  const used = books.filter(countBook);
  if (!used.length) return null;
  return (
    <optgroup label={label}>
      {used.map((b) => (
        <option value={b} key={b}>
          {b} ({countBook(b)})
        </option>
      ))}
    </optgroup>
  );
};

/* 설교 한 줄 — 왼쪽 썸네일(누르면 상세 페이지로) + 오른쪽 날짜 · 분류 · 제목 · 본문 · 주제 */
function SermonCell({ sermon, activeTag }: { sermon: Sermon; activeTag: string }) {
  const where = sermon.scripture ?? bookOf(sermon);
  return (
    <div className="scell arow">
      {/* 썸네일을 누르면 그 설교의 상세 페이지로 이동 (원래는 그 자리 재생) */}
      <Link href={`/sermon/${sermon.id}/`} className="th" aria-label={`${sermon.title} 상세 보기`}>
        <Photo name={sermonPhoto(sermon)} />
        <span className="pb" aria-hidden="true" />
      </Link>
      <div className="ar-body">
        <div className="ar-meta">
          <time dateTime={sermon.date}>{fmtDate(sermon.date)}</time>
          <span className={sermon.series ? "ar-kind ser" : "ar-kind"}>{sermon.series ? `${sermon.series} 시리즈` : "주일설교"}</span>
        </div>
        <Link href={`/sermon/${sermon.id}/`} className="ar-title">
          {sermon.title}
        </Link>
        <div className="ar-sub">
          {where ? <span className="ar-scr">{where}</span> : null}
          {sermon.tags.map((t) => (
            <i className={t === activeTag ? "on" : ""} key={t}>
              #{t}
            </i>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SermonArchive() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("all");
  const [book, setBook] = useState("all");
  const [period, setPeriod] = useState("all");
  const [sort, setSort] = useState("new");
  const [pageNo, setPageNo] = useState(1);

  const query = q.trim();
  const threeMonthsAgo = period === "3m" ? new Date(Date.now() - 92 * 864e5).toISOString().slice(0, 10) : "";
  let list = sermons.filter(
    (s) =>
      (tag === "all" || s.tags.includes(tag)) &&
      (book === "all" || bookOf(s) === book) &&
      (period === "all" || (period === "3m" ? s.date >= threeMonthsAgo : s.date.startsWith(period))) &&
      (!query || [s.title, s.series, s.category, s.preacher, s.scripture, ...s.tags].some((v) => v?.includes(query))),
  );
  if (sort === "old") list = list.slice().reverse();

  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const page = Math.min(pageNo, pages);
  const shown = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const filtered = tag !== "all" || book !== "all" || period !== "all" || !!query;

  /** 필터가 바뀌면 1쪽으로 */
  const change = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setPageNo(1);
  };
  const reset = () => {
    setQ("");
    setTag("all");
    setBook("all");
    setPeriod("all");
    setPageNo(1);
  };
  const goPage = (n: number) => {
    setPageNo(n);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("archive")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const summary = [tag !== "all" ? `#${tag}` : "", book !== "all" ? book : "", period !== "all" ? (period === "3m" ? "최근 3개월" : `${period}년`) : "", query ? `‘${query}’` : ""].filter(Boolean).join(" · ");

  return (
    <section className="sec soft allmsg" id="archive">
      <div className="wrap">
        <div className="sec-head rv">
          <div>
            <Eyebrow>Archive</Eyebrow>
            <h2>
              <Mk>전체 설교</Mk>
            </h2>
          </div>
          <span className="cnt2" id="arcCount">
            {list.length}편
          </span>
        </div>

        {/* 검색 · 필터 */}
        <div className="arcbar">
          <label className="search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input id="arcQ" type="search" placeholder="제목, 시리즈, 성경 본문 검색" autoComplete="off" value={q} onChange={(e) => change(setQ)(e.target.value)} />
          </label>
          <select id="arcBook" aria-label="성경" value={book} onChange={(e) => change(setBook)(e.target.value)}>
            <option value="all">전체 성경</option>
            <BookOptions label="구약" books={BOOKS_OLD} />
            <BookOptions label="신약" books={BOOKS_NEW} />
          </select>
          <select id="arcPeriod" aria-label="기간" value={period} onChange={(e) => change(setPeriod)(e.target.value)}>
            <option value="all">전체 기간</option>
            <option value="3m">최근 3개월</option>
            {YEARS.map((y) => (
              <option value={y} key={y}>
                {y}년
              </option>
            ))}
          </select>
          <div className="arctopic">
            <span className="arclab">주제</span>
          <div className="arctags" role="tablist" aria-label="주제" data-comp="TopicTags">
            {["all", ...SERMON_TAGS].map((t) => (
              <button role="tab" className={tag === t ? "on" : ""} onClick={() => change(setTag)(t)} key={t}>
                {t === "all" ? "전체" : `#${t}`}
                <em>{t === "all" ? sermons.length : sermons.filter((s) => s.tags.includes(t)).length}</em>
              </button>
            ))}
          </div>
          </div>
        </div>

        {/* 결과 줄 — 몇 편인지 · 지금 걸린 조건 · 정렬 */}
        <div className="arcres">
          <p>
            <b>{list.length}</b>편의 설교
            {filtered && <span className="arcres-f">{summary}</span>}
            {filtered && (
              <button type="button" onClick={reset}>
                조건 지우기 ×
              </button>
            )}
          </p>
          <div className="arcsort" role="group" aria-label="정렬">
            {(
              [
                ["new", "최신순"],
                ["old", "오래된순"],
              ] as const
            ).map(([v, label]) => (
              <button type="button" className={sort === v ? "on" : ""} aria-pressed={sort === v} onClick={() => change(setSort)(v)} key={v}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* 목록 */}
        <div id="arcBody">
          {!list.length ? (
            <div className="empty">
              조건에 맞는 설교가 없습니다.{" "}
              <button className="btn ghost sm" style={{ marginLeft: 8 }} onClick={reset}>
                필터 초기화
              </button>
            </div>
          ) : (
            <>
              <div className="alist">
                {shown.map((s) => (
                  <SermonCell sermon={s} activeTag={tag} key={s.id} />
                ))}
              </div>
            </>
          )}
        </div>

        <Pager id="arcPager" page={page} pages={pages} onChange={goPage} info={`${(page - 1) * PER_PAGE + 1}–${Math.min(page * PER_PAGE, list.length)} / ${list.length}편`} />
      </div>
    </section>
  );
}
