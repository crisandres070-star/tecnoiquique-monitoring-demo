"use client";

import { Activity, AlertTriangle, Droplets, Waves, Workflow } from "lucide-react";

import { AlertsSection } from "@/components/dashboard/alerts-section";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardLoading } from "@/components/dashboard/dashboard-loading";
import { EmptyState } from "@/components/dashboard/empty-state";
import { ErrorState } from "@/components/dashboard/error-state";
import { HistorySection } from "@/components/dashboard/history-section";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SensorCard } from "@/components/dashboard/sensor-card";
import { PoolLevelChart } from "@/components/charts/pool-level-chart";
import { ExportPdfButton } from "@/components/pdf/export-pdf-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLiveMonitoring } from "@/hooks/use-live-monitoring";
import { getExecutiveSensors } from "@/lib/pdf-report-data";

export default function DashboardPage() {
    const { snapshot, kpis, isLoading, errorMessage, tickMs, refreshNow } = useLiveMonitoring(5_000);

    if (isLoading) {
        return <DashboardLoading />;
    }

    if (errorMessage) {
        return <ErrorState message={errorMessage} onRetry={refreshNow} />;
    }

    if (!snapshot || snapshot.sensors.length === 0) {
        return <EmptyState />;
    }

    const executiveSensors = getExecutiveSensors(snapshot.sensors);

    return (
        <div className="space-y-6 lg:space-y-7">
            <DashboardHeader
                lastUpdate={snapshot.fetchedAt}
                pollingMs={tickMs}
                onRefresh={refreshNow}
                exportAction={<ExportPdfButton snapshot={snapshot} kpis={kpis} />}
            />

            {kpis && (
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                    <KpiCard
                        title="Sensores activos"
                        value={`${kpis.activeSensors}`}
                        description="Lecturas en linea"
                        icon={Activity}
                    />
                    <KpiCard
                        title="Alertas criticas"
                        value={`${kpis.criticalAlerts}`}
                        description="Eventos de prioridad alta"
                        icon={AlertTriangle}
                    />
                    <KpiCard
                        title="Caudal total"
                        value={`${kpis.totalFlow.toFixed(0)} m³/h`}
                        description="Total Monumental"
                        icon={Droplets}
                    />
                    <KpiCard
                        title="Nivel piscina"
                        value={`${kpis.poolLevel.toFixed(2)} mts`}
                        description="Reserva disponible"
                        icon={Waves}
                    />
                    <KpiCard
                        title="Total riego"
                        value={`${kpis.totalIrrigation.toFixed(0)} m³/h`}
                        description="Total Fedora Riego"
                        icon={Workflow}
                    />
                </section>
            )}

            <Tabs defaultValue="operacion" className="space-y-5">
                <TabsList className="w-full justify-start overflow-x-auto">
                    <TabsTrigger value="operacion">Operacion</TabsTrigger>
                    <TabsTrigger value="historico">Historico</TabsTrigger>
                    <TabsTrigger value="alertas">Alertas</TabsTrigger>
                </TabsList>

                <TabsContent value="operacion" className="space-y-4">
                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle>Vista Operacional por Sensor</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {executiveSensors.map((sensor) => (
                                    <SensorCard key={sensor.name} sensor={sensor} />
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="historico" className="space-y-4">
                    <HistorySection history={snapshot.history} />
                    <PoolLevelChart data={snapshot.history} />
                </TabsContent>

                <TabsContent value="alertas">
                    <AlertsSection alerts={snapshot.alerts} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
