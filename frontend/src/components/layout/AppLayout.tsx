"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  BookOpenCheck,
  CalendarCheck,
  CheckSquare,
  ClipboardCheck,
  FileText,
  Home,
  Library,
  Search,
  Settings,
  SquareX,
  UserRound
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "首页仪表盘", icon: Home },
  { href: "/daily-review", label: "今日复盘", icon: ClipboardCheck },
  { href: "/mistakes", label: "动态错题本", icon: SquareX },
  { href: "/nightly-quiz", label: "每晚小测", icon: CheckSquare },
  { href: "/knowledge", label: "知识点库", icon: Library },
  { href: "/reports", label: "学习报告", icon: BarChart3 },
  { href: "/notes", label: "笔记/资料库", icon: FileText },
  { href: "/plans", label: "计划与提醒", icon: CalendarCheck },
  { href: "/settings", label: "设置", icon: Settings }
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-slate-200 bg-white/85 px-5 py-6 backdrop-blur-xl">
        <Link href="/dashboard" className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-brand-600 text-white shadow-card">
            <BookOpenCheck className="h-8 w-8" />
          </div>
          <div>
            <p className="text-base font-black text-ink-900">西综每日复盘系统</p>
            <p className="text-xs text-ink-500">高效学习 · 科学备考</p>
          </div>
        </Link>

        <nav className="grid gap-2">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink-700 transition",
                  active ? "bg-brand-600 text-white shadow-card" : "hover:bg-slate-100"
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto grid gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-ink-500">医学学习提示</p>
            <p className="mt-2 text-sm leading-6 text-ink-700">本系统内容仅用于医学考试学习与复习，不构成临床诊疗建议。</p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-brand-600">
              <UserRound className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-ink-900">医学生</p>
              <p className="text-xs text-ink-500">考研倒计时 217 天</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="ml-64 min-h-screen flex-1 px-8 py-7">
        <TopBar />
        {children}
      </main>
    </div>
  );
}

function TopBar() {
  return (
    <div className="mb-6 flex justify-end gap-4">
      <div className="hidden h-12 min-w-[340px] items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-ink-500 shadow-card lg:flex">
        <Search className="h-5 w-5" />
        <span>搜索知识点、错题、笔记...</span>
        <kbd className="ml-auto rounded-md border border-slate-200 px-2 py-0.5 text-xs">Ctrl K</kbd>
      </div>
      <button className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-ink-700 shadow-card">
        <Bell className="h-5 w-5" />
        <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-xs font-bold text-white">3</span>
      </button>
    </div>
  );
}
