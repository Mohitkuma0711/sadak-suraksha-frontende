import type { AccidentStatus } from "@/types/accident";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle, Radio, Truck } from "lucide-react";

const statusConfig: Record<
  AccidentStatus,
  { label: string; icon: React.ElementType; className: string }
> = {
  reported: {
    label: "Reported",
    icon: AlertTriangle,
    className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  },
  responders_alerted: {
    label: "Responders Alerted",
    icon: Radio,
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  },
  help_enroute: {
    label: "Help En Route",
    icon: Truck,
    className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
  },
  resolved: {
    label: "Resolved",
    icon: CheckCircle,
    className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
};

export default function StatusBadge({ status }: { status: AccidentStatus }) {
  const config = statusConfig[status];
  const Icon = config.icon;
  return (
    <span className={cn("status-pill", config.className)}>
      <Icon className="h-3 w-3" />
      {config.label}
    </span>
  );
}
