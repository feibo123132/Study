"use client";

import { useEffect, useState } from "react";
import { Bell, CalendarClock, CheckCircle2, Plus } from "lucide-react";
import { Button, LoadingState, PageHeader, SectionCard, TagBadge } from "@/components/common/ui";
import { listPlans } from "@/lib/api";

type Plan = { id: string; title: string; time: string; status: string; detail: string };

export default function PlansPage() {
  const [plans, setPlans] = useState<Plan[] | null>(null);
  useEffect(() => {
    listPlans().then(setPlans);
  }, []);

  if (!plans) return <LoadingState />;

  return (
    <>
      <PageHeader title="计划与提醒" description="管理每晚小测、明日复习计划和待完成任务" actions={<Button><Plus className="h-4 w-4" />新建计划</Button>} />
      <div className="grid gap-5 xl:grid-cols-[1fr,340px]">
        <SectionCard title="待完成任务">
          <div className="grid gap-3">
            {plans.map((plan) => (
              <div key={plan.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between gap-4"><h3 className="font-bold text-ink-900">{plan.title}</h3><TagBadge tone={plan.status === "进行中" ? "blue" : "slate"}>{plan.status}</TagBadge></div>
                <p className="mt-2 text-sm text-ink-500">{plan.time} · {plan.detail}</p>
              </div>
            ))}
          </div>
        </SectionCard>
        <div className="grid gap-4">
          <SectionCard title="固定提醒">
            <div className="rounded-2xl bg-blue-50 p-5 text-brand-700"><CalendarClock className="mb-3 h-6 w-6" /><b>每日 22:00 小测</b><p className="mt-2 text-sm">由 CloudBase 定时触发器生成。</p></div>
          </SectionCard>
          <SectionCard title="提醒方式">
            <div className="grid gap-3 text-sm text-ink-700"><p><Bell className="mr-2 inline h-4 w-4" />站内提醒已开启</p><p><CheckCircle2 className="mr-2 inline h-4 w-4" />微信提醒已预留</p></div>
          </SectionCard>
        </div>
      </div>
    </>
  );
}
