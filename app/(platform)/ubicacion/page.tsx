import { locationSectorsMock } from "@/lib/mock-data";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function statusVariant(status: "ok" | "alert" | "warning" | "offline") {
    if (status === "ok") {
        return "success" as const;
    }

    if (status === "warning") {
        return "warning" as const;
    }

    if (status === "alert") {
        return "danger" as const;
    }

    return "muted" as const;
}

export default function UbicacionPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Ubicacion Operacional</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative h-80 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(14,116,144,0.12),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(2,132,199,0.10),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(71,85,105,0.08),transparent_35%)]" />
                        <div className="absolute left-8 top-10 rounded-lg border border-sky-200 bg-white/90 px-3 py-2 text-xs text-slate-700">Sector Monumental</div>
                        <div className="absolute right-16 top-24 rounded-lg border border-teal-200 bg-white/90 px-3 py-2 text-xs text-slate-700">Sector Fedora</div>
                        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 rounded-lg border border-rose-200 bg-white/90 px-3 py-2 text-xs text-slate-700">Piscina y Reserva</div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Sectores y Estado</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {locationSectorsMock.map((sector) => (
                        <div key={sector.id} className="rounded-xl border border-slate-200 bg-white p-4">
                            <p className="text-sm font-semibold text-slate-900">{sector.name}</p>
                            <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">Zona {sector.zone}</p>
                            <div className="mt-3 flex items-center justify-between">
                                <span className="text-sm text-slate-600">Sensores: {sector.connectedSensors}</span>
                                <Badge variant={statusVariant(sector.operationalStatus)}>{sector.operationalStatus}</Badge>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
