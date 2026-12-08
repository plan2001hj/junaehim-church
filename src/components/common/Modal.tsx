"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** 화면 가운데(모바일은 아래)에서 뜨는 팝업. 바깥·✕·Esc 로 닫힙니다. */
export default function Modal({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div className="modal" id="modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mbox" role="dialog" aria-modal="true" id="mbox">
        <button className="x" id="mclose" aria-label="닫기" ref={closeRef} onClick={onClose}>
          ✕
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
