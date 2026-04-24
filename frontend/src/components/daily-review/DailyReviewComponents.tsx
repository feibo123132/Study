"use client";

import { useMemo, useState } from "react";
import { FileUp, Plus, Sparkles, X } from "lucide-react";
import { Button, SectionCard, TagBadge } from "@/components/common/ui";
import { mistakes, uploadedNotes } from "@/lib/mockData";
import type { DailyReview, UploadedNote } from "@/lib/types";

export function DailyReviewForm({ review, onChange }: { review: DailyReview; onChange: (patch: Partial<DailyReview>) => void }) {
  return (
    <SectionCard title="1. 学习记录（手动输入）">
      <div className="grid gap-4 md:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold text-ink-700">科目
          <select className="h-11 rounded-xl border border-slate-200 bg-white px-3" value={review.subjectName} onChange={(event) => onChange({ subjectName: event.target.value })}>
            <option>内科学</option><option>生理学</option><option>生物化学</option><option>病理学</option><option>外科学</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink-700">章节
          <select className="h-11 rounded-xl border border-slate-200 bg-white px-3" value={review.chapterName} onChange={(event) => onChange({ chapterName: event.target.value })}>
            <option>呼吸系统疾病 - 肺炎</option><option>循环系统疾病</option><option>泌尿系统疾病</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink-700">跟课老师 / 课程
          <input className="h-11 rounded-xl border border-slate-200 px-3" value={review.courseName} onChange={(event) => onChange({ courseName: event.target.value })} />
        </label>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink-700">今天学习了什么？
          <textarea className="min-h-40 rounded-xl border border-slate-200 p-3 leading-7" value={review.learnedContent} onChange={(event) => onChange({ learnedContent: event.target.value })} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink-700">自己没听懂 / 不满意的地方
          <textarea className="min-h-40 rounded-xl border border-slate-200 p-3 leading-7" value={review.unclearPoints} onChange={(event) => onChange({ unclearPoints: event.target.value })} />
        </label>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-4">
        <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold"><input type="checkbox" checked={review.didPractice} onChange={(event) => onChange({ didPractice: event.target.checked })} /> 做了题</label>
        <NumberInput label="做题数量" value={review.practiceCount} onChange={(value) => onChange({ practiceCount: value })} />
        <NumberInput label="正确率 %" value={review.accuracyRate} onChange={(value) => onChange({ accuracyRate: value })} />
        <NumberInput label="错题数量" value={review.mistakeCount} onChange={(value) => onChange({ mistakeCount: value })} />
      </div>
    </SectionCard>
  );
}

function NumberInput({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-ink-700">
      {label}
      <input className="w-20 rounded-lg bg-slate-50 px-2 py-2 text-center" type="number" value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

export function NoteUploader({ onUpload }: { onUpload: (note: UploadedNote) => void }) {
  const [notes, setNotes] = useState(uploadedNotes);
  function fakeUpload() {
    const note: UploadedNote = {
      _id: `note-${Date.now()}`,
      userId: "mock-user-001",
      dailyReviewId: "review-2024-05-15",
      fileId: `local://${Date.now()}`,
      fileUrl: "",
      fileType: "image/png",
      originalFilename: `新上传截图-${notes.length + 1}.png`,
      processingStatus: "pending",
      createdAt: new Date().toISOString()
    };
    setNotes((prev) => [...prev, note]);
    onUpload(note);
  }
  return (
    <SectionCard title="2. 上传笔记 / 讲义 / 题目截图">
      <button onClick={fakeUpload} className="flex h-24 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-brand-200 bg-blue-50 text-brand-700">
        <FileUp className="mb-2 h-6 w-6" />
        <span className="font-bold">点击或拖拽上传图片 / PDF</span>
        <span className="text-xs text-ink-500">支持 JPG / PNG / PDF，第一版记录文件与 OCR 状态</span>
      </button>
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {notes.map((note) => (
          <div key={note._id} className="relative rounded-xl border border-slate-200 bg-slate-50 p-3">
            <button onClick={() => setNotes((prev) => prev.filter((item) => item._id !== note._id))} className="absolute right-2 top-2 rounded-full bg-slate-800 p-1 text-white"><X className="h-3 w-3" /></button>
            <div className="mb-2 h-20 rounded-lg bg-gradient-to-br from-slate-100 to-blue-100" />
            <p className="truncate text-xs font-semibold text-ink-700">{note.originalFilename}</p>
            <p className="mt-1 text-xs text-ink-500">OCR：{note.processingStatus}</p>
          </div>
        ))}
        <button onClick={fakeUpload} className="flex min-h-32 flex-col items-center justify-center rounded-xl border border-dashed border-brand-200 text-brand-600"><Plus className="h-6 w-6" />继续上传</button>
      </div>
    </SectionCard>
  );
}

export function LinkedMistakes() {
  return (
    <SectionCard title="3. 关联错题（可选）" action={<Button variant="secondary" className="h-9"><Plus className="h-4 w-4" />关联错题</Button>}>
      <p className="mb-3 text-sm text-ink-500">从错题本选择关联，帮助 AI 更精准分析。</p>
      <div className="flex flex-wrap gap-2">
        {mistakes.slice(0, 3).map((item) => <TagBadge key={item._id} tone="slate">{item.knowledgePointName} ×</TagBadge>)}
      </div>
      <p className="mt-4 text-right text-sm text-ink-500">共 3 道错题</p>
    </SectionCard>
  );
}

export function AIGeneratedReviewTabs({ review }: { review: DailyReview }) {
  const tabs = useMemo(() => [
    { label: "知识总结", content: review.aiSummary },
    { label: "重点考点", content: review.aiKeyPoints?.join("；") },
    { label: "易混对比", content: review.aiConfusingPoints?.join("；") },
    { label: "记忆口诀", content: review.aiMemoryTips?.join("；") },
    { label: "临床应用", content: review.aiClinicalApplication?.join("；") }
  ], [review]);
  const [active, setActive] = useState(0);
  return (
    <SectionCard title="4. AI 生成：今日知识回顾（混合型）">
      <div className="mb-4 flex rounded-xl bg-slate-100 p-1">
        {tabs.map((tab, index) => (
          <button key={tab.label} onClick={() => setActive(index)} className={active === index ? "flex-1 rounded-lg bg-white px-3 py-2 text-sm font-bold text-brand-700 shadow-sm" : "flex-1 px-3 py-2 text-sm font-semibold text-ink-500"}>
            {tab.label}
          </button>
        ))}
      </div>
      <div className="min-h-28 rounded-xl border border-slate-200 bg-white p-4 leading-8 text-ink-700">
        {tabs[active].content ?? "点击生成后，这里会展示 AI 整理的结构化复盘内容。"}
      </div>
    </SectionCard>
  );
}

export function ReviewQuestionList({ review }: { review: DailyReview }) {
  return (
    <SectionCard title="5. 今日回顾题（AI 生成）">
      <div className="grid gap-4">
        {(review.aiReviewQuestions ?? []).map((question, index) => (
          <details key={question.id} className="rounded-2xl border border-slate-200 bg-white p-4">
            <summary className="cursor-pointer font-bold text-ink-900">{index + 1}. {question.stem}</summary>
            {question.options && <div className="mt-4 grid gap-2 text-sm text-ink-700">{question.options.map((item) => <p key={item}>{item}</p>)}</div>}
            <div className="mt-4 rounded-xl bg-blue-50 p-3 text-sm text-brand-700">答案：{question.answer}。{question.explanation}</div>
          </details>
        ))}
      </div>
    </SectionCard>
  );
}

export function DailyReviewRightPanel() {
  return (
    <div className="grid gap-4">
      <SideBlock title="明日复习建议" items={["肺炎链球菌肺炎的临床特点", "支原体肺炎的实验室检查", "肺炎的并发症"]} />
      <SideBlock title="推荐任务" items={["回顾今日错题（3 道）", "完成今晚小测（8 题）", "背诵记忆口诀（2 条）"]} />
      <SideBlock title="预计明日小测内容" items={["肺炎的并发症", "衣原体肺炎特点", "病毒性肺炎要点"]} />
      <SectionCard title="今日寄语">
        <p className="leading-8 text-ink-700">你现在的努力，是为了将来有更多选择的权利。</p>
      </SectionCard>
    </div>
  );
}

function SideBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <SectionCard title={title}>
      <ol className="grid gap-2 text-sm text-ink-700">
        {items.map((item, index) => <li key={item}>{index + 1}. {item}</li>)}
      </ol>
    </SectionCard>
  );
}

export function ActionBar({ onSave, onGenerate, generating }: { onSave: () => void; onGenerate: () => void; generating: boolean }) {
  return (
    <div className="sticky bottom-4 z-10 flex justify-end gap-3 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-soft backdrop-blur">
      <Button variant="secondary" onClick={onSave}>保存草稿</Button>
      <Button onClick={onGenerate} disabled={generating}><Sparkles className="h-4 w-4" />{generating ? "生成中..." : "生成今日知识回顾（AI）"}</Button>
    </div>
  );
}
