import React from "react";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  trend?: "up" | "down";
  trendValue?: string;
  icon: LucideIcon;
  description?: string;
  className?: string;
  iconColor?: "blue" | "red" | "green" | "amber" | "indigo" | "rose" | "emerald";
}

export const MetricCard = ({ 
  title, 
  value, 
  trend, 
  trendValue, 
  icon: Icon, 
  description,
  className,
  iconColor = "blue"
}: MetricCardProps) => {
  const colorMap = {
    blue: "bg-blue-50 text-blue-500",
    red: "bg-red-50 text-red-500",
    green: "bg-green-50 text-green-500",
    amber: "bg-amber-50 text-amber-500",
    indigo: "bg-indigo-50 text-indigo-500",
    rose: "bg-rose-50 text-rose-500",
    emerald: "bg-emerald-50 text-emerald-500",
  };

  return (
    <div className={cn(
      "p-5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition duration-200",
      className
    )}>
      <div className="flex items-center justify-between mb-4">
        <div className={cn("p-2.5 rounded-full", colorMap[iconColor])}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <div className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
            trend === "up" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-rose-50 text-rose-600 border border-rose-100"
          )}>
            {trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trendValue}
          </div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-600 uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-2xl font-semibold text-slate-900 tracking-tight">{value}</h3>
        {description && <p className="text-sm text-gray-600 mt-2 font-medium">{description}</p>}
      </div>
    </div>
  );
};
