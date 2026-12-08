import type { ReactNode } from "react";
import type { PhotoName } from "@/data/photos";
import { Photo } from "./Photo";

/**
 * 하위 페이지 맨 위 큰 배너 (교회 소개 · 예배 안내)
 * 화면 전체 높이 사진 + 좌측 하단 제목. 제목의 둘째 줄은 강조색으로 표시됩니다.
 * 스타일: src/styles/components/hero.css
 */
export default function VisualHero({
  className = "",
  photo,
  label,
  line1,
  line2,
  desc,
  scrollCue = false,
}: {
  /** 추가 클래스 (예: "whero") */
  className?: string;
  photo: PhotoName;
  /** 제목 위 영문 라벨 */
  label: string;
  line1: string;
  line2: string;
  desc: ReactNode;
  /** 아래로 스크롤 안내 표시 */
  scrollCue?: boolean;
}) {
  return (
    <section className={`vhero fs ${className}`.trim()}>
      <div className="bg" data-plx=".35" aria-hidden="true">
        <Photo name={photo} />
      </div>
      <div className="shade" aria-hidden="true" />
      <div className="wrap" data-fade="">
        <div className="slogan">{label}</div>
        <h1>
          <span className="ln">
            <span>{line1}</span>
          </span>
          <span className="ln">
            <span>
              <em>{line2}</em>
            </span>
          </span>
        </h1>
        <p>{desc}</p>
      </div>
      {scrollCue && <span className="scrollcue" aria-hidden="true" />}
    </section>
  );
}
