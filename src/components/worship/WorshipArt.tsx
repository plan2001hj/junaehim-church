/* ---------------------------------------------------------------------
   예배 안내 · 예배 시간 카드의 흰 선 그림 — 스타일: src/styles/pages/worship.css 의 "예배 시간 카드 — 색 + 선 그림"
   0 주일 1부 : 아침 햇살과 교회 · 1 주일 2부(청년) : 찬양 음표와 하트
   2 수요예배 : 저녁 달 · 별과 기도의 촛불 · 3 샘터모임 : 집 안에 함께 모인 사람들
   선 굵기 : strokeWidth (2)
   --------------------------------------------------------------------- */
const sparkle = (x: number, y: number, r: number) =>
  `M${x} ${y - r}l${r * 0.3} ${r * 0.7} ${r * 0.7} ${r * 0.3}-${r * 0.7} ${r * 0.3}-${r * 0.3} ${r * 0.7}-${r * 0.3}-${r * 0.7}-${r * 0.7}-${r * 0.3} ${r * 0.7}-${r * 0.3}z`;

const ART: React.ReactNode[] = [
  // 0 주일 1부 — 아침 햇살과 교회
  <>
    <path d="M60 18v8M36 26l5 6M84 26l-5 6M22 46l8 3M98 46l-8 3" />
    <path d="M60 30v14M54 36h12" />
    <path d="M60 44l-12 14v8h24v-8z" />
    <path d="M34 78l26-14 26 14" />
    <path d="M40 75v31h40V75" />
    <path d="M54 106V94a6 6 0 0 1 12 0v12" />
    <path d="M45 90v-6a3 3 0 0 1 6 0v6zM69 90v-6a3 3 0 0 1 6 0v6z" />
    <path d="M14 106h92" />
  </>,
  // 1 주일 2부(청년) — 찬양 음표와 하트
  <>
    <path d="M46 92V48l38-9v44" />
    <path d="M46 58l38-9" />
    <circle cx="39" cy="92" r="7" />
    <circle cx="77" cy="83" r="7" />
    <path d="M94 104s-9-5.5-9-11.5a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11.5-9 11.5z" />
    <path d={sparkle(26, 40, 6)} />
    <path d={sparkle(100, 30, 5)} />
    <path d="M18 66c4-3 8-3 12 0M96 62c3-2 6-2 9 0" />
  </>,
  // 2 수요예배 — 저녁 달 · 별과 기도의 촛불
  <>
    <path d="M92 18a16 16 0 1 0 12 27 13 13 0 0 1-12-27z" />
    <path d={sparkle(30, 26, 6)} />
    <path d={sparkle(70, 16, 4)} />
    {/* 켜진 촛불 (기도) */}
    <path d="M60 62c-6-5-6-11 0-18 6 7 6 13 0 18z" />
    <path d="M60 62v6" />
    <path d="M51 68h18v38H51z" />
    <path d="M38 106h44" />
    <path d="M40 58a24 24 0 0 1 40 0" strokeDasharray="1 6" />
    <path d="M32 72a32 32 0 0 1 56 0" strokeDasharray="1 7" />
  </>,
  // 3 샘터모임 — 집 안에 함께 모인 사람들
  <>
    <path d="M18 60l42-32 42 32" />
    <path d="M28 52v54h64V52" />
    <path d="M80 37V24h8v19" />
    <circle cx="45" cy="78" r="6" />
    <circle cx="60" cy="72" r="6.5" />
    <circle cx="75" cy="78" r="6" />
    <path d="M36 98a9 9 0 0 1 18 0M50 94a10 10 0 0 1 20 0M66 98a9 9 0 0 1 18 0" />
    <path d="M36 98h48" />
    <path d="M60 50s-5-3-5-6.5a2.8 2.8 0 0 1 5-1.7 2.8 2.8 0 0 1 5 1.7c0 3.5-5 6.5-5 6.5z" />
    <path d="M10 106h100" />
  </>,
];

export default function WorshipArt({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {ART[index % ART.length]}
      </g>
    </svg>
  );
}
