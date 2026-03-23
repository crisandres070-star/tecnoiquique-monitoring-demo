import type { ElementType } from "react";
import { AlertTriangle, CheckCircle2, TriangleAlert, WifiOff } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { translateStatus } from "@/lib/monitoring-service";
import type { SensorStatus } from "@/types/monitoring";

interface StatusBadgeProps {
    status: SensorStatus;
}

const statusStyles: Record<SensorStatus, { variant: "success" | "danger" | "muted" | "warning"; icon: ElementType }> = {
    ok: { variant: "success", icon: CheckCircle2 },
    alert: { variant: "danger", icon: AlertTriangle },
    warning: { variant: "warning", icon: TriangleAlert },
    offline: { variant: "muted", icon: WifiOff },
};

export function StatusBadge({ status }: StatusBadgeProps) {
    const config = statusStyles[status];
    const Icon = config.icon;

    return (
        <Badge variant={config.variant} className="gap-1.5">
            <Icon className="h-3.5 w-3.5" />
            {translateStatus(status)}
        </Badge>
    );
}
