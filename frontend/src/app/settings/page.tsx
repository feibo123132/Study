"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { Button, PageHeader, SectionCard } from "@/components/common/ui";

export default function SettingsPage() {
  const [useMock, setUseMock] = useState(true);
  const [provider, setProvider] = useState("mock");
  const [quizTime, setQuizTime] = useState("22:00");
  const [quizCount, setQuizCount] = useState(10);
  const [saved, setSaved] = useState(false);

  return (
    <>
      <PageHeader title="设置" description="用户信息、mock 模式、小测规则和 AI 服务占位配置" actions={<Button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 1600); }}><Save className="h-4 w-4" />保存设置</Button>} />
      {saved && <div className="mb-5 rounded-2xl bg-emerald-50 p-4 text-emerald-700">设置已保存到本地演示状态。</div>}
      <div className="grid gap-5 xl:grid-cols-[1fr,1fr]">
        <SectionCard title="用户信息">
          <div className="grid gap-4">
            <label className="grid gap-2 text-sm font-semibold">昵称<input className="h-11 rounded-xl border border-slate-200 px-3" defaultValue="医学生" /></label>
            <label className="grid gap-2 text-sm font-semibold">角色<input className="h-11 rounded-xl border border-slate-200 px-3" defaultValue="student" /></label>
          </div>
        </SectionCard>
        <SectionCard title="数据与 CloudBase">
          <label className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 font-semibold"><span>启用 mock 数据</span><input type="checkbox" checked={useMock} onChange={(event) => setUseMock(event.target.checked)} /></label>
          <p className="mt-4 text-sm leading-7 text-ink-500">真实切换请修改环境变量 `NEXT_PUBLIC_USE_MOCK=false` 并配置 CloudBase 环境 ID。</p>
        </SectionCard>
        <SectionCard title="每晚小测">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">小测时间<input className="h-11 rounded-xl border border-slate-200 px-3" value={quizTime} onChange={(event) => setQuizTime(event.target.value)} /></label>
            <label className="grid gap-2 text-sm font-semibold">每日题数<input className="h-11 rounded-xl border border-slate-200 px-3" type="number" value={quizCount} onChange={(event) => setQuizCount(Number(event.target.value))} /></label>
          </div>
        </SectionCard>
        <SectionCard title="AI 服务提供商">
          <select className="h-11 w-full rounded-xl border border-slate-200 px-3" value={provider} onChange={(event) => setProvider(event.target.value)}>
            <option value="mock">mock</option>
            <option value="openai">OpenAI（云函数中配置）</option>
            <option value="deepseek">DeepSeek（云函数中配置）</option>
            <option value="qwen">通义千问（云函数中配置）</option>
          </select>
          <label className="mt-4 grid gap-2 text-sm font-semibold">系统提示语<textarea className="min-h-32 rounded-xl border border-slate-200 p-3" defaultValue="你是医学考研西综复盘助手，只用于考试学习与复习，不构成临床诊疗建议。" /></label>
        </SectionCard>
      </div>
    </>
  );
}
