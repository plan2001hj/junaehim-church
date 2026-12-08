/* =====================================================================
   설교 시리즈 표지용 그림 (SVG)
   - LineArt  : 얇은 흰 선 그림 (hands · lamp)
   - IllusArt : 질감 있는 반원 풍경 그림 (mountains · tent · wheat)
   표지를 실제 이미지로 바꾸려면 data/sermons.ts 에서 coverStyle 을 "photo" 로 바꾸면 됩니다.
   ===================================================================== */
import { useId, type ReactNode } from "react";

const n = (v: number) => Math.round(v * 100) / 100;

/** 가운데에서 위로 퍼지는 빛줄기 */
function rays(count: number, stepDeg: number, cy: number, from: number, to: number) {
  const half = (count - 1) / 2;
  return Array.from({ length: count }, (_, k) => {
    const a = ((-90 + (k - half) * stepDeg) * Math.PI) / 180;
    return <path key={k} d={`M${n(400 + Math.cos(a) * from)} ${n(cy + Math.sin(a) * from)}L${n(400 + Math.cos(a) * to)} ${n(cy + Math.sin(a) * to)}`} />;
  });
}

const HAND = "M240 770C240 705 222 645 192 604C178 584 198 563 218 578L252 612L252 472C252 450 278 450 278 472L280 584L284 446C284 424 310 424 310 446L312 584L318 456C318 434 344 434 344 456L342 592L352 492C354 472 378 474 376 496L368 642C364 700 352 735 346 770";

const LINE: Record<string, ReactNode> = {
  hands: (
    <>
      {rays(5, 22, 330, 120, 250)}
      <path d="M400 250V430M352 300H448" />
      <g>
        <path d={HAND} />
      </g>
      <g transform="translate(800 0) scale(-1 1)">
        <path d={HAND} />
      </g>
    </>
  ),
  lamp: (
    <>
      {rays(7, 20, 330, 150, 260)}
      <path d="M400 250C370 300 372 340 400 372C428 340 430 300 400 250Z" />
      <path d="M400 300C390 322 392 340 400 352C408 340 410 322 400 300Z" />
      <path d="M250 520C250 450 330 420 400 420C470 420 560 440 610 480L680 470C670 500 640 520 600 528C560 600 470 620 400 620C320 620 250 590 250 520Z" />
      <path d="M330 620L310 690H490L470 620" />
      <path d="M290 690H510" />
      <path d="M380 420V392H420V420" />
    </>
  ),
};

export function LineArt({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g fill="none" stroke="rgba(255,255,255,.82)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        {LINE[kind] ?? LINE.hands}
      </g>
    </svg>
  );
}

type Illus = { bg: string; ink: string; sky: [string, string]; scene: ReactNode };

export const ILLUS: Record<string, Illus> = {
  mountains: {
    bg: "#b9c1ae",
    ink: "#2b2d28",
    sky: ["#2d7a6d", "#5aa392"],
    scene: (
      <>
        <path d="M500 470L600 390L680 430L780 340L880 420L960 380L1100 470V540H500Z" fill="#b7ada9" />
        <path d="M500 500L640 400L720 450L820 380L930 460L1100 420V540H500Z" fill="#a27e6a" />
        <path d="M520 540L690 410L820 540Z" fill="#9b5a3b" />
        <path d="M700 540L880 400L1080 540Z" fill="#8a4a2c" />
        <path d="M690 410L720 470L700 500Z M880 400L860 470L900 450Z" fill="#6b3418" />
      </>
    ),
  },
  tent: {
    bg: "#d4c7ae",
    ink: "#3a2b1e",
    sky: ["#e59a5f", "#f4d6a1"],
    scene: (
      <>
        <circle cx="930" cy="360" r="40" fill="#fff1cf" />
        <path d="M500 500Q640 450 800 490T1100 470V540H500Z" fill="#c4874f" />
        <path d="M500 525Q700 490 900 515T1100 510V540H500Z" fill="#a46a3a" />
        <path d="M700 500L800 400L900 500Z" fill="#f3e6cc" />
        <path d="M780 500L800 455L820 500Z" fill="#5b3a22" />
        <path d="M800 400V370" stroke="#5b3a22" strokeWidth="5" />
        <path d="M800 360c-14-20-6-36 0-48c6 12 14 28 0 48z" fill="#f05a2a" />
      </>
    ),
  },
  wheat: {
    bg: "#c2c9b5",
    ink: "#2f3328",
    sky: ["#cfe1d6", "#f3e7c6"],
    scene: (
      <>
        <circle cx="800" cy="410" r="70" fill="#f1b34c" />
        <path d="M500 470Q800 440 1100 470V540H500Z" fill="#dcaa48" />
        <path d="M500 495Q800 470 1100 495V540H500Z" fill="#c78c2f" />
        {Array.from({ length: 15 }, (_, i) => {
          const x = 520 + i * 40;
          return (
            <g key={i}>
              <path d={`M${x} 540L${x + 6} 455`} stroke="#8a5d1c" strokeWidth="3" />
              <ellipse cx={x + 6} cy="448" rx="6" ry="14" fill="#a8741f" />
            </g>
          );
        })}
      </>
    ),
  },
};

export function IllusArt({ kind }: { kind: string }) {
  const k = ILLUS[kind] ?? ILLUS.mountains;
  const u = "cv" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${u}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={k.sky[0]} />
          <stop offset="1" stopColor={k.sky[1]} />
        </linearGradient>
        <clipPath id={`${u}c`}>
          <path d="M520 540A280 280 0 0 1 1080 540Z" />
        </clipPath>
        <filter id={`${u}n`}>
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 0" />
        </filter>
      </defs>
      <rect width="1600" height="900" fill={k.bg} />
      <g transform="translate(800 470) scale(1.35) translate(-800 -470)">
        <g clipPath={`url(#${u}c)`}>
          <rect x="500" y="240" width="600" height="320" fill={`url(#${u}s)`} />
          {k.scene}
        </g>
      </g>
      <rect width="1600" height="900" filter={`url(#${u}n)`} opacity=".28" />
    </svg>
  );
}
