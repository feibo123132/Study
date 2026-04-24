"use client";

import Link from "next/link";
import { CalendarDays, Clock3, FileCheck2, FilePenLine, ListChecks, NotebookTabs } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Button, ProgressBar, SectionCard, StatCard, TagBadge } from "@/components/common/ui";
import type { DashboardOverview } from "@/lib/types";

export function DashboardStats({ data }: { data: DashboardOverview["stats"] }) {
  return (
    <div className="grid gap-4 xl:grid-cols-5 md:grid-cols-2">
      <StatCard label="今日复盘" value={data.reviewStatus} sub="坚持就是胜利" icon={<FileCheck2 className="h-7 w-7" />} tone="blue" />
      <StatCard label="今日新增错题" value={<>{data.newMistakes} <span className="text-base">道</span></>} sub="较昨日 ↓ 2" icon={<NotebookTabs className="h-7 w-7" />} tone="green" />
      <StatCard label="今晚待测题" value={<>{data.pendingQuizQuestions} <span className="text-base">道</span></>} sub="22:00 准时开始" icon={<FilePenLine className="h-7 w-7" />} tone="purple" />
      <StatCard label="今日学习时长" value={<>{data.studyHours} <span className="text-base">小时</span></>} sub="目标 6 小时" icon={<Clock3 className="h-7 w-7" />} tone="orange" />
      <StatCard label="连续学习天数" value={<>{data.streakDays} <span className="text-base">天</span></>} sub="继续加油" icon={<CalendarDays className="h-7 w-7" />} tone="rose" />
    </div>
  );
}

export function KnowledgeMasteryCard({ data }: { data: DashboardOverview["mastery"] }) {
  return (
    <SectionCard
      title="知识点掌握情况（按科目）"
      action={<Button variant="secondary" className="h-9 px-3">查看详情</Button>}
      className="min-h-[310px]"
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {["生理学", "生物化学", "病理学", "内科学", "外科学"].map((item) => (
          <button key={item} className={item === "内科学" ? "rounded-xl bg-blue-50 px-4 py-2 text-sm font-bold text-brand-700 ring-1 ring-brand-100" : "rounded-xl bg-slate-50 px-4 py-2 text-sm font-semibold text-ink-500"}>
            {item}
          </button>
        ))}
      </div>
      <div className="grid items-center gap-4 md:grid-cols-[220px,1fr]">
        <div className="h-48">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" innerRadius={58} outerRadius={86} paddingAngle={2}>
                {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid gap-4">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-ink-700">
                <span className="h-3 w-3 rounded-full" style={{ background: item.color }} />
                {item.name}
              </span>
              <span className="font-bold text-ink-900">{item.value}% <span className="font-normal text-ink-500">({item.count})</span></span>
            </div>
          ))}
          <p className="border-t border-slate-100 pt-4 text-sm text-ink-500">内科学知识点总数：200 个</p>
        </div>
      </div>
    </SectionCard>
  );
}

export function WeakChapterList({ data }: { data: DashboardOverview["weakChapters"] }) {
  return (
    <SectionCard title="本周薄弱章节 TOP5" action={<Link href="/reports" className="text-sm font-bold text-brand-600">查看全部</Link>}>
      <div className="grid gap-4">
        {data.map((item, index) => (
          <div key={item.chapter} className="grid grid-cols-[28px,1fr,220px,72px] items-center gap-4 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
            <span className="font-semibold text-ink-700">{index + 1}.</span>
            <div>
              <p className="font-bold text-ink-900">{item.chapter}</p>
              <p className="text-sm text-ink-500">{item.subject}</p>
            </div>
            <ProgressBar value={item.accuracy} tone={item.accuracy < 50 ? "red" : item.accuracy < 60 ? "orange" : "green"} />
            <span className="text-sm font-bold text-ink-700">正确率 {item.accuracy}%</span>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export function MistakeReasonChart({ data }: { data: DashboardOverview["mistakeReasons"] }) {
  return (
    <SectionCard title="错因分布（本周）">
      <div className="grid items-center gap-4 md:grid-cols-[190px,1fr]">
        <div className="h-44">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" innerRadius={52} outerRadius={80}>
                {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid gap-3">
          {data.map((item) => (
            <div key={item.name} className="flex justify-between text-sm">
              <span className="flex items-center gap-2 text-ink-700"><span className="h-3 w-3 rounded-full" style={{ background: item.color }} />{item.name}</span>
              <span className="font-bold text-ink-900">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-orange-50 px-4 py-3 text-sm text-orange-700">概念不清占比最高，建议加强基础概念理解。</div>
    </SectionCard>
  );
}

export function LatestMistakesCard({ data }: { data: DashboardOverview["latestMistakes"] }) {
  return (
    <SectionCard title="最新错题" action={<Link href="/mistakes" className="text-sm font-bold text-brand-600">查看全部</Link>}>
      <div className="grid gap-4">
        {data.map((item) => (
          <div key={item._id} className="grid gap-2 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
            <div className="flex items-center gap-2">
              <TagBadge tone={item.subjectName === "内科学" ? "rose" : item.subjectName === "生理学" ? "purple" : "green"}>{item.subjectName}</TagBadge>
              <p className="truncate font-semibold text-ink-900">{item.stem}</p>
            </div>
            <div className="flex items-center justify-between text-sm text-ink-500">
              <span>错因：{reasonText(item.mistakeReason)}</span>
              <span>{item.createdAt.slice(0, 10)}</span>
            </div>
          </div>
        ))}
      </div>
      <Link href="/mistakes" className="mt-5 flex h-10 items-center justify-center rounded-xl border border-slate-200 text-sm font-bold text-brand-600">进入错题本</Link>
    </SectionCard>
  );
}

export function NightlyQuizPreviewCard({ data }: { data: DashboardOverview["nightlyQuizPreview"] }) {
  return (
    <SectionCard title="今晚 22:00 小测预告">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#16346d] to-[#1c2751] p-5 text-white">
        <p className="mb-4 font-bold">本次小测重点</p>
        <ul className="grid gap-2 text-sm">
          {data.focus.map((item) => <li key={item} className="flex items-center gap-2"><ListChecks className="h-4 w-4 text-emerald-300" />{item}</li>)}
        </ul>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
        <div className="rounded-xl bg-slate-50 p-3">预计 {data.totalQuestions} 题</div>
        <div className="rounded-xl bg-slate-50 p-3">预计 {data.estimatedMinutes} 分钟</div>
        <div className="rounded-xl bg-slate-50 p-3">{data.type}</div>
      </div>
      <Link href="/nightly-quiz" className="mt-4 flex h-10 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold text-white">查看详情</Link>
    </SectionCard>
  );
}

export function StudyCalendarCard() {
  const days = Array.from({ length: 35 }).map((_, index) => index + 1);
  return (
    <SectionCard title="学习日历">
      <div className="grid grid-cols-7 gap-2 text-center text-sm">
        {["日", "一", "二", "三", "四", "五", "六"].map((day) => <span key={day} className="text-xs font-bold text-ink-500">{day}</span>)}
        {days.map((day) => (
          <span key={day} className={day % 5 === 0 ? "rounded-lg bg-brand-600 py-2 font-bold text-white" : day % 3 === 0 ? "rounded-lg bg-blue-100 py-2 text-brand-700" : "rounded-lg bg-slate-50 py-2 text-ink-500"}>
            {day <= 31 ? day : ""}
          </span>
        ))}
      </div>
    </SectionCard>
  );
}

export function DailyQuoteCard() {
  return (
    <SectionCard title="每日一句">
      <blockquote className="text-lg font-bold leading-9 text-ink-900">你现在的努力，是为了将来有更多选择的权利。</blockquote>
      <p className="mt-4 text-right text-sm text-ink-500">你未来的自己</p>
    </SectionCard>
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
