"use client";

import { DashboardLoading } from "@/components/dashboard/dashboard-loading";
import { ErrorState } from "@/components/dashboard/error-state";
import { FullOperationsGrid } from "@/components/dashboard/full-operations-grid";
import { LiveBadge } from "@/components/dashboard/live-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLiveMonitoring } from "@/hooks/use-live-monitoring";

export default function OperacionCompletaPage() {
    const { snapshot, isLoading, errorMessage, refreshNow, tickMs } = useLiveMonitoring(5_000);

    if (isLoading) {
        return <DashboardLoading />;
    }

    if (errorMessage) {
        return <ErrorState message={errorMessage} onRetry={refreshNow} />;
    }

    if (!snapshot) {
        return <ErrorState message="No se pudieron cargar sensores en vivo." onRetry={refreshNow} />;
    }

    return (
        <div className="space-y-5 lg:space-y-6">
            <Card className="shadow-sm">
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <CardTitle>Vista Operacional Completa</CardTitle>
                            <p className="mt-1 text-sm text-slate-600">
                                Todos los sensores del sistema original agrupados y filtrables en una interfaz moderna.
                            </p>
                        </div>
                        <LiveBadge pollingMs={tickMs} />
                    </div>
                </CardHeader>
                <CardContent className="pt-0">
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                        Ultima actualizacion: {snapshot.fetchedAt}
                    </p>
                </CardContent>
            </Card>

            <FullOperationsGrid sensors={snapshot.sensors} />
        </div>
    );
}
