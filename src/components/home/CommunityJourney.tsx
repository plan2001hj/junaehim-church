import Link from "next/link";
import type { CSSProperties } from "react";
import { homeCommunities } from "@/data/ministries";
import { Mk } from "@/components/common/Heading";
import { Photo } from "@/components/common/Photo";

/* 메인 · "세대마다 함께 자라갑니다" 여섯 공동체 — 스타일: src/styles/pages/home/community.css */
export default function CommunityJourney() {
  return (
    <section className="comm2">
      <div className="wrap">
        <div className="c2head rv">
          <span className="kicker">Community</span>
          <h2>
            <Mk>
              <span className="t-sans">세대마다</span>
              <span className="t-serif">
                함께 <em>자라갑니다</em>
              </span>
            </Mk>
          </h2>
          <p>유아부부터 장년부까지, 함께 예배하고 자랍니다.</p>
          <Link className="tlink" href="/ministry/">
            전체 부서 <i>→</i>
          </Link>
        </div>

        {/* 카드 사이를 잇는 덩굴 선 */}
        <svg className="vine" viewBox="0 0 1200 900" preserveAspectRatio="none" aria-hidden="true">
          <path d="M40 120C260 60 360 300 560 260S900 80 1080 220 1000 560 760 600 360 640 240 820" />
        </svg>

        <div className="journey2">
          {homeCommunities.map((c, i) => (
            <Link className={`jc ${c.pos} rv`} style={{ "--d": `${(i % 3) * 0.08}s` } as CSSProperties} href={`/ministry/#g-${c.group}`} key={c.pos}>
              <div className={`jimg ${c.mask}`}>
                <Photo name={c.photo} />
              </div>
              <span className="cap">
                <em>{c.age}</em>
                <small>{c.label}</small>
                <b>{c.title}</b>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
