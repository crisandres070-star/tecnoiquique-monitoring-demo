"use client";

import { ShieldAlert } from "lucide-react";

import { DashboardLoading } from "@/components/dashboard/dashboard-loading";
import { ErrorState } from "@/components/dashboard/error-state";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLiveMonitoring } from "@/hooks/use-live-monitoring";

export default function AlarmasPage() {
    const { snapshot, isLoading, errorMessage, refreshNow } = useLiveMonitoring(5_000);

    if (isLoading) {
        return <DashboardLoading />;
    }

    if (errorMessage) {
        return <ErrorState message={errorMessage} onRetry={refreshNow} />;
    }

    const alerts = snapshot?.alerts ?? [];

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ShieldAlert className="h-5 w-5 text-rose-600" />
                        Centro de Alarmas Operacionales
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-600">
                        Monitor de eventos criticos, advertencias y normalizaciones en tiempo real.
                    </p>
                </CardContent>
            </Card>

            <div className="grid gap-4 lg:grid-cols-2">
                {alerts.map((alert) => (
                    <Card key={alert.id}>
                        <CardHeader>
                            <CardTitle className="text-base">{alert.sensorName}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center gap-2">
                                <Badge variant={alert.severity === "critica" ? "danger" : alert.severity === "advertencia" ? "warning" : "success"}>
                                    {alert.severity}
                                </Badge>
                                <Badge variant={alert.status === "activa" ? "danger" : "success"}>
                                    {alert.status}
                                </Badge>
                            </div>
                            <p className="text-sm font-medium text-slate-800">{alert.title}</p>
                            <p className="text-sm text-slate-600">{alert.description}</p>
                            <p className="text-xs uppercase tracking-wide text-slate-500">{alert.timestamp}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recomendaciones Operacionales</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 text-sm text-slate-700">
                        <li>Verificar valvulas y presion en los sectores con severidad critica.</li>
                        <li>Comparar lectura primaria con respaldo antes de ejecutar cierre manual.</li>
                        <li>Registrar incidencias para futura analitica de continuidad operacional.</li>
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
