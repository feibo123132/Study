"use client";

import { useEffect, useState } from "react";
import { LoadingState, PageHeader, SectionCard } from "@/components/common/ui";
import {
  DailyQuoteCard,
  DashboardStats,
  KnowledgeMasteryCard,
  LatestMistakesCard,
  MistakeReasonChart,
  NightlyQuizPreviewCard,
  StudyCalendarCard,
  WeakChapterList
} from "@/components/dashboard/DashboardComponents";
import { getDashboardOverview } from "@/lib/api";
import type { DashboardOverview } from "@/lib/types";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardOverview | null>(null);

  useEffect(() => {
    getDashboardOverview().then(setData);
  }, []);

  if (!data) return <LoadingState />;

  return (
    <>
      <PageHeader title={<>晚上好，医学生 👋</>} description="每一次复盘，都是你离上岸更近一步！" />
      <div className="grid gap-5">
        <DashboardStats data={data.stats} />
        <div className="grid gap-5 xl:grid-cols-[1fr,1.35fr]">
          <KnowledgeMasteryCard data={data.mastery} />
          <WeakChapterList data={data.weakChapters} />
        </div>
        <div className="grid gap-5 xl:grid-cols-[1fr,1fr,1fr]">
          <MistakeReasonChart data={data.mistakeReasons} />
          <LatestMistakesCard data={data.latestMistakes} />
          <NightlyQuizPreviewCard data={data.nightlyQuizPreview} />
        </div>
        <div className="grid gap-5 xl:grid-cols-[1fr,1fr,1fr]">
          <StudyCalendarCard />
          <SectionCard title="近期计划">
            <div className="grid gap-3">
              {["今天 22:00 参加每日小测", "明早复习肺炎并发症", "周末二刷 COPD 错题"].map((item) => (
                <div key={item} className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-ink-700">{item}</div>
              ))}
            </div>
          </SectionCard>
          <DailyQuoteCard />
        </div>
      </div>
    </>
  );
}
