import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionCard({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("medical-card rounded-2xl p-5", className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-4">
          {title ? <h2 className="text-lg font-bold text-ink-900">{title}</h2> : <span />}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Button({ children, variant = "primary", className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }) {
  const variants = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 blue-glow",
    secondary: "border border-slate-200 bg-white text-ink-700 hover:border-brand-200 hover:text-brand-700",
    ghost: "bg-transparent text-ink-500 hover:bg-slate-100",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100"
  };
  return (
    <button
      className={cn("inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50", variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function TagBadge({ children, tone = "blue", className }: { children: ReactNode; tone?: "blue" | "green" | "orange" | "rose" | "purple" | "slate"; className?: string }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-700",
    orange: "bg-orange-50 text-orange-700",
    rose: "bg-rose-50 text-rose-700",
    purple: "bg-purple-50 text-purple-700",
    slate: "bg-slate-100 text-slate-600"
  };
  return <span className={cn("inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold", tones[tone], className)}>{children}</span>;
}

export function StatCard({ label, value, sub, icon, tone = "blue" }: { label: string; value: ReactNode; sub?: string; icon?: ReactNode; tone?: "blue" | "green" | "orange" | "purple" | "rose" | "amber" }) {
  const tones = {
    blue: "from-blue-500 to-blue-600",
    green: "from-emerald-400 to-emerald-500",
    orange: "from-orange-400 to-orange-500",
    purple: "from-purple-400 to-purple-500",
    rose: "from-rose-400 to-rose-500",
    amber: "from-amber-400 to-amber-500"
  };
  return (
    <div className="medical-card rounded-2xl p-5">
      <div className="flex items-center gap-4">
        {icon && <div className={cn("flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white", tones[tone])}>{icon}</div>}
        <div>
          <p className="text-sm font-semibold text-ink-700">{label}</p>
          <div className="mt-1 text-3xl font-black tracking-normal text-ink-900">{value}</div>
          {sub && <p className="mt-1 text-sm text-ink-500">{sub}</p>}
        </div>
      </div>
    </div>
  );
}

export function ProgressBar({ value, tone = "blue", className }: { value: number; tone?: "blue" | "green" | "orange" | "red" | "amber"; className?: string }) {
  const tones = {
    blue: "bg-brand-600",
    green: "bg-emerald-500",
    orange: "bg-orange-500",
    red: "bg-red-500",
    amber: "bg-amber-500"
  };
  return (
    <div className={cn("h-2.5 overflow-hidden rounded-full bg-slate-100", className)}>
      <div className={cn("h-full rounded-full transition-all", tones[tone])} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
      <p className="font-bold text-ink-700">{title}</p>
      {description && <p className="mt-2 text-sm text-ink-500">{description}</p>}
    </div>
  );
}

export function LoadingState() {
  return (
    <div className="grid gap-4">
      <div className="h-28 animate-pulse rounded-2xl bg-slate-100" />
      <div className="h-56 animate-pulse rounded-2xl bg-slate-100" />
    </div>
  );
}

export function PageHeader({ title, description, actions }: { title: ReactNode; description: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-black tracking-normal text-ink-900">{title}</h1>
        <p className="mt-2 text-base text-ink-500">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}
