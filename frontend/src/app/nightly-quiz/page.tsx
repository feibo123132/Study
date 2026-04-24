"use client";

import { useEffect, useMemo, useState } from "react";
import { Bell, CalendarDays } from "lucide-react";
import { Button, LoadingState, PageHeader, SectionCard } from "@/components/common/ui";
import { AIExplanationCard, QuizInfoCard, QuizProgressNavigator, QuizQuestionCard, QuizSubmitBar, QuizTimerCard } from "@/components/quiz/QuizComponents";
import { getTodayQuiz, submitQuiz, submitQuizAnswer } from "@/lib/api";
import type { ReviewQuiz } from "@/lib/types";

export default function NightlyQuizPage() {
  const [quiz, setQuiz] = useState<ReviewQuiz | null>(null);
  const [current, setCurrent] = useState(2);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [favorite, setFavorite] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    getTodayQuiz().then(setQuiz);
  }, []);

  const question = quiz?.questions[current];
  const answered = useMemo(() => Object.keys(answers).length, [answers]);

  if (!quiz || !question) return <LoadingState />;

  async function choose(answer: string) {
    if (!quiz || !question) return;
    const activeQuestion = question;
    setAnswers((prev) => ({ ...prev, [activeQuestion._id]: answer }));
    await submitQuizAnswer({ quizId: quiz._id, questionId: activeQuestion._id, userAnswer: answer });
  }

  async function submit() {
    if (!quiz) return;
    const result = await submitQuiz(quiz._id, answers);
    setScore(result.accuracyRate ?? 0);
    setSubmitted(true);
  }

  return (
    <>
      <PageHeader
        title={<>每晚小测 🌙</>}
        description="每日 10 题，精准巩固薄弱点"
        actions={<><Button variant="secondary"><CalendarDays className="h-4 w-4" />2024-05-15（周三）22:00 小测</Button><Button variant="secondary">历史小测</Button><Button variant="ghost"><Bell className="h-4 w-4" /></Button></>}
      />
      <div className="grid gap-5 xl:grid-cols-[1fr,330px]">
        <div className="grid gap-5">
          <QuizInfoCard focus={quiz.coveredKnowledgePoints} />
          {score !== null && <div className="rounded-2xl bg-emerald-50 p-5 text-emerald-700"><b>已交卷：</b>本次正确率 {score}%，错题会自动进入动态错题本。</div>}
          <QuizQuestionCard question={question} index={current} total={quiz.questions.length} selected={answers[question._id]} submitted={submitted} onSelect={choose} />
          {submitted && <AIExplanationCard question={question} selected={answers[question._id]} />}
          <QuizSubmitBar
            canPrev={current > 0}
            isLast={current === quiz.questions.length - 1}
            submitted={submitted}
            onPrev={() => setCurrent((value) => Math.max(0, value - 1))}
            onNext={() => setCurrent((value) => Math.min(quiz.questions.length - 1, value + 1))}
            onSubmit={submit}
            onMark={() => setMarked((prev) => ({ ...prev, [question._id]: !prev[question._id] }))}
            onFavorite={() => setFavorite((prev) => ({ ...prev, [question._id]: !prev[question._id] }))}
          />
        </div>
        <div className="grid content-start gap-4">
          <QuizTimerCard answered={answered} total={quiz.questions.length} />
          <QuizProgressNavigator total={quiz.questions.length} current={current} answers={answers} marked={marked} onJump={setCurrent} />
          <SectionCard title="本次小测覆盖考点">
            <ul className="grid gap-3 text-sm text-ink-700">{quiz.coveredKnowledgePoints.map((item) => <li key={item}>• {item}</li>)}</ul>
          </SectionCard>
          <SectionCard title="AI 提醒">
            <p className="leading-7 text-ink-700">本次小测根据今日复盘和错题本中高频错题生成，重点巩固薄弱知识点。</p>
          </SectionCard>
        </div>
      </div>
    </>
  );
}
