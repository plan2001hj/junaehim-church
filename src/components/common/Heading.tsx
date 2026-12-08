import Link from "next/link";
import type { ReactNode } from "react";

/** 섹션 위 작은 영문 라벨 (예: "Join us this Sunday") */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}

/** 섹션 제목 안쪽 감싸개 — 스크롤 시 제목이 아래에서 올라오는 효과에 필요합니다 */
export function Mk({ children }: { children: ReactNode }) {
  return (
    <span className="mk">
      <span>{children}</span>
    </span>
  );
}

/** "전체 보기 →" 링크 */
export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="more" href={href}>
      {children} <i>→</i>
    </Link>
  );
}

/** 섹션 머리말: 영문 라벨 + 제목 + (선택) 설명 */
export function SectionHead({ eyebrow, title, desc }: { eyebrow: string; title: ReactNode; desc?: string }) {
  return (
    <div className="sec-head rv">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>
          <Mk>{title}</Mk>
        </h2>
        {desc && <p>{desc}</p>}
      </div>
    </div>
  );
}
