import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function statusText(status: string) {
  const map: Record<string, string> = {
    draft: "草稿",
    generated: "已生成",
    completed: "已完成",
    unmastered: "未掌握",
    need_review: "需重点复习",
    mastered: "已掌握",
    pending: "待开始",
    in_progress: "进行中",
    submitted: "已提交",
    reviewed: "已复盘"
  };
  return map[status] ?? status;
}
