"use client";

import { Bookmark, CheckCircle2, Circle, Flag, Lightbulb, Star } from "lucide-react";
import { Button, ProgressBar, SectionCard, TagBadge } from "@/components/common/ui";
import type { QuizQuestion } from "@/lib/types";
import { cn } from "@/lib/utils";

export function QuizInfoCard({ focus }: { focus: string[] }) {
  return (
    <div className="rounded-2xl bg-blue-50 p-5 text-brand-700">
      <p className="font-bold">本次小测共 10 题，预计用时 20 分钟，建议独立完成后再查看解析。</p>
      <div className="mt-4 flex flex-wrap gap-2">{focus.map((item) => <TagBadge key={item} tone="blue">{item}</TagBadge>)}</div>
    </div>
  );
}

export function QuizQuestionCard({ question, index, total, selected, submitted, onSelect }: { question: QuizQuestion; index: number; total: number; selected?: string; submitted: boolean; onSelect: (answer: string) => void }) {
  return (
    <SectionCard>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <TagBadge tone="blue">单选题</TagBadge>
        <span className="font-bold text-ink-700">第 {index + 1} 题 / 共 {total} 题</span>
        <TagBadge tone="slate">考点：{question.knowledgePointName}</TagBadge>
      </div>
      <h2 className="mb-6 text-xl font-black leading-9 text-ink-900">{index + 1}. {question.stem}</h2>
      <div className="grid gap-3">
        {question.options.map((option) => {
          const key = option.slice(0, 1);
          const active = selected === key;
          const correct = submitted && question.correctAnswer === key;
          const wrong = submitted && active && !correct;
          return (
            <button key={option} disabled={submitted} onClick={() => onSelect(key)} className={cn("flex min-h-14 items-center gap-3 rounded-2xl border px-4 text-left transition", active ? "border-brand-200 bg-blue-50 text-brand-700" : "border-slate-200 bg-white hover:border-brand-200", correct && "border-emerald-200 bg-emerald-50 text-emerald-700", wrong && "border-rose-200 bg-rose-50 text-rose-700")}>
              {active || correct ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5 text-slate-300" />}
              <span className="font-semibold">{option}</span>
            </button>
          );
        })}
      </div>
    </SectionCard>
  );
}

export function QuizTimerCard({ answered, total }: { answered: number; total: number }) {
  return (
    <SectionCard title="小测信息">
      <div className="mx-auto mb-5 flex h-36 w-36 items-center justify-center rounded-full border-[10px] border-blue-100 bg-white">
        <div className="text-center">
          <p className="text-xs text-ink-500">剩余时间</p>
          <p className="text-3xl font-black text-ink-900">16:35</p>
        </div>
      </div>
      <div className="grid gap-3 text-sm text-ink-700">
        <p className="flex justify-between"><span>开始时间</span><b>22:00</b></p>
        <p className="flex justify-between"><span>预计用时</span><b>20 分钟</b></p>
        <p className="flex justify-between"><span>题目总数</span><b>{total} 题</b></p>
        <p className="flex justify-between"><span>已答题</span><b>{answered} 题</b></p>
      </div>
    </SectionCard>
  );
}

export function QuizProgressNavigator({ total, current, answers, marked, onJump }: { total: number; current: number; answers: Record<string, string>; marked: Record<string, boolean>; onJump: (index: number) => void }) {
  return (
    <SectionCard title="题目导航">
      <div className="mb-4 flex gap-4 text-xs text-ink-500"><span>● 已答</span><span>● 当前</span><span>☆ 标记</span></div>
      <div className="grid grid-cols-5 gap-3">
        {Array.from({ length: total }).map((_, index) => {
          const id = `quiz-q-${index + 1}`;
          return (
            <button key={id} onClick={() => onJump(index)} className={cn("relative h-10 rounded-full font-bold", current === index ? "bg-brand-600 text-white" : answers[id] ? "bg-emerald-500 text-white" : "bg-slate-100 text-ink-700")}>
              {index + 1}
              {marked[id] && <Star className="absolute -right-1 -top-1 h-4 w-4 fill-amber-400 text-amber-400" />}
            </button>
          );
        })}
      </div>
      <Button variant="secondary" className="mt-4 w-full">查看全部题目</Button>
    </SectionCard>
  );
}

export function AIExplanationCard({ question, selected }: { question: QuizQuestion; selected?: string }) {
  const right = selected === question.correctAnswer;
  return (
    <SectionCard title="AI 解析">
      <div className={right ? "rounded-xl bg-emerald-50 p-4 text-emerald-700" : "rounded-xl bg-rose-50 p-4 text-rose-700"}>
        正确答案：{question.correctAnswer}。你的答案：{selected ?? "未作答"}。
      </div>
      <p className="mt-4 leading-8 text-ink-700">{question.explanation}</p>
      <div className="mt-4 flex flex-wrap gap-2"><TagBadge tone="blue">{question.knowledgePointName}</TagBadge><Button variant="secondary"><Lightbulb className="h-4 w-4" />有帮助</Button><Button variant="secondary">不满意</Button><Button variant="secondary">加入错题本</Button></div>
    </SectionCard>
  );
}

export function QuizSubmitBar({ onPrev, onNext, onSubmit, canPrev, isLast, submitted, onMark, onFavorite }: { onPrev: () => void; onNext: () => void; onSubmit: () => void; canPrev: boolean; isLast: boolean; submitted: boolean; onMark: () => void; onFavorite: () => void }) {
  return (
    <div className="medical-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
      <div className="flex gap-2">
        <Button variant="ghost" onClick={onFavorite}><Bookmark className="h-4 w-4" />收藏本题</Button>
        <Button variant="ghost" onClick={onMark}><Flag className="h-4 w-4" />标记不确定</Button>
      </div>
      <div className="flex gap-3">
        <Button variant="secondary" disabled={!canPrev} onClick={onPrev}>上一题</Button>
        {!isLast && <Button onClick={onNext}>下一题</Button>}
        <Button variant={submitted ? "secondary" : "primary"} onClick={onSubmit}>交卷并查看结果</Button>
      </div>
    </div>
  );
}
