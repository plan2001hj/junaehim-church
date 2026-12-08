import { notFound } from "next/navigation";
import { findSermon, sermons, seriesOf } from "@/data/sermons";
import WatchView from "@/components/sermon/WatchView";

/* 설교 상세 페이지 ( /sermon/설교id/ ) */

export const dynamicParams = false;
export const generateStaticParams = () => sermons.map((s) => ({ id: s.id }));

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const sermon = findSermon((await params).id);
  return { title: `${sermon?.title ?? "설교"} | 주내힘교회` };
}

export default async function SermonWatchPage({ params }: { params: Promise<{ id: string }> }) {
  const sermon = findSermon((await params).id);
  if (!sermon) notFound();
  return <WatchView sermon={sermon} series={seriesOf(sermon)} />;
}
