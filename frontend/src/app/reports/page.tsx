"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { Button, LoadingState, PageHeader } from "@/components/common/ui";
import { AchievementCards, AIAdviceCard, DonutCard, MistakeTrendChart, ReportStatCards, StudyHeatmap, SubjectRadarChart, WeakChapterRanking } from "@/components/reports/ReportComponents";
import { getReportSummary } from "@/lib/api";
import type { ReportSummary } from "@/lib/types";

export default function ReportsPage() {
  const [data, setData] = useState<ReportSummary | null>(null);
  const [range, setRange] = useState("本月");

  useEffect(() => {
    getReportSummary({ range }).then(setData);
  }, [range]);

  if (!data) return <LoadingState />;

  return (
    <>
      <PageHeader
        title="学习报告"
        description="多维度分析你的学习情况，精准定位薄弱点，科学提升"
        actions={<><div className="flex rounded-xl border border-slate-200 bg-white p-1">{["本周", "本月", "近3个月", "自定义"].map((item) => <button key={item} onClick={() => setRange(item)} className={range === item ? "rounded-lg bg-blue-50 px-4 py-2 text-sm font-bold text-brand-700" : "px-4 py-2 text-sm font-semibold text-ink-500"}>{item}</button>)}</div><Button variant="secondary">2024-04-15 ~ 2024-05-15</Button><Button variant="secondary"><Download className="h-4 w-4" />导出报告</Button></>}
      />
      <div className="grid gap-5">
        <ReportStatCards stats={data.stats} />
        <div className="grid gap-5 xl:grid-cols-[1fr,1.35fr]">
          <SubjectRadarChart data={data.subjectMastery} />
          <MistakeTrendChart data={data.mistakeTrend} />
        </div>
        <div className="grid gap-5 xl:grid-cols-3">
          <DonutCard title="高频错因分布" data={data.reasonDistribution} center="共 312 道错题" />
          <WeakChapterRanking data={data.weakChapters} />
          <DonutCard title="知识点掌握状态" data={data.knowledgeStatus} center="共 672 个知识点" />
        </div>
        <div className="grid gap-5 xl:grid-cols-[1fr,1fr]">
          <StudyHeatmap data={data.heatmap} />
          <div className="grid gap-5">
            <AchievementCards data={data.achievements} />
            <AIAdviceCard data={data.aiAdvice} />
          </div>
        </div>
      </div>
    </>
  );
}
