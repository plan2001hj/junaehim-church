/**
 * 페이지 번호: 이전 · 번호(앞뒤 1개, 나머지는 …) · 다음 + (선택) 범위 표시
 * 스타일: src/styles/components/pager.css
 */
export default function Pager({ id, page, pages, onChange, info }: { id: string; page: number; pages: number; onChange: (page: number) => void; info?: string }) {
  const nums: (number | "…")[] = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
    else if (nums[nums.length - 1] !== "…") nums.push("…");
  }

  return (
    <nav className="pager arcpager" id={id} aria-label="페이지">
      {pages >= 2 && (
        <>
          <button disabled={page < 2} aria-label="이전" onClick={() => onChange(page - 1)}>
            ‹
          </button>
          {nums.map((n, k) =>
            n === "…" ? (
              <span className="gap" key={`gap${k}`}>
                …
              </span>
            ) : (
              <button className={n === page ? "on" : undefined} onClick={() => onChange(n)} key={n}>
                {n}
              </button>
            ),
          )}
          <button disabled={page >= pages} aria-label="다음" onClick={() => onChange(page + 1)}>
            ›
          </button>
          {info && <span className="pinfo">{info}</span>}
        </>
      )}
    </nav>
  );
}
