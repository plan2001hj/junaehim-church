# 주내힘교회 홈페이지 (Next.js)

기존 `junaehim-brand.html` 한 파일에 들어 있던 사이트를, 화면은 그대로 두고
**페이지 · 부품(컴포넌트) · 내용(데이터) · 스타일(CSS)** 로 나눠 다시 만든 프로젝트입니다.

---

## 1. 실행 방법

처음 한 번만:

```
npm install
```

작업할 때 (저장하면 브라우저에 바로 반영됩니다):

```
npm run dev
```

→ 브라우저에서 http://localhost:3000

서버에 올릴 파일 만들기:

```
npm run build
```

→ `out/` 폴더가 만들어집니다. 이 폴더 안의 파일을 그대로 호스팅(카페24, 가비아, Netlify 등)에 올리면 됩니다.
만들어진 결과를 내 컴퓨터에서 확인하려면 `npm run start`.

---

## 2. 폴더 구조

```
public/
  images/site/     사진 전체 (파일을 같은 이름으로 덮어쓰면 사진만 교체됩니다)
  images/          로고 · 파비콘
  fonts/           프리텐다드 글꼴

src/
  app/             페이지 (폴더 이름 = 주소)
  components/      페이지를 이루는 부품
  data/            화면에 나오는 글자 · 목록 (내용만 바꿀 때는 여기만)
  styles/          CSS 전체
```

### 페이지 (src/app)

| 주소 | 파일 | 내용 |
| --- | --- | --- |
| `/` | `app/page.tsx` | 메인 |
| `/about/` | `app/about/page.tsx` | 교회 소개 |
| `/worship/` | `app/worship/page.tsx` | 예배 안내 |
| `/sermon/` | `app/sermon/page.tsx` | 설교 |
| `/sermon/설교번호/` | `app/sermon/[id]/page.tsx` | 설교 한 편 보기 |
| `/sermon/series/시리즈이름/` | `app/sermon/series/[id]/page.tsx` | 시리즈 보기 |
| `/ministry/` | `app/ministry/page.tsx` | 교육 · 사역 |
| `/story/` | `app/story/page.tsx` | 교회 이야기 (`?cat=행사` 처럼 분류 선택) |

모든 페이지에 공통으로 붙는 헤더 · 푸터 · 모바일 하단바는 `app/layout.tsx` 에서 한 번만 넣습니다.

각 페이지 파일은 위에서 아래로 **화면에 보이는 순서대로** 섹션이 적혀 있습니다.
예) `app/page.tsx` → 배너 → 환영 카드 → 교회 소개 → 설교 → 오시는 길 → 공동체 → 행사

### 부품 (src/components)

| 폴더 | 내용 |
| --- | --- |
| `layout/` | 헤더(`Header`), 푸터(`Footer`), 모바일 하단바(`MobileTabBar`), 스크롤 효과(`ScrollEffects`) |
| `common/` | 여러 페이지에서 같이 쓰는 것 — 사진(`Photo`), 섹션 제목(`Heading`), 캐러셀, 영상 플레이어, 시리즈 카드, 팝업(`Modal`) 등 |
| `home/` `about/` `sermon/` `ministry/` `story/` | 해당 페이지에서만 쓰는 섹션 |

섹션 부품 파일 맨 위 주석에는 짝이 되는 CSS 파일 위치를, 각 CSS 파일 맨 위에는 짝이 되는 부품 파일 위치를 적어 두었습니다.

### 내용 (src/data)

| 파일 | 내용 |
| --- | --- |
| `site.ts` | 교회 이름, 슬로건, 주소 · 전화 · 계좌, 상단 메뉴 |
| `photos.ts` | 사진 이름표 (`photo="welcome"` 처럼 이름으로 불러 씁니다) |
| `worship.ts` | 예배 시간, 부서 예배, 자주 묻는 질문 |
| `church.ts` | 교회 소개 글, 핵심 가치, 담임목사, 섬기는 사람들 |
| `ministries.ts` | 교육 · 사역 부서 |
| `sermons.ts` | 설교 목록, 시리즈 |
| `stories.ts` | 행사, 교회 이야기 게시물 |

글자나 목록만 바꿀 때는 이 폴더만 고치면 헤더 · 푸터 · 각 페이지에 함께 반영됩니다.

---

## 3. 스타일 (src/styles)

`index.css` 가 아래 파일들을 **순서대로** 불러옵니다. (뒤에 오는 파일이 앞의 것을 덮어쓰므로 순서는 바꾸지 마세요.)

```
base/         모든 곳에 적용되는 기본
  tokens.css        색 · 글꼴 · 폭 변수   ← 색을 바꾸려면 여기부터
  reset.css         body · 제목 · 링크 기본값
  layout.css        본문 폭(.wrap) · 섹션 여백(.sec) · 배경 종류(.paper / .dots)
  fonts.css         글꼴 파일

layout/       헤더 · 푸터 · 모바일 하단바
components/   버튼 · 제목 · 사진 · 히어로 · 플레이어 · 캐러셀 · 카드 · 팝업 …
pages/        페이지별 스타일 (home/ 은 메인의 섹션별로 한 파일씩)
motion.css    스크롤 등장 · 패럴럭스 · 페이지 전환 (움직임 중의 상태가 우선해야 해서 맨 마지막)
```

### 찾는 방법

1. 브라우저에서 고치고 싶은 곳을 **우클릭 → 검사** 하면 클래스 이름이 보입니다. (예: `c2head`)
2. 편집기에서 `src/styles` 폴더를 그 이름으로 **전체 검색**합니다.
3. 클래스 이름은 원본과 같으므로, 원본에서 보던 이름 그대로 찾으면 됩니다.

같은 대상에 대한 규칙은 한자리에 모아 두었고, 화면 크기별 규칙(`@media`)은 바로 아래에 붙어 있습니다.

```css
.c2head {                         /* 기본 */
  display: grid;
  grid-template-columns: 7fr 5fr;
}
@media (max-width: 1000px) {      /* 1000px 이하에서 달라지는 부분 */
  .c2head {
    grid-template-columns: 1fr;
  }
}
```

### 알아 둘 것

- **`html.ty …`, `html.brand …` 로 시작하는 규칙**
  원본은 기본 디자인 위에 "글자 규칙(ty)"과 "브랜드 색(brand)"을 덧칠하는 방식이었습니다.
  화면이 달라지지 않도록 이 덧칠 규칙은 그대로 살려 두었고, 해당 대상 바로 아래에 붙여 놓았습니다.
  같은 속성이 두 번 보이면 **아래쪽(그리고 `!important` 가 붙은 쪽)이 실제로 적용되는 값**입니다.
- **`!important`**
  위와 같은 이유로 남아 있습니다. 값을 고칠 때는 `!important` 가 붙은 줄을 고치면 됩니다.
- **`var(--z)`**
  1600px 이상 큰 모니터에서 화면 전체를 비율대로 키울 때 쓰는 값입니다(보통은 1). 그대로 두면 됩니다.
- **`.tbd`**
  아직 확정되지 않은 임시 내용에 붙여 둔 표시입니다(예: 카카오톡 채널 주소, 주차 안내, 예시 행사).
  내용이 확정되면 해당 줄의 `tbd` 를 지우면 됩니다. 화면에는 모서리 4px 둥글림만 영향을 줍니다.

---

## 4. 자주 하는 수정

| 하고 싶은 일 | 고칠 곳 |
| --- | --- |
| 포인트 색 · 배경색 변경 | `src/styles/base/tokens.css` |
| 메뉴 이름 · 순서 | `src/data/site.ts` 의 `nav` |
| 주소 · 전화 · 계좌 | `src/data/site.ts` 의 `contact` |
| 예배 시간 | `src/data/worship.ts` |
| 사진 교체 | `public/images/site/` 에 같은 파일 이름으로 덮어쓰기 |
| 새 사진 추가 | 파일을 넣고 `src/data/photos.ts` 에 이름 한 줄 추가 |
| 메인 배너 사진 · 순서 | `src/components/home/HomeHero.tsx` 맨 위 `SLIDES` |
| 메인 배너 사진 위치(잘리는 부분) | `src/styles/pages/home/hero.css` 의 `.slides img:nth-child(n)` |
| 설교 추가 | `src/data/sermons.ts` |
| 섹션 순서 바꾸기 | 해당 `src/app/…/page.tsx` 에서 줄 순서 바꾸기 |
| 헤더 · 푸터 모양 | `src/styles/layout/` |

---

## 5. 원본(junaehim-brand.html)과 달라진 점

화면에 보이는 것은 원본과 같습니다. 구조만 아래처럼 바뀌었습니다.

- **주소 방식**: `#about` → `/about/`, `#w-s20261018` → `/sermon/s20261018/`, `#ws-leviticus` → `/sermon/series/leviticus/`, `#story/cat-행사` → `/story/?cat=행사`. 페이지 안 위치 이동은 `/worship/#location` 처럼 씁니다.
- **글꼴 · 사진**: HTML 안에 글자로 박혀 있던 글꼴 파일을 `public/fonts/` 로 꺼냈습니다.
- **빠진 것(방문자에게 보이지 않던 기획 · 검토용 도구)**: 화면 아래 개발 막대, 구성요소 목록 페이지(`#components`), 휴대폰 미리보기, 브랜드 색 전환 버튼, 검토 메모 표시(`.tbd-note` 등), 사용되지 않던 색 테마(cloud / fire)와 쓰이지 않는 CSS.
- **CSS 분량**: 원본 약 4,400개 선언 중 다른 규칙에 덮여 실제로는 적용되지 않던 것과, 어느 화면에도 닿지 않던 것을 걷어 냈습니다.

원본을 이후에 고친 내용은 이 프로젝트에 자동으로 따라오지 않습니다. 앞으로의 수정은 이 프로젝트에서 해 주세요.
