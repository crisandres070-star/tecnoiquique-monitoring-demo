import Link from "next/link";
import { FileSpreadsheet, FileText, PieChart, Radar } from "lucide-react";

import { ExportPdfButton } from "@/components/pdf/export-pdf-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportesPage() {
    return (
        <div className="space-y-6">
            <Card className="shadow-sm">
                <CardHeader>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <div className="mb-3 flex flex-wrap items-center gap-2">
                                <Badge variant="info">Reporteria operativa</Badge>
                                <Badge variant="success">Power BI Ready</Badge>
                            </div>
                            <CardTitle>Centro de Reportes y Exportaciones</CardTitle>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <ExportPdfButton />
                            <Button variant="secondary" asChild>
                                <Link href="/dashboard">Ver dashboard</Link>
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-3">
                    <p className="text-sm text-slate-600">
                        Esta capa deja lista la salida ejecutiva en PDF, la preparacion tabular para Power BI y la futura automatizacion de reportes operativos diarios, historicos y de alertas.
                    </p>
                </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
                            Exportacion Excel
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600">
                        Listo para generar cortes diarios, semanales y mensuales por sector y sensor.
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <FileText className="h-4 w-4 text-sky-600" />
                            Exportacion PDF
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600">
                        Reporte ejecutivo descargable con KPIs, sensores clave, alertas y tendencias resumidas.
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <PieChart className="h-4 w-4 text-violet-600" />
                            Integracion Power BI
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600">
                        Base de datos tabular preparada para futuras vistas de reporteria ejecutiva.
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Radar className="h-4 w-4 text-amber-600" />
                            Reportería avanzada
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600">
                        Espacio reservado para programacion de reportes, aprobaciones y distribucion automatica.
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Estado de reportería</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-slate-600">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                            <p className="font-medium text-slate-800">PDF profesional disponible</p>
                            <p className="mt-1">
                                La exportacion reutiliza el snapshot actual del dashboard cuando se ejecuta desde la vista principal, evitando duplicar logica de negocio.
                            </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                            <p className="font-medium text-slate-800">Integracion futura con Power BI</p>
                            <p className="mt-1">
                                La capa tabular de datos mantiene sensores, historicos y alertas desacoplados de la UI para alimentar reporteria ejecutiva en una siguiente fase.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Reportes planificados</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li>Reporte operativo diario con consolidado por sector y sensor.</li>
                            <li>Reporte de alertas con trazabilidad de eventos criticos y advertencias.</li>
                            <li>Reporte historico para comparar comportamiento por rango horario.</li>
                            <li>Integracion ejecutiva futura con datasets listos para Power BI.</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
