import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileTabBar from "@/components/layout/MobileTabBar";
import ScrollEffects from "@/components/layout/ScrollEffects";
import { asset } from "@/data/photos";
import "@/styles/index.css";

export const metadata: Metadata = {
  title: "주내힘교회",
  description: "쉼과 여유, 따뜻함과 꿈이 있는 교회 — 주내힘교회",
  // 구글·네이버 등 검색에 나오지 않게 합니다. 정식으로 공개할 때 이 줄을 지우고 다시 올리세요.
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: asset("/images/favicon.ico"), sizes: "any" },
      { url: asset("/images/favicon-32.png"), type: "image/png", sizes: "32x32" },
      { url: asset("/images/favicon-192.png"), type: "image/png", sizes: "192x192" },
    ],
    apple: asset("/images/apple-touch-icon.png"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/* 모든 페이지 공통 틀: 헤더 → 본문(#app) → 푸터 → 모바일 탭바 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // ty = 글꼴(프리텐다드) 레이어, brand = 브랜드 컬러 레이어. CSS 가 이 두 클래스를 기준으로 작성되어 있으니 지우지 마세요.
    <html lang="ko" className="ty brand" data-pc="uni" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@500;700&display=swap" />
      </head>
      {/* 브라우저 확장 프로그램이 body 에 속성(예: ap-style)을 붙여도 hydration 오류가 나지 않게 — body 태그 자체의 속성 차이만 무시 */}
      <body suppressHydrationWarning>
        <Header />
        <ScrollEffects />
        <main id="app">{children}</main>
        <Footer />
        <MobileTabBar />
      </body>
    </html>
  );
}
