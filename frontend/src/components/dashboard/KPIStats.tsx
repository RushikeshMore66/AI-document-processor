import { 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

interface StatProps {
  name: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: any;
  iconColor: string;
}

function StatCard({ name, value, change, changeType, icon: Icon, iconColor }: StatProps) {
  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className={cn("p-2 rounded-lg bg-opacity-10", iconColor.replace("text-", "bg-"))}>
          <Icon className={cn("h-6 w-6", iconColor)} />
        </div>
        {change && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
            changeType === "positive" ? "text-emerald-700 bg-emerald-50" : 
            changeType === "negative" ? "text-rose-700 bg-rose-50" : "text-gray-600 bg-gray-50"
          )}>
            <TrendingUp className={cn("h-3 w-3", changeType === "negative" && "rotate-180")} />
            {change}
          </div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{name}</p>
        <p className="text-2xl font-bold tracking-tight mt-1">{value}</p>
      </div>
    </div>
  );
}

export function KPIStats() {
  const stats: StatProps[] = [
    { 
      name: "Total Documents", 
      value: "1,280", 
      change: "+12.5%", 
      changeType: "positive", 
      icon: FileText, 
      iconColor: "text-blue-600" 
    },
    { 
      name: "Processed Today", 
      value: "142", 
      change: "+4.2%", 
      changeType: "positive", 
      icon: CheckCircle2, 
      iconColor: "text-emerald-600" 
    },
    { 
      name: "Errors Detected", 
      value: "12", 
      change: "-8.1%", 
      changeType: "positive", // Decrease in errors is positive
      icon: AlertCircle, 
      iconColor: "text-rose-600" 
    },
    { 
      name: "Avg. Time Saved", 
      value: "4.5h", 
      change: "+18m", 
      changeType: "positive", 
      icon: Clock, 
      iconColor: "text-amber-600" 
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.name} {...stat} />
      ))}
    </div>
  );
}
