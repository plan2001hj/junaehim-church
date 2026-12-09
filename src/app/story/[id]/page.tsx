import Link from "next/link";
import { notFound } from "next/navigation";
import { catLabel, catPhoto, eventId, events, findEvent, findStory, stories, storyHref } from "@/data/stories";
import { Photo } from "@/components/common/Photo";

/* ---------------------------------------------------------------------
   주내힘 이야기 · 상세 페이지 ( /story/p12/ = 게시물, /story/e1/ = 행사 )
   스타일: src/styles/pages/story.css 맨 아래 "상세 페이지 (sd)"
   - 지금은 본문·첨부 파일·영상이 등록되어 있지 않아, 자리만 잡아 둔 안내 문구가 보입니다.
     실제 글을 연결하면 아래 "본문 자리"에 내용이 들어가면 됩니다.
   --------------------------------------------------------------------- */

export const dynamicParams = false;
export const generateStaticParams = () => [...stories.map((s) => ({ id: s.id })), ...events.map((e) => ({ id: eventId(e) }))];

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const title = findStory(id)?.title ?? findEvent(id)?.title ?? "주내힘 이야기";
  return { title: `${title} | 주내힘교회` };
}

const WEEK = ["주일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

/** 목록으로 돌아가기 · 이전/다음 글 */
function Foot({ cat, prev, next }: { cat: string; prev?: { href: string; title: string } | null; next?: { href: string; title: string } | null }) {
  return (
    <>
      {(prev || next) && (
        <nav className="sd-nav" aria-label="이전 · 다음 글">
          {next ? (
            <Link href={next.href}>
              <small>다음 글</small>
              <b>{next.title}</b>
            </Link>
          ) : (
            <span />
          )}
          {prev ? (
            <Link href={prev.href}>
              <small>이전 글</small>
              <b>{prev.title}</b>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
      <div className="sd-back">
        <Link className="btn primary" href={`/story/?cat=${encodeURIComponent(cat)}`}>
          <i>←</i> {catLabel(cat)} 목록
        </Link>
        <Link className="tlink dark" href="/story/">
          전체 보기 <i>→</i>
        </Link>
      </div>
    </>
  );
}

export default async function StoryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = findEvent(id);
  const post = findStory(id);
  if (!event && !post) notFound();

  /* ---------- 행사 ---------- */
  if (event) {
    const d = new Date(event.date + "T00:00:00Z");
    const when = `${d.getUTCFullYear()}년 ${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 ${WEEK[d.getUTCDay()]}`;
    const i = events.indexOf(event);
    const other = (e?: (typeof events)[number]) => (e ? { href: `/story/${eventId(e)}/`, title: e.title } : null);
    return (
      <>
        <section className="sd-hero">
          {/* 배너 뒤 연한 사진 — 행사 사진 (진하기: story.css 의 .sd-bg opacity) */}
          <div className="sd-bg" aria-hidden="true">
            <Photo name={event.photo} />
          </div>
          <div className="wrap">
            <Link className="sd-crumb" href="/story/?cat=행사">
              주내힘 이야기 <i>/</i> 행사
            </Link>
            <h1>{event.title}</h1>
            <p className="sd-meta">
              <span>{when}</span>
              <span>{event.audience}</span>
              {event.sample && <em>예시</em>}
            </p>
          </div>
        </section>
        <section className="paper sd">
          <div className="wrap sd-in">
            <div className="sd-photo">
              <Photo name={event.photo} />
            </div>
            <dl className="sd-info">
              {(
                [
                  ["일시", `${when} · ${event.time}`],
                  ["장소", event.place],
                  ["대상", event.audience],
                  ["신청", event.signup],
                ] as const
              ).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            {/* 본문 자리 */}
            <div className="sd-body">
              <p className="sd-note">행사 안내 글은 관리자에서 등록하면 이곳에 표시됩니다.</p>
            </div>
            <Foot cat="행사" prev={other(events[i - 1])} next={other(events[i + 1])} />
          </div>
        </section>
      </>
    );
  }

  /* ---------- 게시물 (교회소식 · 교육·특강 영상 · 자료실) ---------- */
  const st = post!;
  const [y, m] = st.date.split("-");
  const list = stories.filter((x) => x.category === st.category);
  const i = list.indexOf(st);
  const link = (x?: (typeof stories)[number]) => (x ? { href: storyHref(x), title: x.title } : null);
  const isVideo = st.category === "교육 및 특강 영상";
  const isFile = st.category === "서식 및 자료";
  return (
    <>
      <section className="sd-hero">
        {/* 배너 뒤 연한 사진 — 분류별 사진 (data/stories.ts 의 catPhoto) */}
        <div className="sd-bg" aria-hidden="true">
          <Photo name={catPhoto[st.category] ?? "notes"} />
        </div>
        <div className="wrap">
          <Link className="sd-crumb" href={`/story/?cat=${encodeURIComponent(st.category)}`}>
            주내힘 이야기 <i>/</i> {catLabel(st.category)}
          </Link>
          <h1>{st.title}</h1>
          <p className="sd-meta">
            <span>
              {y}년 {+m}월
            </span>
            <span>주내힘교회</span>
            {st.sample && <em>예시</em>}
          </p>
        </div>
      </section>
      <section className="paper sd">
        <div className="wrap sd-in">
          {isVideo ? (
            /* 영상 자리 — 유튜브 주소가 등록되면 이 자리에 영상이 들어갑니다 */
            <div className="sd-photo video">
              <Photo name={catPhoto[st.category] ?? "notes"} />
              <span className="sd-play" aria-hidden="true" />
              <span className="sd-ph-note">영상 등록 예정</span>
            </div>
          ) : (
            !isFile && (
              <div className="sd-photo">
                <Photo name={catPhoto[st.category] ?? "notes"} />
              </div>
            )
          )}
          {/* 본문 자리 */}
          <div className="sd-body">
            <p className="sd-note">
              {isVideo ? "영상 소개 글은" : isFile ? "자료 설명은" : "본문은"} 관리자에서 등록하면 이곳에 표시됩니다.
            </p>
          </div>
          {isFile && (
            /* 첨부 파일 자리 */
            <div className="sd-file">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3.500h7l4 4V20a.5.5 0 0 1-.5.500h-10A.5.5 0 0 1 7 20z" />
                <path d="M14 3.500v4h4M10 12.500h5M10 16h5" />
              </svg>
              <span>
                <small>첨부 파일</small>
                <b>{st.title}</b>
              </span>
              <span className="sd-file-btn">파일 등록 예정</span>
            </div>
          )}
          <Foot cat={st.category} prev={link(list[i + 1])} next={link(list[i - 1])} />
        </div>
      </section>
    </>
  );
}
