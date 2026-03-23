"use client";

import { useMemo, useState } from "react";

import { CriticalSensorChart } from "@/components/charts/critical-sensor-chart";
import { FlowTrendChart } from "@/components/charts/flow-trend-chart";
import { PoolLevelChart } from "@/components/charts/pool-level-chart";
import { DashboardLoading } from "@/components/dashboard/dashboard-loading";
import { EmptyState } from "@/components/dashboard/empty-state";
import { ErrorState } from "@/components/dashboard/error-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLiveMonitoring } from "@/hooks/use-live-monitoring";

export default function GraficosPage() {
    const [range, setRange] = useState<"6h" | "12h">("12h");
    const { snapshot, isLoading, errorMessage, refreshNow } = useLiveMonitoring(5_000);

    const filteredHistory = useMemo(() => {
        if (!snapshot) {
            return [];
        }

        return range === "6h" ? snapshot.history.slice(-6) : snapshot.history;
    }, [range, snapshot]);

    if (isLoading) {
        return <DashboardLoading />;
    }

    if (errorMessage) {
        return <ErrorState message={errorMessage} onRetry={refreshNow} />;
    }

    if (!snapshot || snapshot.history.length === 0) {
        return <EmptyState />;
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Graficos Operacionales</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap items-center gap-3">
                    <label className="text-sm font-medium text-slate-600" htmlFor="range-filter">
                        Rango visual
                    </label>
                    <select
                        id="range-filter"
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
                        value={range}
                        onChange={(event) => setRange(event.target.value as "6h" | "12h")}
                    >
                        <option value="6h">Ultimas 6 horas</option>
                        <option value="12h">Ultimas 12 horas</option>
                    </select>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                        Actualizacion automatica cada 5 segundos
                    </p>
                </CardContent>
            </Card>

            <div className="grid gap-4 xl:grid-cols-2">
                <FlowTrendChart data={filteredHistory} />
                <CriticalSensorChart data={filteredHistory} />
            </div>

            <PoolLevelChart data={filteredHistory} />
        </div>
    );
}
