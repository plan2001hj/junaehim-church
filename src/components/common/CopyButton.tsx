"use client";

import { useState, type CSSProperties } from "react";

/** 누르면 text 를 클립보드에 복사하고, 잠깐 "복사됨"으로 바뀌는 버튼 */
export default function CopyButton({
  text,
  label,
  className,
  style,
}: {
  text: string;
  label: string;
  className?: string;
  style?: CSSProperties;
}) {
  const [message, setMessage] = useState<string | null>(null);

  const copy = () => {
    const done = (ok: boolean) => {
      setMessage(ok ? "복사됨" : "길게 눌러 복사");
      setTimeout(() => setMessage(null), 1600);
    };
    try {
      navigator.clipboard.writeText(text).then(() => done(true), () => done(false));
    } catch {
      done(false);
    }
  };

  return (
    <button className={className} style={style} onClick={copy}>
      {message ?? label}
    </button>
  );
}
