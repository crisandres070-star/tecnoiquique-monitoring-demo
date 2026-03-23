"use client";

import { CriticalSensorChart } from "@/components/charts/critical-sensor-chart";
import { FlowTrendChart } from "@/components/charts/flow-trend-chart";
import type { HistoryPoint } from "@/types/monitoring";

interface HistorySectionProps {
    history: HistoryPoint[];
}

export function HistorySection({ history }: HistorySectionProps) {
    return (
        <section className="grid gap-4 lg:grid-cols-2">
            <FlowTrendChart data={history} />
            <CriticalSensorChart data={history} />
        </section>
    );
}
