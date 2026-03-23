import { networkDevicesMock } from "@/lib/mock-data";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function statusToBadge(status: "online" | "intermitente" | "offline") {
    if (status === "online") {
        return "success" as const;
    }

    if (status === "intermitente") {
        return "warning" as const;
    }

    return "muted" as const;
}

export default function MonitoreoIpPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Monitoreo IP</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">
                    Vista operativa del estado de conectividad entre gateways, nodos y controladores.
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Estado de Dispositivos</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500">
                                <th className="px-2 py-2">Dispositivo</th>
                                <th className="px-2 py-2">IP</th>
                                <th className="px-2 py-2">Estado</th>
                                <th className="px-2 py-2">Latencia</th>
                                <th className="px-2 py-2">Ultimo seen</th>
                            </tr>
                        </thead>
                        <tbody>
                            {networkDevicesMock.map((device) => (
                                <tr key={device.id} className="border-b border-slate-100">
                                    <td className="px-2 py-3 font-medium text-slate-800">{device.name}</td>
                                    <td className="px-2 py-3 text-slate-600">{device.ip}</td>
                                    <td className="px-2 py-3">
                                        <Badge variant={statusToBadge(device.status)}>{device.status}</Badge>
                                    </td>
                                    <td className="px-2 py-3 text-slate-700">{device.latencyMs} ms</td>
                                    <td className="px-2 py-3 text-slate-500">{device.lastSeen}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>
        </div>
    );
}
