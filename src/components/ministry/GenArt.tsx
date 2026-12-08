import type { CSSProperties } from "react";
import { ministryGroups } from "@/data/ministries";
import { Photo } from "@/components/common/Photo";
import { VillageArt } from "@/components/common/LineArt";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** "세대를 잇는 공동체" 그림 — 부서 소개 맨 위 배너 + 상단 메뉴(부서 소개)에 마우스를 올렸을 때
 *  둥근 사진 3장(교육부 → 청년부 → 장년부)이 점점 커지며 위로 올라가고,
 *  흰 선(줄기)이 세 사진을 하나로 잇습니다. 오른쪽 아래에는 손을 맞잡은 네 세대를 선으로 그렸습니다.
 *  사진은 src/data/ministries.ts 의 ministryGroups[].photo, 위치·크기는 ministry.css 의 ".gen" 에서 바꿉니다.
 *  compact : 작은 자리용 — 사진 옆 이름표(교육부·청년부·장년부)를 뺍니다. */
/** 손으로 그린 듯한 고리 — 완전한 원이 아니라 살짝 일그러지고, 끝이 맞물리지 않고 겹쳐 지나갑니다.
 *  r : 크기 / seed : 시작 위치·일그러진 모양(숫자를 바꾸면 다른 모양) / turns : 몇 바퀴 도는지(1보다 크면 끝이 겹침) */
function wob(cx: number, cy: number, r: number, seed: number, turns = 1.12) {
  const n = 14;
  const total = Math.round(n * turns);
  const p: number[][] = [];
  for (let i = 0; i <= total; i++) {
    const t = seed + (i / n) * Math.PI * 2;
    const rr = r * (1 + 0.04 * Math.sin(t * 2 + seed * 3) + 0.022 * Math.sin(t * 3 + seed)) + (i / total - 0.5) * r * 0.09;
    p.push([cx + rr * Math.cos(t), cy + rr * Math.sin(t)]);
  }
  const f1 = (v: number) => v.toFixed(1);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) {
    d += `Q${f1(p[i][0])} ${f1(p[i][1])} ${f1((p[i][0] + p[i + 1][0]) / 2)} ${f1((p[i][1] + p[i + 1][1]) / 2)}`;
  }
  return d;
}

export default function GenArt({ compact = false }: { compact?: boolean }) {
  const SUB = ["다음 세대", "젊은 세대", "부모 세대"];
  return (
    <div className={compact ? "gen compact" : "gen"} aria-hidden="true">
      <svg className="gen-line" viewBox="0 0 600 560" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {/* 세 사진을 잇는 줄기 — 굽이치며 올라가는 한 줄 */}
        <path className="gen-stem" pathLength={1} d="M6 550C18 500 22 468 58 452S112 440 120 410S196 348 232 322S282 290 300 255S352 214 388 186S452 168 470 130S548 84 566 52S584 30 594 14" />
        {/* 줄기 곁을 따라 흐르는 가는 선 · 덩굴손 */}
        <g opacity=".5" strokeWidth="1.2">
          <path d="M28 556c22-34 30-58 62-70s46-6 52-30" />
          <path d="M196 372c18-6 30-22 54-28s32-18 36-34" />
          <path d="M372 222c16-12 22-26 44-30s34-20 38-34" />
          <path d="M236 316c-8-20 6-34 18-28s6 22-6 20s-8-14 0-14" />
          <path d="M404 178c-12-18 0-34 13-30s10 22-3 22s-10-13-2-14" />
          <path d="M70 448c-16-12-12-30 2-32s18 14 6 18s-12-8-6-10" />
          <path d="M548 76c14 4 26-4 24-16s-18-10-16 0s10 6 10 2" />
        </g>
        {/* 잎 — 붓으로 한 번에 그린 듯 열린 선 */}
        <path d="M214 338c-6-20 6-36 26-34c2 16-8 30-24 35M216 336c6-10 12-18 20-26" />
        <path d="M204 348c-18 6-32-2-36-18c14-6 30 0 36 16M200 344c-10-4-18-8-26-10" />
        <path d="M398 186c-4-20 8-34 26-34c2 16-8 30-24 34M400 184c6-10 12-18 20-26" />
        <path d="M386 198c-18 6-32 0-38-14c14-8 30-4 38 12M382 195c-10-4-18-6-28-6" />
        <path d="M42 486c-8-16-2-32 14-36c6 14 0 30-12 36M44 482c2-10 6-18 10-26" />
        {/* 사진을 감싸는 고리 — 손으로 두 번 돌려 그린 느낌 */}
        <path d={wob(120, 410, 91, 0.6)} opacity=".6" />
        <path d={wob(300, 255, 109, 2.1)} opacity=".6" />
        <path d={wob(470, 130, 125, 4.0)} opacity=".6" />
        <path d={wob(118, 412, 104, 3.4, 0.78)} opacity=".38" strokeWidth="1.2" />
        <path d={wob(302, 253, 124, 5.2, 0.72)} opacity=".38" strokeWidth="1.2" />
        <path d={wob(468, 133, 140, 1.4, 0.4)} opacity=".34" strokeWidth="1.2" />
        {/* 흩날리는 짧은 선 · 점 */}
        <g opacity=".55">
          <path d="M150 250c6-8 14-10 22-6M522 300c8-4 16-2 20 6M92 300c-2-8 2-14 10-16" />
          <path d="M330 440c4-6 10-8 16-4M250 112c6-2 12 2 12 8M352 70c-6 4-8 10-4 16" />
          <path d="M176 214l.1 0M540 322l.1 0M112 276l.1 0M286 100l.1 0M334 462l.1 0M32 392l.1 0" strokeWidth="3.2" />
        </g>
        {/* 손을 맞잡은 네 세대 — 아이 · 청년 · 어른 · 어르신 */}
        <g transform="translate(372 352) scale(.95)">
          <path d="M-14 174c26-7 48 4 80-1s52-8 88-2s52 4 84-4" />
          <path d="M20 184c30-4 50 2 78 0s44-4 70 0" opacity=".45" strokeWidth="1.2" />
          <path d={wob(30, 112, 11, 1.0, 1.2)} />
          <path d="M11 172c-2-16 3-33 17-35s22 13 20 33" />
          <path d={wob(85, 88, 14, 2.6, 1.2)} />
          <path d="M60 173c-3-26 6-51 23-53s28 20 27 51" />
          <path d={wob(148, 64, 16, 4.4, 1.2)} />
          <path d="M119 172c-2-38 9-68 27-70s32 24 31 69" />
          <path d={wob(205, 84, 14, 0.2, 1.2)} />
          <path d="M181 171c-1-28 8-51 23-53s26 18 25 53" />
          {/* 맞잡은 손 */}
          <path d="M44 150c6 10 14 11 20 0M107 146c5 10 12 11 17 1M174 148c3 8 8 9 12 1" />
          {/* 머리 위로 지나가는 바람결 */}
          <path d="M-6 66c34-26 70-34 104-22s58 4 82-20s46-22 62-6" opacity=".42" strokeWidth="1.2" />
        </g>
      </svg>
      {ministryGroups.slice(0, 3).map((g, i) => (
        <div className={`gen-ph g${i + 1}`} style={delay(0.15 + i * 0.18)} key={g.id}>
          <Photo name={g.photo} />
        </div>
      ))}
      {/* 사진 모서리의 작은 선 그림 — 새싹 · 꽃 · 나무 */}
      {[1, 2, 4].map((art, i) => (
        <span className={`gen-ico g${i + 1}`} key={art}>
          <VillageArt index={art} />
        </span>
      ))}
      {!compact &&
        ministryGroups.slice(0, 3).map((g, i) => (
          <span className={`gen-cap g${i + 1}`} key={g.id}>
            <b>{g.label}</b>
            <small>{SUB[i]}</small>
          </span>
        ))}
    </div>
  );
}
