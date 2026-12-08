/* ---------------------------------------------------------------------
   예배 안내 · 온라인 헌금 배경 그림 — 스타일: src/styles/pages/worship.css 의 "온라인 헌금 배경 그림 (offart)"
   어두운 바탕 위에, 오른쪽 위에서 빛나는 십자가(메인 배너와 같은 빛 오브제)와
   이웃을 돕는 장면들을 흰 선으로 그렸습니다. 선 그림은 1440 × 720 칸에 그렸습니다.
   왼쪽부터 : 손을 잡아 일으키는 사람 · 마음을 담은 두 손 · 따뜻한 한 그릇을 건네는 사람 · 어르신을 부축하는 사람
   십자가에서 각 장면으로 점선(빛)이 내려오고, 장면들은 점선 곡선으로 이어집니다.
   --------------------------------------------------------------------- */

/** 작은 하트 — (x, y) 가 가운데, s 가 크기 */
const heart = (x: number, y: number, s: number) =>
  `M${x} ${y + s * 0.9}c${-s * 1.3} ${-s * 0.85} ${-s * 1.15} ${-s * 2} 0 ${-s * 1.25}c${s * 1.15} ${-s * 0.75} ${s * 1.3} ${s * 0.4} 0 ${s * 1.25}z`;

/** 작은 반짝임(+) */
const spark = (x: number, y: number, s: number) =>
  `M${x - s} ${y}h${s * 2}M${x} ${y - s}v${s * 2}`;

/** 십자가 빛의 중심 (선 그림 칸 기준) — worship.css 의 .offcross 위치(left 66% · top 22%)와 맞춰 둔 값 */
const CX = 950;
const CY = 158;

export default function OfferingArt() {
  return (
    <div className="offart" aria-hidden="true">
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* 십자가에서 각 장면으로 내려오는 빛 */}
        <g className="offart-ray" strokeDasharray="2 10">
          <path d={`M${CX} ${CY}L226 582`} />
          <path d={`M${CX} ${CY}L660 546`} />
          <path d={`M${CX} ${CY}L984 586`} />
          <path d={`M${CX} ${CY}L1262 504`} />
        </g>
        {/* 빛의 고리 */}
        <g className="offart-ring">
          <circle cx={CX} cy={CY} r="120" strokeDasharray="2 9" />
          <circle cx={CX} cy={CY} r="210" strokeDasharray="2 14" />
          <circle cx={CX} cy={CY} r="330" strokeDasharray="1 18" />
        </g>

        {/* 아래 장면들 — 계좌 카드에 가리지 않게 전체를 34 만큼 내렸습니다 (translate 의 둘째 숫자) */}
        <g transform="translate(0 34)">
          {/* 땅 */}
          <path
            className="offart-soft"
            d="M40 640h1360"
            strokeDasharray="1 9"
          />

          {/* 장면을 잇는 길 */}
          <g className="offart-soft" strokeDasharray="3 8">
            <path d="M226 540C340 430 520 420 646 500" />
            <path d="M676 500C780 420 890 430 980 556" />
            <path d="M992 552C1070 450 1170 430 1258 470" />
          </g>

          {/* ① 손을 잡아 일으키는 사람 */}
          <g>
            <circle cx="150" cy="500" r="16" />
            <path d="M122 640c0-60 12-102 28-102s28 42 28 102" />
            <path d="M172 566q30 4 52 22" />
            <circle cx="262" cy="562" r="14" />
            <path d="M238 640c0-36 10-56 24-56s24 20 24 56" />
            <path d="M244 604q-10-8-20-16" />
            <path d={heart(226, 548, 9)} />
          </g>

          {/* ② 마음을 담은 두 손 */}
          <g>
            <path d="M584 584c4 38 34 58 76 58s72-20 76-58" />
            <path d="M584 584c-8-4-14 2-12 10c4 30 22 54 50 64" />
            <path d="M736 584c8-4 14 2 12 10c-4 30-22 54-50 64" />
            <path d="M622 658v26M698 658v26" />
            <path d={heart(660, 536, 24)} />
            <path
              d={`${spark(612, 498, 6)}${spark(712, 486, 5)}${spark(660, 468, 4)}`}
            />
          </g>

          {/* ③ 따뜻한 한 그릇을 건네는 사람 */}
          <g>
            <circle cx="900" cy="496" r="16" />
            <path d="M872 640c0-62 12-102 28-102s28 40 28 102" />
            <path d="M922 566q26 4 44 16" />
            <path d="M964 582h40q-2 20-20 20t-20-20z" />
            <path d="M976 572q5-7 0-14M990 572q5-7 0-14" />
            <circle cx="1046" cy="568" r="12" />
            <path d="M1026 640c0-34 8-52 20-52s20 18 20 52" />
            <path d="M1030 608q-12-4-24-12" />
          </g>

          {/* ④ 어르신을 부축하는 사람 */}
          <g>
            <circle cx="1232" cy="522" r="14" />
            <path d="M1212 640c0-50 6-88 22-88s22 38 22 88" />
            <path d="M1204 596v44M1204 596q0-9 9-9" />
            <circle cx="1298" cy="496" r="16" />
            <path d="M1270 640c0-62 12-102 28-102s28 40 28 102" />
            <path d="M1278 562q-16 4-26 16" />
            <path d={heart(1262, 470, 8)} />
          </g>
        </g>

        {/* 흩어진 작은 마음과 반짝임 */}
        <g className="offart-soft">
          <path d={heart(420, 300, 7)} />
          <path d={heart(1150, 330, 6)} />
          <path d={heart(770, 610, 6)} />
          <path
            d={`${spark(330, 180, 5)}${spark(520, 120, 4)}${spark(1340, 250, 5)}${spark(80, 380, 4)}${spark(1120, 610, 4)}${spark(470, 610, 4)}`}
          />
          {/* 집 — 돌아갈 곳 */}
          <g transform="translate(40 -120)">
            <path d="M84 250l44-36l44 36M94 242v48h68v-48" />
            <path d={heart(128, 268, 8)} />
          </g>
        </g>
      </svg>
      <i className="offcross" />
    </div>
  );
}
