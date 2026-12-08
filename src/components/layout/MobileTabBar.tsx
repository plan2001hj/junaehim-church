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
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="8" width="18" height="13" rx="2" />
            <path d="M3 12h18M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z" />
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
