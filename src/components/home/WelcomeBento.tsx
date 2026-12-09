import Link from "next/link";
import type { CSSProperties } from "react";
import { fmtDate, sermons } from "@/data/sermons";
import { services } from "@/data/worship";
import { events } from "@/data/stories";
import { Eyebrow, Mk } from "@/components/common/Heading";
import { Photo } from "@/components/common/Photo";

/* 메인 · "주내힘에 오신 것을 환영합니다" 카드 4장 — 스타일: src/styles/pages/home/welcome.css */
/** "다가오는 행사" 칸의 귀여운 선물상자 그림 (웃는 얼굴 + 반짝이) — 크기·위치: home/welcome.css 의 .bc.solid .bline */
function GiftArt() {
  return (
    <svg viewBox="0 0 160 140">
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <rect x="36" y="66" width="76" height="58" rx="10" fill="rgba(255,255,255,0.14)" />
      <rect x="29" y="50" width="90" height="18" rx="7" fill="rgba(255,255,255,0.24)" />
      <path d="M68 50v18M80 50v18" fill="none" />
      <path d="M74 50c-5-13-22-19-26-8c-3 8 12 10 26 8z" fill="rgba(255,255,255,0.24)" />
      <path d="M74 50c5-13 22-19 26-8c3 8-12 10-26 8z" fill="rgba(255,255,255,0.24)" />
      </g>
      <circle cx="62" cy="90" r="3.4" fill="#fff" />
      <circle cx="86" cy="90" r="3.4" fill="#fff" />
      <path d="M68 99c3 4.2 9 4.2 12 0" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <circle cx="53" cy="99" r="4.4" fill="#ffb3c1" opacity="0.85" />
      <circle cx="95" cy="99" r="4.4" fill="#ffb3c1" opacity="0.85" />
      <path d="M134 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffd76a" />
      <path d="M18 30l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z" fill="#ffd76a" />
      <path d="M140 84l1.8 4.8 4.8 1.8-4.8 1.8-1.8 4.8-1.8-4.8-4.8-1.8 4.8-1.8z" fill="#fff" />
      <circle cx="124" cy="58" r="3" fill="#9be8dc" />
      <circle cx="20" cy="74" r="2.6" fill="#fff" opacity="0.8" />
      <circle cx="122" cy="122" r="2.4" fill="#ffd76a" />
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
              <GiftArt />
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
