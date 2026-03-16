import React from "react";
import { cn } from "@/lib/utils";

interface AnalyticsCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  headerAction?: React.ReactNode;
  className?: string;
}

export const AnalyticsCard = ({ 
  title, 
  description, 
  children, 
  headerAction,
  className 
}: AnalyticsCardProps) => {
  return (
    <div className={cn(
      "bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full",
      className
    )}>
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
        <div>
          <h3 className="text-lg font-medium text-slate-900 leading-none">{title}</h3>
          {description && (
            <p className="text-sm text-gray-600 mt-1.5 font-medium">{description}</p>
          )}
        </div>
        {headerAction && (
          <div className="shrink-0">
            {headerAction}
          </div>
        )}
      </div>
      <div className="p-6 flex-1">
        {children}
      </div>
    </div>
  );
};
