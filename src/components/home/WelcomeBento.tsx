import Link from "next/link";
import type { CSSProperties } from "react";
import { fmtDate, sermons } from "@/data/sermons";
import { services } from "@/data/worship";
import { events } from "@/data/stories";
import { Eyebrow, Mk } from "@/components/common/Heading";
import { Photo } from "@/components/common/Photo";

/* 메인 · "주내힘에 오신 것을 환영합니다" 카드 4장 — 스타일: src/styles/pages/home/welcome.css */
/** "다가오는 행사" 칸 배경의 선 그림 — 십자가 종탑이 있는 작은 교회 + 반짝이
 *  선 굵기: strokeWidth (2) / 크기·위치·진하기: home/welcome.css 의 .bc.solid .bline */
function EventArt() {
  return (
    <svg viewBox="0 0 152 146">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M76 6v20M68 13h16" />
      <path d="M76 26l-18 22v14h36V48z" />
      <path d="M70 62v-9a6 6 0 0 1 12 0v9" />
      <path d="M40 82l36-20 36 20" />
      <path d="M46 79v57h60V79" />
      <path d="M68 136v-22a8 8 0 0 1 16 0v22" />
      <path d="M54 106V96a4 4 0 0 1 8 0v10zM90 106V96a4 4 0 0 1 8 0v10z" />
      <path d="M18 136h116" />
      <path d="M28 136c0-10 6-16 10-16s8 6 8 16M106 136c0-10 6-16 10-16s8 6 8 16" />
      <path d="M128 36l1.8 4.6 4.6 1.8-4.6 1.8-1.8 4.6-1.8-4.6-4.6-1.8 4.6-1.8z" />
      <path d="M24 56l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" />
      <path d="M112 14l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" />
      </g>
    </svg>
  );
}

export default function WelcomeBento() {
  const latest = sermons[0];
  const nextEvent = events[0];

  return (
    <section className="dots home-fit">
      <div className="wrap">
        <div className="welcome rv">
          <div>
            <Eyebrow>Join us this Sunday</Eyebrow>
            <h2>
              <Mk>
                주내힘에 오신 것을
                <br />
                <em>환영합니다</em>
              </Mk>
            </h2>
          </div>
          <p>처음 오셔도 편하게 함께 예배할 수 있어요.</p>
        </div>

        <div className="bento">
          {/* 큰 카드: 이번 주 설교 */}
          <Link className="bc big rv" href={`/sermon/${latest.id}/`}>
            <div className="bcbg">
              <Photo name="worship_hero3" />
            </div>
            <span className="bct">
              <span className="pill">주일 설교 · {fmtDate(latest.date)}</span>
              <h3>{latest.title}</h3>
              <p>{latest.series ? `${latest.series} 시리즈` : "설교 보기"}</p>
            </span>
            <span className="bplay" aria-hidden="true" />
          </Link>

          {/* 세로 카드: 공동체 */}
          <Link className="bc tall rv" style={{ "--d": ".08s" } as CSSProperties} href="/ministry/">
            <div className="bcbg">
              <Photo name="mb2" />
            </div>
            <span className="bct">
              <small>세대마다 함께</small>
              <h3>
                함께 자라는
                <br />
                공동체
              </h3>
              <p>유아부 ~ 장년부</p>
            </span>
          </Link>

          {/* 예배 시간 */}
          <Link className="bc rv" style={{ "--d": ".12s" } as CSSProperties} href="/worship/#gather">
            <div className="bcbg">
              <Photo name="sfs_worship" />
            </div>
            <span className="bct">
              <span className="pill">주일 예배</span>
              <h3>{services.slice(0, 2).map((s) => s.time).join(" · ")}</h3>
              <p>약수동 남산타운 제2상가 3층</p>
            </span>
          </Link>

          {/* 다가오는 행사 */}
          <Link className="bc solid rv" style={{ "--d": ".18s" } as CSSProperties} href="/story/">
            <span className="bline" aria-hidden="true">
              <EventArt />
            </span>
            <span className="bct">
              <small>함께해요</small>
              <h3>다가오는 행사</h3>
              {nextEvent && <p>{nextEvent.title}</p>}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
