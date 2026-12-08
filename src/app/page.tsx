import HomeHero from "@/components/home/HomeHero";
import WelcomeBento from "@/components/home/WelcomeBento";
import AboutSummary from "@/components/home/AboutSummary";
import SermonFull from "@/components/home/SermonFull";
import LocationBand from "@/components/home/LocationBand";
import CommunityJourney from "@/components/home/CommunityJourney";
import EventShowcase from "@/components/home/EventShowcase";

/* 메인 페이지 ( / ) — 섹션 순서를 바꾸려면 아래 줄 순서만 바꾸면 됩니다 */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WelcomeBento />
      <AboutSummary />
      <SermonFull />
      <LocationBand />
      <CommunityJourney />
      <EventShowcase />
    </>
  );
}
