/**
 * 오시는 길 지도 그림 (SVG 예시)
 * 실제 지도(네이버·카카오 지도 API 또는 지도 이미지)로 교체할 자리입니다.
 */
export default function LocationMapArt() {
  const font = "Pretendard,sans-serif";
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <rect width="1600" height="900" fill="#0f1a33" />
      <path d="M-50 640C300 560 520 700 820 610S1300 470 1700 540V720C1300 660 1100 760 820 780S300 720-50 800Z" fill="#1a2c4f" />
      <path d="M960 120c120 40 230 10 330 80s60 200-60 230-260-40-310-120 0-170 40-190z" fill="#182a48" opacity=".7" />
      {/* 격자 골목 */}
      <g stroke="#22365c" strokeWidth="2" fill="none">
        {Array.from({ length: 14 }, (_, i) => (
          <path key={`v${i}`} d={`M${-100 + i * 130} 0L${200 + i * 120} 900`} />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${60 + i * 95}L1600 ${20 + i * 100}`} />
        ))}
      </g>
      {/* 큰 길 */}
      <g stroke="#41608e" strokeWidth="7" fill="none" strokeLinecap="round">
        <path d="M0 300C400 330 800 250 1600 330" />
        <path d="M1080 0C1040 300 1120 600 1060 900" />
        <path d="M300 900C500 600 700 500 1060 420" />
      </g>
      {/* 교회 위치 핀 */}
      <g transform="translate(1060 420)">
        <circle r="90" fill="#D4145A" opacity=".12">
          <animate attributeName="r" values="30;110;30" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values=".35;0;.35" dur="3s" repeatCount="indefinite" />
        </circle>
        <path d="M0 0C-26-30-34-46-34-62a34 34 0 0 1 68 0c0 16-8 32-34 62z" fill="#D4145A" />
        <circle cy="-62" r="12" fill="#0f1a33" />
        <rect x="-70" y="22" width="140" height="34" rx="17" fill="#fff" />
        <text y="45" textAnchor="middle" fontSize="17" fontWeight="700" fill="#0f1a33" fontFamily={font}>
          주내힘교회
        </text>
      </g>
      <text x="1120" y="320" fontSize="15" fill="#8fb0d4" fontFamily={font}>
        다산로
      </text>
      <text x="1150" y="500" fontSize="15" fill="#8fb0d4" fontFamily={font}>
        약수역
      </text>
    </svg>
  );
}
