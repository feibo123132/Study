"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, FileStack, Plus } from "lucide-react";
import { Button, LoadingState, PageHeader, TagBadge } from "@/components/common/ui";
import { MistakeAnalyticsPanel, MistakeCard, MistakeFilterBar, MistakePagination } from "@/components/mistakes/MistakeComponents";
import { generateSimilarQuestion, listMistakes, saveMistake } from "@/lib/api";
import type { Mistake } from "@/lib/types";
import { statusText } from "@/lib/utils";

const initialFilters = { subjectName: "全部科目", chapter: "全部章节", reason: "全部错因", status: "全部状态", keyword: "" };

export default function MistakesPage() {
  const [items, setItems] = useState<Mistake[] | null>(null);
  const [filters, setFilters] = useState(initialFilters);
  const [tab, setTab] = useState("全部错题");
  const [page, setPage] = useState(1);
  const [similar, setSimilar] = useState<string>("");

  useEffect(() => {
    listMistakes(filters).then((result) => setItems(result.items as Mistake[]));
  }, [filters]);

  const filtered = useMemo(() => {
    const base = items ?? [];
    if (tab === "未掌握") return base.filter((item) => item.masteryStatus === "unmastered");
    if (tab === "需重点复习") return base.filter((item) => item.masteryStatus === "need_review");
    if (tab === "已掌握") return base.filter((item) => item.masteryStatus === "mastered");
    return base;
  }, [items, tab]);

  const pageItems = filtered.slice((page - 1) * 10, page * 10);

  async function handleStatusChange(item: Mistake, masteryStatus: Mistake["masteryStatus"]) {
    setItems((prev) => prev?.map((row) => row._id === item._id ? { ...row, masteryStatus } : row) ?? null);
    await saveMistake({ _id: item._id, masteryStatus });
  }

  if (!items) return <LoadingState />;

  return (
    <>
      <PageHeader
        title="动态错题本"
        description="错题不是终点，搞懂才是进步的开始"
        actions={<><Button variant="secondary"><Download className="h-4 w-4" />错题导出</Button><Button variant="secondary"><FileStack className="h-4 w-4" />批量管理</Button><Button><Plus className="h-4 w-4" />添加错题</Button></>}
      />
      <MistakeFilterBar filters={filters} onChange={(patch) => { setFilters({ ...filters, ...patch }); setPage(1); }} onReset={() => setFilters(initialFilters)} />
      {similar && <div className="mb-5 rounded-2xl border border-brand-100 bg-blue-50 p-4 text-sm leading-7 text-brand-700">{similar}</div>}
      <div className="grid gap-5 xl:grid-cols-[1fr,340px]">
        <div className="grid gap-4">
          <div className="medical-card flex flex-wrap gap-3 rounded-2xl p-4">
            {["全部错题", "未掌握", "需重点复习", "已掌握"].map((item) => <button key={item} onClick={() => setTab(item)} className={tab === item ? "rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold text-white" : "rounded-xl px-4 py-2 text-sm font-bold text-ink-500 hover:bg-slate-100"}>{item}</button>)}
            <TagBadge tone="slate">当前 {filtered.length} 道</TagBadge>
          </div>
          {pageItems.map((item) => (
            <MistakeCard
              key={item._id}
              mistake={item}
              onStatusChange={(status) => handleStatusChange(item, status)}
              onSimilar={async () => {
                const question = await generateSimilarQuestion(item._id);
                setSimilar(`${question.stem} 答案：${question.correctAnswer}。${question.explanation}`);
              }}
            />
          ))}
          <MistakePagination page={page} total={filtered.length} pageSize={10} onPage={setPage} />
        </div>
        <MistakeAnalyticsPanel mistakes={items} />
      </div>
    </>
  );
}
