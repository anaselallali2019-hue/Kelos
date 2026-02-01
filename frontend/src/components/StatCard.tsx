import clsx from "clsx";
import { TrendingDown, TrendingUp } from "lucide-react";

type StatCardProps = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
};

const StatCard = ({ label, value, change, trend }: StatCardProps) => {
  const TrendIcon = trend === "up" ? TrendingUp : TrendingDown;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs uppercase tracking-widest text-slate-400">{label}</p>
      <div className="mt-4 flex items-end justify-between">
        <p className="text-2xl font-semibold text-slate-900">{value}</p>
        <span
          className={clsx(
            "flex items-center gap-1 text-xs font-semibold",
            trend === "up" ? "text-emerald-600" : "text-rose-500"
          )}
        >
          <TrendIcon size={14} />
          {change}
        </span>
      </div>
    </div>
  );
};

export default StatCard;
