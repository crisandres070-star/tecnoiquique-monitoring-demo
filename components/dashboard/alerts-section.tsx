import { BellRing, CircleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { MonitoringAlert } from "@/types/monitoring";

interface AlertsSectionProps {
    alerts?: MonitoringAlert[];
}

export function AlertsSection({ alerts }: AlertsSectionProps) {
    const activeAlerts = alerts?.filter((alert) => alert.status === "activa") ?? [];
    const topAlert = activeAlerts[0];

    return (
        <section className="grid gap-4 lg:grid-cols-5">
            <Card className="lg:col-span-3 border-rose-200/70 shadow-[0_8px_24px_rgba(225,29,72,0.08)]">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-slate-900">
                        <CircleAlert className="h-5 w-5 text-rose-600" />
                        Alerta critica actual
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="rounded-xl border border-rose-200 bg-gradient-to-b from-rose-50 to-rose-100/70 p-4">
                        <div className="mb-2 flex items-center gap-2">
                            <Badge variant="danger" className="shadow-sm">Critica</Badge>
                            <span className="text-sm font-medium text-rose-800">
                                {topAlert ? `${topAlert.sensorName}: ${topAlert.title}` : "Caudal S-19 sobre umbral permitido"}
                            </span>
                        </div>
                        <p className="text-sm text-rose-900">
                            {topAlert
                                ? topAlert.description
                                : "El valor actual supera el maximo de referencia en mas de 45%. Se recomienda verificar valvulas del sector S-19 y aplicar reduccion gradual del caudal para proteger la continuidad operacional."}
                        </p>
                    </div>
                    <div className="rounded-xl border border-sky-200 bg-gradient-to-b from-sky-50 to-cyan-50 p-4">
                        <p className="text-sm text-sky-900">
                            Recomendacion operacional: priorizar inspeccion en campo dentro de los proximos
                            20 minutos y contrastar con lectura secundaria para descartar descalibracion.
                        </p>
                    </div>
                    {activeAlerts.length > 0 && (
                        <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Alertas activas
                            </p>
                            {activeAlerts.slice(0, 3).map((alert) => (
                                <div key={alert.id} className="flex items-start justify-between gap-3 rounded-lg border border-slate-100 px-3 py-2 text-sm">
                                    <p className="text-slate-700">{alert.sensorName}: {alert.title}</p>
                                    <Badge variant={alert.severity === "critica" ? "danger" : "warning"}>
                                        {alert.severity}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card className="lg:col-span-2 shadow-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-slate-900">
                        <BellRing className="h-5 w-5 text-sky-700" />
                        Mejoras futuras sugeridas
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3 text-sm text-slate-700">
                        <li>Alertas automaticas por WhatsApp o correo.</li>
                        <li>Historico por dia, semana y mes con filtros.</li>
                        <li>Exportacion operativa en Excel y PDF.</li>
                        <li>Vista responsive para supervisores en terreno.</li>
                    </ul>
                </CardContent>
            </Card>
        </section>
    );
}
