"use client";

import { useState } from "react";
import { Download, Eye, FilePlus2, MoreHorizontal, Plus, Printer, RefreshCw, Trash2 } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Button, ProgressBar, SectionCard, TagBadge } from "@/components/common/ui";
import type { Mistake } from "@/lib/types";
import { statusText } from "@/lib/utils";

export function MistakeFilterBar({ filters, onChange, onReset }: { filters: Record<string, string>; onChange: (patch: Record<string, string>) => void; onReset: () => void }) {
  return (
    <div className="medical-card mb-5 flex flex-wrap items-center gap-3 rounded-2xl p-4">
      <Select value={filters.subjectName} onChange={(value) => onChange({ subjectName: value })} options={["全部科目", "内科学", "生理学", "病理学", "生物化学", "外科学"]} />
      <Select value={filters.chapter} onChange={(value) => onChange({ chapter: value })} options={["全部章节", "呼吸系统疾病", "循环系统疾病", "泌尿系统疾病"]} />
      <Select value={filters.reason} onChange={(value) => onChange({ reason: value })} options={["全部错因", "concept_unclear", "memory_confusion", "careless", "misread_question", "knowledge_gap"]} />
      <Select value={filters.status} onChange={(value) => onChange({ status: value })} options={["全部状态", "unmastered", "need_review", "mastered"]} />
      <input className="h-10 min-w-[260px] flex-1 rounded-xl border border-slate-200 px-3 text-sm" placeholder="搜索题目、考点、笔记..." value={filters.keyword} onChange={(event) => onChange({ keyword: event.target.value })} />
      <Button variant="secondary" onClick={onReset}>重置</Button>
    </div>
  );
}

function Select({ value, options, onChange }: { value: string; options: string[]; onChange: (value: string) => void }) {
  return <select value={value} onChange={(event) => onChange(event.target.value)} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-ink-700">{options.map((item) => <option key={item}>{item}</option>)}</select>;
}

export function MistakeCard({ mistake, onStatusChange, onSimilar }: { mistake: Mistake; onStatusChange: (status: Mistake["masteryStatus"]) => void; onSimilar: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="medical-card rounded-2xl p-5">
      <div className="grid gap-5 lg:grid-cols-[1fr,230px]">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <TagBadge tone="rose">错题</TagBadge>
            <span className="font-bold text-ink-900">{mistake.sourceTitle}</span>
            <span className="text-sm text-ink-500">关于{mistake.knowledgePointName}，错误的是（ ）</span>
          </div>
          <p className="mb-4 text-base font-bold leading-8 text-ink-900">{mistake.stem}</p>
          <div className="grid gap-2 text-sm text-ink-700 md:grid-cols-2">
            {mistake.options.map((option) => <p key={option}>{option}</p>)}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <span>我的答案：<b className="rounded-md bg-rose-50 px-2 py-1 text-rose-600">{mistake.userAnswer}</b></span>
            <span>正确答案：<b className="rounded-md bg-emerald-50 px-2 py-1 text-emerald-700">{mistake.correctAnswer}</b></span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {mistake.tags.map((tag) => <TagBadge key={tag} tone="blue">{tag}</TagBadge>)}
          </div>
          {open && <div className="mt-4 rounded-xl bg-blue-50 p-4 text-sm leading-7 text-brand-700">{mistake.explanation}</div>}
        </div>
        <div className="grid content-between gap-4 text-sm text-ink-600">
          <div className="grid gap-3">
            <p>错因：<TagBadge tone="rose">{reasonText(mistake.mistakeReason)}</TagBadge></p>
            <label className="grid gap-2">掌握状态
              <select value={mistake.masteryStatus} onChange={(event) => onStatusChange(event.target.value as Mistake["masteryStatus"])} className="h-10 rounded-xl border border-slate-200 bg-white px-3 font-semibold">
                <option value="unmastered">未掌握</option>
                <option value="need_review">需重点复习</option>
                <option value="mastered">已掌握</option>
              </select>
            </label>
            <p>错题时间：{mistake.createdAt.slice(0, 10)}</p>
            <p>最后复习：{mistake.lastReviewedAt ? mistake.lastReviewedAt.slice(0, 10) : "未复习"}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" onClick={() => setOpen((value) => !value)}><Eye className="h-4 w-4" />查看解析</Button>
            <Button variant="ghost" onClick={onSimilar}><RefreshCw className="h-4 w-4" />生成同类题</Button>
            <Button variant="ghost"><Plus className="h-4 w-4" />加入小测</Button>
            <Button variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function MistakeAnalyticsPanel({ mistakes }: { mistakes: Mistake[] }) {
  const counts = [
    { name: "未掌握", value: mistakes.filter((item) => item.masteryStatus === "unmastered").length, color: "#ff6b5f" },
    { name: "需重点复习", value: mistakes.filter((item) => item.masteryStatus === "need_review").length, color: "#ffb84d" },
    { name: "已掌握", value: mistakes.filter((item) => item.masteryStatus === "mastered").length, color: "#45c486" }
  ];
  const reasons = [
    ["概念不清", 45, "red"],
    ["记忆混淆", 38, "orange"],
    ["粗心大意", 18, "amber"],
    ["审题错误", 15, "green"],
    ["计算错误", 12, "green"]
  ] as const;
  return (
    <div className="grid gap-4">
      <SectionCard title="错题数据分析">
        <div className="h-44">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={counts} dataKey="value" innerRadius={50} outerRadius={78}>
                {counts.map((item) => <Cell key={item.name} fill={item.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid gap-2">
          {counts.map((item) => <div key={item.name} className="flex justify-between text-sm"><span>{item.name}</span><b>{item.value}</b></div>)}
        </div>
      </SectionCard>
      <SectionCard title="错因分布 TOP5">
        <div className="grid gap-4">
          {reasons.map(([label, value, tone], index) => (
            <div key={label} className="grid grid-cols-[22px,88px,1fr,48px] items-center gap-2 text-sm">
              <span>{index + 1}.</span><span>{label}</span><ProgressBar value={value} tone={tone} /><span>{value}%</span>
            </div>
          ))}
        </div>
      </SectionCard>
      <SectionCard title="高频错题考点 TOP5">
        <ol className="grid gap-3 text-sm text-ink-700">
          {["慢性阻塞性肺疾病（COPD）", "心输出量影响因素", "细胞水肿", "肾病综合征", "糖尿病的分型与诊断"].map((item, index) => <li key={item} className="flex justify-between"><span>{index + 1}. {item}</span><b>{18 - index * 2}</b></li>)}
        </ol>
      </SectionCard>
      <SectionCard title="快捷操作">
        <div className="grid grid-cols-4 gap-2 text-center text-xs text-ink-600">
          {[[FilePlus2, "错题导入"], [Printer, "错题打印"], [Download, "错题备份"], [Trash2, "回收站"]].map(([Icon, label]) => {
            const C = Icon as typeof FilePlus2;
            return <button key={label as string} className="rounded-xl bg-slate-50 p-3"><C className="mx-auto mb-2 h-5 w-5 text-brand-600" />{label as string}</button>;
          })}
        </div>
      </SectionCard>
    </div>
  );
}

export function MistakePagination({ page, total, pageSize, onPage }: { page: number; total: number; pageSize: number; onPage: (page: number) => void }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="medical-card flex flex-wrap items-center gap-3 rounded-2xl p-4 text-sm text-ink-600">
      <span>共 {total} 条</span>
      {Array.from({ length: Math.min(5, pages) }).map((_, index) => (
        <button key={index} onClick={() => onPage(index + 1)} className={page === index + 1 ? "h-9 w-9 rounded-lg bg-brand-600 font-bold text-white" : "h-9 w-9 rounded-lg border border-slate-200 bg-white font-bold"}>{index + 1}</button>
      ))}
      <span className="ml-auto">10条/页</span>
    </div>
  );
}

function reasonText(reason: string) {
  const map: Record<string, string> = {
    concept_unclear: "概念不清",
    memory_confusion: "记忆混淆",
    careless: "粗心大意",
    misread_question: "审题错误",
    calculation_error: "计算错误",
    knowledge_gap: "知识点缺口",
    other: "其他"
  };
  return map[reason] ?? reason;
}
