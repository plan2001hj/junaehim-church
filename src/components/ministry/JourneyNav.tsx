"use client";

import type { CSSProperties } from "react";
import { ministries, ministryGroups } from "@/data/ministries";

/* 부서 소개 · 부서 바로가기 (누르면 해당 부서로 스크롤) — 스타일: src/styles/pages/ministry.css 맨 아래 "부서 바로가기 (jnav)"
   교육부 · 청년부 · 장년부 세 묶음으로 나눠, 묶음 이름 아래에 그 안의 부서를 나이 순으로 놓습니다. */
export default function JourneyNav() {
  const groups = ministryGroups
    .filter((g) => g.id !== "assoc")
    .map((g) => ({ ...g, items: ministries.filter((m) => m.group === g.id) }));

  const jump = (name: string) => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(`m-${name}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <section className="journey-sec">
      <div className="wrap">
        <nav className="jnav rv" aria-label="부서 바로가기">
          {groups.map((g) => (
            <div className={`jgrp g-${g.id}`} style={{ "--n": g.items.length } as CSSProperties} key={g.id}>
              <span className="jglab">
                <i aria-hidden="true" />
                {g.label}
              </span>
              <div className="jgitems">
                {g.items.map((m) => (
                  <button className="jn" onClick={() => jump(m.name)} key={m.name}>
                    <b>{m.name}</b>
                    <small>{m.age || m.sub}</small>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </section>
  );
}
