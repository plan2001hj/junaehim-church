"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/* =====================================================================
   스크롤 · 페이지 전환 효과 (사이트 전체 공통)

   마크업에 아래 클래스/속성을 붙이면 자동으로 동작합니다.
   - class="rv"          : 화면에 들어올 때 아래에서 떠오르며 나타남 (지연: style="--d:.1s")
   - data-plx=".3"       : 배경이 스크롤보다 천천히 움직임 (숫자가 클수록 많이 이동)
   - data-fade           : 첫 화면 글자가 스크롤하면 흐려지며 내려감
   - data-expand         : 섹션이 화면에 들어오며 둥근 모서리에서 꽉 차게 펼쳐짐

   효과의 생김새(속도·거리)는 src/styles/motion.css 에서 조정합니다.
   내용이 바뀐 뒤 효과를 다시 걸려면 refreshEffects() 를 부르면 됩니다.
   ===================================================================== */

/** 화면에 새로 그려진 요소에 스크롤 효과를 다시 연결 */
export const refreshEffects = () => window.dispatchEvent(new Event("site:refresh"));

/** 자식들이 차례로 나타나는 묶음 */
const STAGGER = ".bento,.svcards,.dpwrap,.staff,.union,.facts,.agrid,.journey2,.e2list";
/** 사진이 안쪽에서 펼쳐지듯 나타나는 요소 */
const IMAGE_REVEAL = ".bc,.svc,.dpc,.senior>.zoom,.scard2 .scover,.scell .th";
/** 틀 안에서 사진만 살짝 따로 움직이는 요소 */
const INNER_PARALLAX =
  "#app .bcbg,#app .svc>.bg,#app .dpc>.bg,#app .gcard .ph>.pimg,#app .scover>.bg,#app .scell .th>.pimg,#app .jimg>.pimg,#app .a2img>.pimg,#app .e2img>.pimg,#app .f2map>svg";

export default function ScrollEffects() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);
  const zoom = useRef(1);

  // 아주 큰 화면(1600px↑)에서는 전체를 비율대로 키움
  useEffect(() => {
    const fit = () => {
      const W = innerWidth, H = innerHeight;
      const z = W >= 1600 ? Math.max(1, Math.min(W / 1440, H / 800)) : 1;
      zoom.current = z;
      const root = document.documentElement;
      root.style.setProperty("--z", String(z));
      root.style.zoom = z === 1 ? "" : String(z);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const app = document.getElementById("app");
    const progress = document.getElementById("sprog");
    const curtain = document.getElementById("curtain");
    if (!app) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 페이지 이동 시: 커튼이 지나가고 본문이 살짝 떠오름
    if (lastPath.current !== null && lastPath.current !== pathname && !reduce) {
      for (const [el, cls] of [[curtain, "play"], [app, "enter"]] as const) {
        if (!el) continue;
        el.classList.remove(cls);
        void el.offsetWidth;
        el.classList.add(cls);
      }
    }
    lastPath.current = pathname;

    let observer: IntersectionObserver | null = null;
    let plx: HTMLElement[] = [], inner: HTMLElement[] = [], expand: HTMLElement[] = [];
    let fade: HTMLElement | null = null;
    let ticking = false;

    const setupReveal = () => {
      if (reduce || !("IntersectionObserver" in window)) return;
      observer?.disconnect();
      app.querySelectorAll<HTMLElement>(STAGGER).forEach((group) =>
        [...group.children].forEach((child, i) => {
          const el = child as HTMLElement;
          if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", (i % 4) * 0.09 + "s");
        }),
      );
      app.querySelectorAll(IMAGE_REVEAL).forEach((el) => el.classList.add("rvi"));
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add("in");
            observer?.unobserve(el);
            setTimeout(() => el.classList.remove("pre", "in"), 2400);
          }),
        { rootMargin: "0px 0px -8% 0px" },
      );
      app.querySelectorAll(".rv,.rvi").forEach((el) => {
        if (el.classList.contains("pre")) {
          // 이미 대기 중인 요소는 다시 지켜보기만 함
          if (!el.classList.contains("in")) observer?.observe(el);
          return;
        }
        if (el.getBoundingClientRect().top < innerHeight * 0.9) return; // 첫 화면 요소는 그대로 노출
        if (el.parentElement?.closest(".pre")) return;
        el.classList.add("pre");
        observer?.observe(el);
      });
    };

    const frame = () => {
      ticking = false;
      const y = scrollY, h = innerHeight, Z = zoom.current;
      const max = document.documentElement.scrollHeight - h;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      hero?.classList.toggle("covered", y > h * 1.1);
      if (reduce) return;

      for (const el of inner) {
        if (!el.isConnected || !el.parentElement) continue;
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -80 || r.top > h + 80) continue;
        const p = (r.top + r.height / 2 - h / 2) / h;
        el.style.translate = `0 ${((-p * r.height * 0.12) / Z).toFixed(1)}px`;
      }
      for (const el of expand) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > h) continue;
        const k = Math.max(0, Math.min(1, r.top / (h * 0.9)));
        el.style.clipPath = k > 0.002 ? `inset(${((k * 7) / Z).toFixed(2)}vh ${((k * 5) / Z).toFixed(2)}vw round ${(k * 32).toFixed(1)}px)` : "none";
      }
      for (const el of plx) {
        if (!el.isConnected || !el.parentElement) continue;
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -50 || r.top > h + 50) continue;
        const p = (r.top + r.height / 2 - h / 2) / h;
        el.style.transform = `translate3d(0,${((-p * (Number(el.dataset.plx) || 0.3) * h * 0.6) / Z).toFixed(1)}px,0)`;
      }
      if (fade) {
        const k = Math.min(1, y / (h * 0.8));
        fade.style.opacity = String(1 - k * 0.9);
        fade.style.transform = `translate3d(0,${(k * 60).toFixed(1)}px,0)`;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };

    const collect = () => {
      setupReveal();
      plx = [...document.querySelectorAll<HTMLElement>("#app [data-plx]")];
      fade = document.querySelector<HTMLElement>("#app [data-fade]");
      expand = [...document.querySelectorAll<HTMLElement>("#app [data-expand]")];
      inner = reduce ? [] : [...document.querySelectorAll<HTMLElement>(INNER_PARALLAX)];
      inner.forEach((el) => el.classList.add("plxi"));
      onScroll();
    };
    const refresh = () => requestAnimationFrame(collect);

    /* 계속 바뀌는 슬라이드(메인 첫 화면 · 주일 설교 배경)는 화면 밖에 있으면 멈춤(.offscreen — motion.css)
       → 스크롤할 때 화면이 깜빡이거나 버벅이는 것을 줄여 줌 */
    const pauser =
      "IntersectionObserver" in window
        ? new IntersectionObserver((entries) =>
            entries.forEach((e) => e.target.classList.toggle("offscreen", !e.isIntersecting)),
          )
        : null;
    document.querySelectorAll("#app section.sfs").forEach((el) => pauser?.observe(el));
    /* 메인 첫 화면(.hero2)은 화면에 붙어(sticky) 아래 섹션들이 그 위를 덮고 지나가므로,
       완전히 덮인 뒤(스크롤이 화면 높이의 1.1배를 넘으면)에는 멈추고 숨김(.covered — motion.css) */
    const hero = document.querySelector<HTMLElement>("#app .hero2");

    const raf = requestAnimationFrame(collect);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("site:refresh", refresh);
    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      pauser?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("site:refresh", refresh);
    };
  }, [pathname]);

  return (
    <>
      {/* 페이지 전환 커튼 */}
      <div id="curtain" aria-hidden="true">
        <b>주내힘교회</b>
      </div>
    </>
  );
}
