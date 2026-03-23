import { adaptToMonitoringSnapshot } from "@/lib/monitoring-adapter";
import { getRealMonitoringUpstreamEndpoint } from "@/lib/env";
import { alertsMock, historyMock, sensorReadingsMock } from "@/lib/mock-data";
import type { MonitoringSnapshot } from "@/types/monitoring";

export async function GET(): Promise<Response> {
    const upstreamEndpoint = getRealMonitoringUpstreamEndpoint();

    if (upstreamEndpoint && upstreamEndpoint !== "/api/monitoring/live") {
        try {
            const response = await fetch(upstreamEndpoint, {
                method: "GET",
                cache: "no-store",
                headers: {
                    Accept: "application/json",
                },
            });

            if (!response.ok) {
                throw new Error(`Upstream respondio con ${response.status}`);
            }

            const payload: unknown = await response.json();
            const snapshot = adaptToMonitoringSnapshot(payload);
            return Response.json(snapshot, { status: 200 });
        } catch (error) {
            console.error("[api/monitoring/live] Error consultando upstream real", error);
            return Response.json(
                { message: "No fue posible consultar la fuente real" },
                { status: 502 }
            );
        }
    }

    const response: MonitoringSnapshot = {
        sensors: sensorReadingsMock,
        history: historyMock,
        alerts: alertsMock,
        fetchedAt: new Date().toLocaleString("es-CL"),
    };

    return Response.json(response, { status: 200 });
}
