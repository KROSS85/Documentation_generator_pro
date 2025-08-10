import { ProgressBarProps } from "@/types";
import { Progress } from "@/components/ui/progress";

export function ProgressBar({ progress, label, icon, color = "blue" }: ProgressBarProps) {
  const colorClasses = {
    blue: "text-blue-400",
    emerald: "text-emerald-400", 
    amber: "text-amber-400",
    purple: "text-purple-400"
  };

  const progressColorClasses = {
    blue: "bg-gradient-to-r from-blue-500 to-violet-500",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500", 
    purple: "bg-purple-500"
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-300 flex items-center">
          <i data-feather={icon} className={`w-4 h-4 mr-2 ${colorClasses[color as keyof typeof colorClasses]}`}></i>
          {label}
        </span>
        <span className={`text-sm ${progress === 100 ? colorClasses[color as keyof typeof colorClasses] : 'text-slate-400'}`}>
          {progress}%
        </span>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-2">
        <div 
          className={`h-2 rounded-full transition-all duration-300 ${progressColorClasses[color as keyof typeof progressColorClasses]}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
