import { adaptToMonitoringSnapshot } from "@/lib/monitoring-adapter";
import { getRealMonitoringEndpoint } from "@/lib/env";
import type { MonitoringSnapshot } from "@/types/monitoring";

export async function getRealMonitoringSnapshot(): Promise<MonitoringSnapshot> {
    const endpoint = getRealMonitoringEndpoint();

    try {
        const response = await fetch(endpoint, {
            method: "GET",
            cache: "no-store",
            headers: {
                Accept: "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`Fuente real respondio con ${response.status}`);
        }

        const payload: unknown = await response.json();

        // Punto de integracion futura:
        // Aqui se puede reemplazar el fetch por lectura de endpoints internos del sistema
        // (por ejemplo jsonRT), manteniendo este mismo adaptador para mapear la respuesta.
        return adaptToMonitoringSnapshot(payload);
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error desconocido";
        throw new Error(`No fue posible obtener datos reales: ${message}`);
    }
}
