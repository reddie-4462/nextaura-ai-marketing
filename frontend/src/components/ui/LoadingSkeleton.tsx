import { Skeleton } from "./skeleton";
import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
  type?: "card" | "line" | "circle";
}

export const LoadingSkeleton = ({ className, type = "line" }: LoadingSkeletonProps) => {
  if (type === "card") {
    return (
      <div className={cn("p-6 bg-white rounded-xl border border-slate-100 space-y-4", className)}>
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-10 rounded-lg bg-slate-100" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-24 bg-slate-100" />
            <Skeleton className="h-4 w-32 bg-slate-100" />
          </div>
        </div>
        <Skeleton className="h-20 w-full bg-slate-50 rounded-lg" />
      </div>
    );
  }

  if (type === "circle") {
    return <Skeleton className={cn("h-12 w-12 rounded-full bg-slate-100", className)} />;
  }

  return <Skeleton className={cn("h-4 w-full bg-slate-100 rounded", className)} />;
};
