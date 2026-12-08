"use client";

import { useState } from "react";
import { Eyebrow, Mk } from "@/components/common/Heading";
import { Photo } from "@/components/common/Photo";

/* 교회 소개 · 소개 영상 (재생 버튼을 누르면 플레이어가 나타남) — 스타일: src/styles/pages/about.css */
export default function IntroVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className={playing ? "ivid playing" : "ivid"} id="video" data-expand="">
      <div className="bg" data-plx=".3" aria-hidden="true">
        <Photo name="two" />
      </div>
      <div className="shade" aria-hidden="true" />

      <div className="ivin rv">
        <Eyebrow>Church film</Eyebrow>
        <h2>
          <Mk>
            두 청년과 시작된
            <br />
            <em>25년 이야기</em>
          </Mk>
        </h2>
        <button className="bigplay" aria-label="교회 소개 영상 재생" onClick={() => setPlaying(true)}>
          <span />
        </button>
        <p>마포에서 약수동까지, 영상으로 만나보세요.</p>
      </div>

      {/* 실제 소개 영상이 준비되면 이 자리를 유튜브 iframe 으로 교체 */}
      <div className="ivplayer" aria-hidden="true">
        <div className="yt">
          <div className="bg">
            <Photo name="two" />
          </div>
          <div className="yttop">
            <b>주내힘교회 소개 영상</b>
          </div>
          <div className="eq">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="ytbar">
            <div className="ytprog">
              <i />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
