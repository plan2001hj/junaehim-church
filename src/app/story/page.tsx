import { Suspense } from "react";
import { Eyebrow } from "@/components/common/Heading";
import { Photo } from "@/components/common/Photo";
import Connect from "@/components/common/Connect";
import StoryBoard from "@/components/story/StoryBoard";

export const metadata = { title: "주내힘 이야기 | 주내힘교회" };

/* 주내힘 이야기 페이지 ( /story/ ) — 스타일: src/styles/pages/story.css */
export default function StoryPage() {
  return (
    <>
      <section className="phero fs story-hero" data-bg="STORY">
        <div className="plx" data-plx=".35" aria-hidden="true">
          <Photo name="window" />
        </div>
        <div className="shade2" aria-hidden="true" />
        <div className="wrap" data-fade="">
          <Eyebrow>Story</Eyebrow>
          <h1>
            함께 써 내려가는
            <br />
            <em>주내힘의 이야기</em>
          </h1>
          <p>소식·행사·영상·자료를 나눕니다.</p>
        </div>
        <span className="scrollcue" aria-hidden="true" />
      </section>

      <Suspense>
        <StoryBoard />
      </Suspense>

      <Connect photo="mb3" still />
    </>
  );
}
