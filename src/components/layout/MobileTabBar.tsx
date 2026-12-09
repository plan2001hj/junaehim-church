"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { contact } from "@/data/site";
import Modal from "@/components/common/Modal";
import CopyButton from "@/components/common/CopyButton";
import { Eyebrow } from "@/components/common/Heading";

/* 모바일 화면 하단 고정 탭바 — 스타일: src/styles/layout/mobile-tabbar.css */
export default function MobileTabBar() {
  const pathname = usePathname();
  const [giveOpen, setGiveOpen] = useState(false);
  const close = useCallback(() => setGiveOpen(false), []);
  const on = (path: string) => (pathname.startsWith(path) ? "on" : undefined);
  const o = contact.offering;

  return (
    <>
      <nav className="mbar" id="mbar" aria-label="빠른 메뉴">
        <Link href="/worship/" className={on("/worship")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          예배시간
        </Link>
        <Link href="/worship/#location" className={on("/worship")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          오시는 길
        </Link>
        <Link href="/sermon/" className={on("/sermon")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="3" />
            <path d="M10 9.5v5l4.5-2.5z" />
          </svg>
          설교
        </Link>
        <button id="giveBtn" onClick={() => setGiveOpen(true)}>
          {/* 헌금 아이콘 — 두 손으로 귀한 마음(하트)을 받쳐 올려 드리는 모양 + 위로 퍼지는 빛 */}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 13.4s-3.8-2.3-3.8-4.9a2.1 2.1 0 0 1 3.8-1.3 2.1 2.1 0 0 1 3.8 1.3c0 2.6-3.8 4.9-3.8 4.9z" />
            <path d="M2.5 12.5l3.6 1.6c1 .45 1.8 1.25 2.3 2.25L10.6 21H12M21.5 12.5l-3.6 1.6c-1 .45-1.8 1.25-2.3 2.25L13.4 21H12" />
            <path d="M12 2v1.6M6.8 3.6l1 1.2M17.2 3.6l-1 1.2" />
          </svg>
          헌금
        </button>
      </nav>

      {/* 헌금 안내 팝업 */}
      {giveOpen && (
        <Modal onClose={close}>
          <Eyebrow>Offering</Eyebrow>
          <h3 style={{ fontSize: 24, margin: "10px 0 18px" }}>온라인 헌금</h3>
          <p style={{ color: "var(--ink-2)" }}>{o.bank}</p>
          <div className="acct" style={{ margin: "6px 0 4px" }}>
            <b style={{ fontSize: 24 }}>{o.account}</b>
          </div>
          <p style={{ color: "var(--ink-3)", fontSize: 14 }}>예금주 {o.holder}</p>
          <CopyButton className="btn primary" text={o.account} label="계좌번호 복사" style={{ width: "100%", justifyContent: "center", marginTop: 20 }} />
        </Modal>
      )}
    </>
  );
}
