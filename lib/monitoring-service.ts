import { getDataSourceMode, shouldFallbackToMock, type DataSourceMode } from "@/lib/env";
import { alertsMock, historyMock, sensorReadingsMock } from "@/lib/mock-data";
import { getRealMonitoringSnapshot } from "@/lib/real-monitoring-service";
import type {
    DashboardKpis,
    MonitoringSnapshot,
    SensorReading,
    SensorStatus,
} from "@/types/monitoring";

export interface MonitoringLoadResult {
    snapshot: MonitoringSnapshot;
    source: DataSourceMode;
    usedFallback: boolean;
    errorMessage?: string;
}

const STATUS_LABELS: Record<SensorStatus, string> = {
    ok: "Operativo",
    alert: "Alerta",
    warning: "Advertencia",
    offline: "Fuera de línea",
};

export function translateStatus(status: SensorStatus): string {
    return STATUS_LABELS[status];
}

export function calculateKpis(sensors: SensorReading[]): DashboardKpis {
    const activeSensors = sensors.filter((sensor) => sensor.status !== "offline").length;
    const criticalAlerts = sensors.filter((sensor) => sensor.status === "alert").length;

    const totalMonumental = sensors.find((sensor) => sensor.name === "Total Monumental")?.value ?? 0;
    const poolLevel = sensors.find((sensor) => sensor.name === "Piscina")?.value ?? 0;
    const totalIrrigation = sensors.find((sensor) => sensor.name === "Total Fedora Riego")?.value ?? 0;

    return {
        activeSensors,
        criticalAlerts,
        totalFlow: totalMonumental,
        poolLevel,
        totalIrrigation,
    };
}

async function getMockMonitoringSnapshot(): Promise<MonitoringSnapshot> {
    // Simulación de latencia para representar una fuente externa futura.
    await new Promise((resolve) => setTimeout(resolve, 550));

    return {
        sensors: sensorReadingsMock,
        history: historyMock,
        alerts: alertsMock,
        fetchedAt: new Date().toLocaleString("es-CL"),
    };
}

export async function getMonitoringSnapshot(): Promise<MonitoringLoadResult> {
    const mode = getDataSourceMode();

    if (mode === "mock") {
        return {
            snapshot: await getMockMonitoringSnapshot(),
            source: "mock",
            usedFallback: false,
        };
    }

    try {
        const snapshot = await getRealMonitoringSnapshot();

        return {
            snapshot,
            source: "real",
            usedFallback: false,
        };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Error desconocido";
        console.error("[monitoring-service] Error en fuente real", error);

        if (shouldFallbackToMock()) {
            return {
                snapshot: await getMockMonitoringSnapshot(),
                source: "mock",
                usedFallback: true,
                errorMessage,
            };
        }

        throw new Error(errorMessage);
    }
}
