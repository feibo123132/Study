"use client";

import { Award, BookCheck, CalendarDays, CheckCircle2, Clock3, Flame, Star } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { ProgressBar, SectionCard, StatCard } from "@/components/common/ui";
import type { ReportSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ReportStatCards({ stats }: { stats: ReportSummary["stats"] }) {
  const icons = [Clock3, CalendarDays, BookCheck, CheckCircle2, Award, Flame];
  return (
    <div className="grid gap-4 xl:grid-cols-6 md:grid-cols-3">
      {stats.map((item, index) => {
        const Icon = icons[index] ?? Star;
        return <StatCard key={item.label} label={item.label} value={item.value} sub={item.sub} tone={item.tone as any} icon={<Icon className="h-6 w-6" />} />;
      })}
    </div>
  );
}

export function SubjectRadarChart({ data }: { data: ReportSummary["subjectMastery"] }) {
  return (
    <SectionCard title="科目掌握情况">
      <div className="grid gap-4 lg:grid-cols-[1fr,230px]">
        <div className="h-72">
          <ResponsiveContainer>
            <RadarChart data={data}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar name="你的掌握率" dataKey="mastery" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.22} />
              <Radar name="本月平均" dataKey="average" stroke="#8aa4d6" fill="#8aa4d6" fillOpacity={0.08} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid content-center gap-4">
          {data.map((item) => (
            <div key={item.subject} className="grid grid-cols-[70px,1fr,54px] items-center gap-2 text-sm">
              <span className="font-semibold">{item.subject}</span><ProgressBar value={item.mastery} /><span className={item.change >= 0 ? "text-emerald-600" : "text-rose-600"}>{item.mastery}% {item.change >= 0 ? `↑${item.change}%` : `↓${Math.abs(item.change)}%`}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

export function MistakeTrendChart({ data }: { data: ReportSummary["mistakeTrend"] }) {
  return (
    <SectionCard title="错题趋势">
      <div className="h-72">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" domain={[0, 100]} />
            <Tooltip />
            <Bar yAxisId="left" dataKey="mistakes" name="错题数" fill="#74a2ff" radius={[6, 6, 0, 0]} />
            <Line yAxisId="right" dataKey="accuracy" name="正确率" stroke="#45c486" strokeWidth={3} dot={false} />
            <Legend />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  );
}

export function DonutCard({ title, data, center }: { title: string; data: Array<{ name: string; value: number; color: string }>; center: string }) {
  return (
    <SectionCard title={title}>
      <div className="grid items-center gap-4 md:grid-cols-[190px,1fr]">
        <div className="relative h-48">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" innerRadius={58} outerRadius={84}>
                {data.map((item) => <Cell key={item.name} fill={item.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-center text-sm font-bold text-ink-900">{center}</div>
        </div>
        <div className="grid gap-3">
          {data.map((item) => <p key={item.name} className="flex justify-between text-sm"><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: item.color }} />{item.name}</span><b>{item.value}</b></p>)}
        </div>
      </div>
    </SectionCard>
  );
}

export function WeakChapterRanking({ data }: { data: ReportSummary["weakChapters"] }) {
  return (
    <SectionCard title="薄弱章节 TOP10">
      <div className="grid gap-3">
        {data.map((item, index) => (
          <div key={item.chapter} className="grid grid-cols-[24px,1fr,120px,42px] items-center gap-3 text-sm">
            <span>{index + 1}.</span><span className="font-semibold text-ink-700">{item.chapter}</span><ProgressBar value={item.errorRate} tone={item.errorRate > 72 ? "red" : item.errorRate > 62 ? "orange" : "amber"} /><b>{item.errorRate}%</b>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export function StudyHeatmap({ data }: { data: ReportSummary["heatmap"] }) {
  return (
    <SectionCard title="每日学习时段分布（小时）">
      <div className="overflow-x-auto">
        <div className="grid min-w-[560px] gap-1">
          <div className="ml-12 grid grid-cols-24 gap-1 text-xs text-ink-500">
            {[0, 4, 8, 12, 16, 20].map((hour) => <span key={hour} className="col-span-4">{hour}点</span>)}
          </div>
          {data.map((row) => (
            <div key={row.day} className="grid grid-cols-[40px,1fr] items-center gap-2">
              <span className="text-xs font-semibold text-ink-500">{row.day}</span>
              <div className="grid grid-cols-24 gap-1">
                {row.hours.map((hour, index) => <span key={`${row.day}-${index}`} className={cn("h-5 rounded", hour === 0 ? "bg-slate-100" : hour < 2 ? "bg-blue-100" : hour < 4 ? "bg-blue-300" : "bg-brand-600")} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

export function AchievementCards({ data }: { data: ReportSummary["achievements"] }) {
  return (
    <SectionCard title="学习成就">
      <div className="grid gap-4 md:grid-cols-4">
        {data.map((item) => <div key={item.title} className="rounded-2xl bg-slate-50 p-4 text-center"><div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-600 shadow-card"><Award className="h-7 w-7" /></div><p className="font-bold text-ink-900">{item.title}</p><p className="mt-2 text-2xl font-black text-brand-600">{item.value}</p><p className="text-xs text-ink-500">{item.description}</p></div>)}
      </div>
    </SectionCard>
  );
}

export function AIAdviceCard({ data }: { data: string[] }) {
  return (
    <SectionCard title="AI 学习建议">
      <ul className="grid gap-3 rounded-2xl bg-blue-50 p-5 text-sm leading-7 text-brand-700">
        {data.map((item) => <li key={item}>• {item}</li>)}
      </ul>
    </SectionCard>
  );
}
