"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Download } from "lucide-react";
import { Button, LoadingState, PageHeader } from "@/components/common/ui";
import {
  ActionBar,
  AIGeneratedReviewTabs,
  DailyReviewForm,
  DailyReviewRightPanel,
  LinkedMistakes,
  NoteUploader,
  ReviewQuestionList
} from "@/components/daily-review/DailyReviewComponents";
import { generateDailyReview, getDailyReview, saveDailyReview, uploadNote } from "@/lib/api";
import type { DailyReview } from "@/lib/types";

export default function DailyReviewPage() {
  const [review, setReview] = useState<DailyReview | null>(null);
  const [generating, setGenerating] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getDailyReview().then(setReview);
  }, []);

  if (!review) return <LoadingState />;

  async function handleGenerate() {
    if (!review) return;
    setGenerating(true);
    const generated = await generateDailyReview(review._id);
    setReview({ ...review, ...generated });
    setGenerating(false);
  }

  async function handleSave() {
    if (!review) return;
    const next = await saveDailyReview({ ...review, status: "draft" });
    setReview(next);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  }

  return (
    <>
      <PageHeader
        title="今日复盘"
        description="记录学习内容，AI 帮你整理重点，生成回顾题，巩固记忆"
        actions={
          <>
            <Button variant="secondary"><CalendarDays className="h-4 w-4" />2024-05-15（周三）</Button>
            <Button variant="secondary">查看历史复盘</Button>
            <Button variant="secondary"><Download className="h-4 w-4" />导出复盘报告</Button>
          </>
        }
      />
      <div className="grid gap-5 xl:grid-cols-[1.4fr,1fr,280px]">
        <div className="grid gap-5 xl:col-span-1">
          <DailyReviewForm review={review} onChange={(patch) => setReview({ ...review, ...patch })} />
          <NoteUploader onUpload={(note) => uploadNote(note)} />
          <LinkedMistakes />
          <ActionBar onSave={handleSave} onGenerate={handleGenerate} generating={generating} />
          {saved && <div className="fixed bottom-24 right-8 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-white shadow-soft">草稿已保存</div>}
        </div>
        <div className="grid gap-5 content-start">
          <AIGeneratedReviewTabs review={review} />
          <ReviewQuestionList review={review} />
        </div>
        <DailyReviewRightPanel />
      </div>
    </>
  );
}
