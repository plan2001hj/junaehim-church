/* 흰 선 그림 모음 — 부서 소개(교육부 마을 카드), 예배 안내(다음 세대 예배 카드)에서 함께 씁니다. */

/** 교육부 마을 카드의 흰 선 그림 — 0 씨앗 · 1 새싹 · 2 꽃 · 3 열매 · 4 나무(예썰마을) */
export function VillageArt({ index }: { index: number }) {
  const art = [
    // 씨앗: 흙 속의 씨앗
    <>
      <path d="M22 44h76" />
      <path d="M60 52c15 8 17 28 0 40c-17-12-15-32 0-40z" />
      <path d="M60 60c4 8 4 16 0 24" />
      <path d="M32 58h8M82 62h8M30 78h6M86 80h6M44 94h8M70 96h8" />
    </>,
    // 새싹: 흙에서 올라온 두 잎
    <>
      <path d="M26 96h68" />
      <path d="M60 96V56" />
      <path d="M60 66c-16 0-26-10-26-24c14 0 26 10 26 24z" />
      <path d="M60 56c0-14 10-26 26-26c0 14-10 26-26 26z" />
    </>,
    // 꽃: 다섯 꽃잎과 줄기
    <>
      <circle cx="60" cy="44" r="7" />
      <circle cx="60" cy="27" r="10" />
      <circle cx="76.2" cy="38.7" r="10" />
      <circle cx="70" cy="57.8" r="10" />
      <circle cx="50" cy="57.8" r="10" />
      <circle cx="43.8" cy="38.7" r="10" />
      <path d="M60 68v32" />
      <path d="M60 90c10 0 18-6 20-14c-10 0-18 4-20 14z" />
    </>,
    // 열매: 잎이 달린 열매
    <>
      <path d="M60 46c-10-8-28-2-28 18c0 18 14 32 28 26c14 6 28-8 28-26c0-20-18-26-28-18z" />
      <path d="M60 46c0-8 3-14 8-18" />
      <path d="M64 38c6-8 16-8 22-4c-6 8-16 8-22 4z" />
      <path d="M42 62c0-6 3-10 8-12" />
    </>,
    // 예썰마을: 다 자란 나무
    <>
      <path d="M30 102h60" />
      <path d="M60 102V58" />
      <path d="M60 78l-11-11M60 68l10-10" />
      <path d="M40 70c-10 0-17-8-17-17c0-8 6-15 14-16c1-11 10-19 23-19s22 8 23 19c8 1 14 8 14 16c0 9-7 17-17 17z" />
    </>,
  ][index];
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {art}
    </svg>
  );
}
