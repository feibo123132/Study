"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { EmptyState, LoadingState, PageHeader, ProgressBar, SectionCard, TagBadge } from "@/components/common/ui";
import { listKnowledgePoints } from "@/lib/api";
import type { KnowledgePoint } from "@/lib/types";

export default function KnowledgePage() {
  const [items, setItems] = useState<KnowledgePoint[] | null>(null);
  const [keyword, setKeyword] = useState("");
  const [subjectName, setSubjectName] = useState("全部科目");

  useEffect(() => {
    listKnowledgePoints({ keyword, subjectName }).then(setItems);
  }, [keyword, subjectName]);

  const groups = useMemo(() => {
    return (items ?? []).reduce<Record<string, KnowledgePoint[]>>((acc, item) => {
      acc[item.subjectName] = [...(acc[item.subjectName] ?? []), item];
      return acc;
    }, {});
  }, [items]);

  if (!items) return <LoadingState />;

  return (
    <>
      <PageHeader title="知识点库" description="按科目、章节和掌握状态管理西综知识点" />
      <div className="mb-5 flex flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <select value={subjectName} onChange={(event) => setSubjectName(event.target.value)} className="h-10 rounded-xl border border-slate-200 px-3"><option>全部科目</option><option>内科学</option><option>生理学</option><option>病理学</option><option>生物化学</option><option>外科学</option></select>
        <div className="flex h-10 flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3"><Search className="h-4 w-4 text-ink-500" /><input className="flex-1 outline-none" placeholder="搜索知识点" value={keyword} onChange={(event) => setKeyword(event.target.value)} /></div>
      </div>
      <div className="grid gap-5">
        {Object.keys(groups).length === 0 && <EmptyState title="暂无知识点" description="切换筛选条件或先完成一次复盘。" />}
        {Object.entries(groups).map(([subject, rows]) => (
          <SectionCard key={subject} title={subject}>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {rows.map((item) => (
                <div key={item._id} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="mb-3 flex items-center justify-between gap-3"><h3 className="font-bold text-ink-900">{item.name}</h3><TagBadge tone={tone(item.masteryLevel)}>{masteryText(item.masteryLevel)}</TagBadge></div>
                  <p className="min-h-14 text-sm leading-6 text-ink-500">{item.description}</p>
                  <div className="mt-4"><ProgressBar value={item.masteryLevel === "mastered" ? 95 : item.masteryLevel === "basic" ? 66 : item.masteryLevel === "weak" ? 34 : 12} /></div>
                  <p className="mt-3 text-xs text-ink-500">{item.chapterName} · 错题 {item.mistakeCount} 道 · 复习 {item.reviewCount} 次</p>
                </div>
              ))}
            </div>
          </SectionCard>
        ))}
      </div>
    </>
  );
}

function masteryText(level: string) {
  return { unknown: "未知", weak: "未掌握", basic: "初步掌握", mastered: "已掌握" }[level] ?? level;
}

function tone(level: string) {
  if (level === "mastered") return "green";
  if (level === "basic") return "blue";
  if (level === "weak") return "orange";
  return "slate";
}
