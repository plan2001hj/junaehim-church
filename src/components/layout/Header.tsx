"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { contact, nav, type NavItem } from "@/data/site";
import { asset } from "@/data/photos";
import { services } from "@/data/worship";
import { ministriesOf, ministryGroups } from "@/data/ministries";
import GenArt from "@/components/ministry/GenArt";

/* ---------------------------------------------------------------------
   상단 메뉴 (GNB)
   - 맨 위에서는 투명, 스크롤하면 어두운 반투명 배경 (.nav.scrolled)
   - PC: 메뉴에 마우스를 올리면 드롭다운, "부서 소개"는 4열 메가메뉴
     (메뉴를 누르거나 스크롤하면 닫히고, 마우스를 다시 올리면 열림 — .nav.ddshut)
   - 모바일: 햄버거 버튼 → 펼침 메뉴 (.mnav.open)
   스타일: src/styles/layout/header.css
   --------------------------------------------------------------------- */

/** PC 드롭다운 */
function Dropdown({ item }: { item: NavItem }) {
  if (item.mega) {
    return (
      <div className="dd mega">
        <div className="ddin">
          {ministryGroups.map((g) => (
            <div className="ddcol" key={g.id}>
              <Link className="ddg" href={`/ministry/#g-${g.id}`}>
                {g.label}
                <i>→</i>
              </Link>
              {ministriesOf(g.id).map((m) => (
                <Link href={`/ministry/#m-${m.name}`} key={m.name}>
                  {m.name}
                  {m.age && g.id !== "assoc" && <small>{m.age}</small>}
                </Link>
              ))}
            </div>
          ))}
          <Link className="ddpromo" href="/ministry/">
            {/* 부서 소개 맨 위 배너와 같은 "세대를 잇는" 그림 (작은 자리용) */}
            <div className="ddart">
              <GenArt compact />
            </div>
            <b>세대를 잇는 공동체</b>
            <small>부서 소개 전체 보기 →</small>
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="dd">
      <div className="ddin">
        {item.sub?.map(([href, label]) => (
          <Link href={href} key={href}>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // 드롭다운 강제 닫힘: 메뉴를 눌렀거나 스크롤하면 닫고, 마우스를 메뉴에 다시 올릴 때 풀림
  const [shut, setShut] = useState(false);

  /** 드롭다운 닫기 — 눌린 메뉴에 남아 있는 포커스도 함께 풀어 줌 */
  const closeDropdown = () => {
    setShut(true);
    const el = document.activeElement;
    if (el instanceof HTMLElement && el.closest("#menu")) el.blur();
  };

  // 스크롤 40px 넘으면 헤더 배경 켜기
  useEffect(() => {
    const onScroll = () => {
      const on = window.scrollY > 40;
      setScrolled(on);
      document.body.classList.toggle("scrolled", on);
    };
    onScroll();
    // 스크롤이 시작되면 펼쳐진 드롭다운 닫기
    const onScrollClose = () => closeDropdown();
    window.addEventListener("scroll", onScrollClose, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScrollClose);
    };
  }, []);

  // 페이지가 바뀌면 모바일 메뉴 닫기
  useEffect(() => setOpen(false), [pathname]);

  /* 모바일 메뉴의 링크를 누르면 언제나 메뉴를 닫음 — 지금 보고 있는 페이지와 같은 주소여도
     (같은 페이지면 주소가 바뀌지 않아 위의 '페이지가 바뀌면 닫기'가 동작하지 않으므로)
     같은 페이지의 큰 메뉴(예: 교회 소개 페이지에서 '교회 소개')를 누르면 맨 위로 올라갑니다. */
  const closeMobile = (href: string) => {
    setOpen(false);
    const [path, hash] = href.split("#");
    if (!hash && pathname.replace(/\/$/, "") === path.replace(/\/$/, "")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isCurrent = (item: NavItem) => pathname.startsWith(item.href.replace(/\/$/, ""));
  const mobileSub = (item: NavItem): [string, string][] =>
    item.mega ? ministryGroups.map((g) => [`/ministry/#g-${g.id}`, g.label]) : item.sub ?? [];

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}${shut ? " ddshut" : ""}`} id="nav">
      <div className="wrap">
        <Link className="logo logo-img" href="/" aria-label="주내힘교회 홈">
          {/* 평소에는 흰 로고(lg-w), 가끔 그 위로 색 심볼 로고(lg-c)가 서서히 나타났다 사라집니다 — header.css 의 logoTint */}
          <img className="lg-w" src={asset("/images/logo_white.svg")} alt="주내힘교회" />
          <img className="lg-c" src={asset("/images/logo_color_white.svg")} alt="" aria-hidden="true" />
        </Link>

        <nav className="menu" id="menu" aria-label="주 메뉴" onClick={closeDropdown}>
          {nav.map((item) => (
            <div className="mi" key={item.href} onMouseEnter={() => setShut(false)}>
              <Link href={item.href} className={isCurrent(item) ? "top on" : "top"} aria-haspopup="true">
                {item.label}
              </Link>
              <Dropdown item={item} />
            </div>
          ))}
        </nav>

        <div className="hsocial">
          <a href={contact.youtube} target="_blank" rel="noopener" aria-label="YouTube">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <rect x="2.5" y="6" width="19" height="12" rx="3" />
              <path d="M10.3 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href={contact.instagram} target="_blank" rel="noopener" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="3.6" />
              <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>

        <button className="navburger" id="burger" aria-label="메뉴 열기" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {/* 모바일 펼침 메뉴 */}
      <div className={open ? "mnav open" : "mnav"} id="mnav">
        <div className="wrap" id="mnavIn">
          {nav.map((item) => (
            <div className="mgrp" key={item.href}>
              <Link className={isCurrent(item) ? "mtop on" : "mtop"} href={item.href} onClick={() => closeMobile(item.href)}>
                {item.label}
              </Link>
              <div className="msub">
                {mobileSub(item).map(([href, label]) => (
                  <Link href={href} key={href} onClick={() => closeMobile(href)}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link href="/welcome/" className="mcta" onClick={() => closeMobile("/welcome/")}>
            처음 오셨나요? →
          </Link>
          <div className="mquick">
            {services.slice(0, 3).map((s) => (
              <div key={s.name}>
                <span className="mq-n">{s.name}</span>
                <span className="mq-d">{s.day}</span> <b>{s.time}</b>
              </div>
            ))}
            <div>{contact.address}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
