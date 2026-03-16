import { cn } from "@/lib/utils";

interface StatBadgeProps {
  label: string;
  variant?: "success" | "warning" | "error" | "neutral";
  className?: string;
}

export const StatBadge = ({ label, variant = "neutral", className }: StatBadgeProps) => {
  const variants = {
    success: "bg-emerald-50 text-emerald-700 border-emerald-100",
    warning: "bg-amber-50 text-amber-700 border-amber-100",
    error: "bg-rose-50 text-rose-700 border-rose-100",
    neutral: "bg-slate-50 text-slate-700 border-slate-100",
  };

  return (
    <span className={cn(
      "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
      variants[variant],
      className
    )}>
      {label}
    </span>
  );
};
