import { calculateKpis, translateStatus } from "@/lib/monitoring-service";
import type {
    DashboardKpis,
    MonitoringSnapshot,
    SensorReading,
    SensorStatus,
} from "@/types/monitoring";

export const EXECUTIVE_SENSOR_NAMES = [
    "Total Monumental",
    "Total Fedora Riego",
    "Total Fermina Riego",
    "Total Soledad Riego",
    "Caudal S-19",
    "Caudal S-21",
    "Caudal N-24",
    "Caudal EB-1",
    "Piscina",
    "Piscina Norte",
    "Caudal S-27",
    "Caudal N-6 (ARG)",
] as const;

export interface MonitoringPdfMetric {
    label: string;
    value: string;
    description: string;
}

export interface MonitoringPdfSensorRow {
    name: string;
    category: string;
    reading: string;
    status: string;
    updated: string;
    utilization: string;
}

export interface MonitoringPdfAlertRow {
    sensorName: string;
    severity: string;
    title: string;
    description: string;
    timestamp: string;
}

export interface MonitoringPdfTrendRow {
    hour: string;
    totalMonumental: string;
    totalFedoraRiego: string;
    caudalS19: string;
    poolLevel: string;
}

export interface MonitoringPdfReportData {
    platformName: string;
    reportTitle: string;
    exportedAt: string;
    fetchedAt: string;
    executiveSummary: string;
    kpis: MonitoringPdfMetric[];
    statusBreakdown: MonitoringPdfMetric[];
    keySensors: MonitoringPdfSensorRow[];
    criticalAlerts: MonitoringPdfAlertRow[];
    trendSummary: MonitoringPdfTrendRow[];
    footerNote: string;
}

export interface MonitoringPdfRequestBody {
    snapshot: MonitoringSnapshot;
    kpis?: DashboardKpis | null;
    exportedAt?: string;
    platformName?: string;
}

function formatSensorValue(sensor: SensorReading): string {
    const decimals = sensor.unit === "mts" ? 2 : sensor.value % 1 === 0 ? 0 : 1;
    return `${sensor.value.toFixed(decimals)} ${sensor.unit}`;
}

function formatPercentage(value: number): string {
    return `${Math.round(value)}%`;
}

function buildStatusBreakdown(sensors: SensorReading[]): MonitoringPdfMetric[] {
    const counts: Record<SensorStatus, number> = {
        ok: 0,
        warning: 0,
        alert: 0,
        offline: 0,
    };

    sensors.forEach((sensor) => {
        counts[sensor.status] += 1;
    });

    return [
        {
            label: "Operativos",
            value: `${counts.ok}`,
            description: "Lecturas dentro de parametro normal.",
        },
        {
            label: "Advertencias",
            value: `${counts.warning}`,
            description: "Sensores cercanos a umbral operativo.",
        },
        {
            label: "Alertas",
            value: `${counts.alert}`,
            description: "Eventos criticos que requieren accion.",
        },
        {
            label: "Offline",
            value: `${counts.offline}`,
            description: "Puntos sin lectura o detenidos.",
        },
    ];
}

export function getExecutiveSensors(sensors: SensorReading[]): SensorReading[] {
    const sortIndex = new Map<string, number>(
        EXECUTIVE_SENSOR_NAMES.map((name, index) => [name, index])
    );

    return sensors
        .filter((sensor) => sortIndex.has(sensor.name))
        .sort((left, right) => {
            return (sortIndex.get(left.name) ?? 999) - (sortIndex.get(right.name) ?? 999);
        });
}

export function isMonitoringSnapshot(value: unknown): value is MonitoringSnapshot {
    if (!value || typeof value !== "object") {
        return false;
    }

    const candidate = value as Partial<MonitoringSnapshot>;

    return (
        Array.isArray(candidate.sensors) &&
        Array.isArray(candidate.history) &&
        Array.isArray(candidate.alerts) &&
        typeof candidate.fetchedAt === "string"
    );
}

export function buildMonitoringPdfReport(
    snapshot: MonitoringSnapshot,
    kpis?: DashboardKpis | null,
    exportedAt = new Date().toLocaleString("es-CL"),
    platformName = "Tecnoiquique"
): MonitoringPdfReportData {
    const derivedKpis = kpis ?? calculateKpis(snapshot.sensors);
    const executiveSensors = getExecutiveSensors(snapshot.sensors).slice(0, 8);
    const activeAlerts = snapshot.alerts.filter((alert) => alert.status === "activa").slice(0, 5);
    const trendSummary = snapshot.history.slice(-6);

    return {
        platformName,
        reportTitle: "Reporte Ejecutivo de Monitoreo Operacional",
        exportedAt,
        fetchedAt: snapshot.fetchedAt,
        executiveSummary:
            `La plataforma registra ${derivedKpis.activeSensors} sensores activos en linea, ` +
            `${derivedKpis.criticalAlerts} alertas criticas y un total operacional principal de ` +
            `${derivedKpis.totalFlow.toFixed(0)} m³/h. El documento resume indicadores, sensores clave ` +
            "y tendencias recientes para presentacion comercial o tecnica.",
        kpis: [
            {
                label: "Sensores activos",
                value: `${derivedKpis.activeSensors}`,
                description: "Lecturas operativas disponibles.",
            },
            {
                label: "Alertas criticas",
                value: `${derivedKpis.criticalAlerts}`,
                description: "Eventos activos de prioridad alta.",
            },
            {
                label: "Caudal total",
                value: `${derivedKpis.totalFlow.toFixed(0)} m³/h`,
                description: "Indicador principal de Total Monumental.",
            },
            {
                label: "Nivel piscina",
                value: `${derivedKpis.poolLevel.toFixed(2)} mts`,
                description: "Reserva disponible al momento de exportar.",
            },
            {
                label: "Total riego",
                value: `${derivedKpis.totalIrrigation.toFixed(0)} m³/h`,
                description: "Total Fedora Riego.",
            },
        ],
        statusBreakdown: buildStatusBreakdown(snapshot.sensors),
        keySensors: executiveSensors.map((sensor) => ({
            name: sensor.name,
            category: sensor.category,
            reading: formatSensorValue(sensor),
            status: translateStatus(sensor.status),
            updated: sensor.updated,
            utilization: formatPercentage(Math.min(135, (sensor.value / sensor.max) * 100)),
        })),
        criticalAlerts: activeAlerts.map((alert) => ({
            sensorName: alert.sensorName,
            severity: alert.severity,
            title: alert.title,
            description: alert.description,
            timestamp: alert.timestamp,
        })),
        trendSummary: trendSummary.map((point) => ({
            hour: point.hour,
            totalMonumental: `${point.totalMonumental.toFixed(0)} m³/h`,
            totalFedoraRiego: `${point.totalFedoraRiego.toFixed(0)} m³/h`,
            caudalS19: `${point.caudalS19.toFixed(1)} m³/h`,
            poolLevel: `${point.poolLevel.toFixed(2)} mts`,
        })),
        footerNote:
            "Base preparada para futura integracion con fuentes reales y reporteria ejecutiva en Power BI sin acoplar la UI a la fuente de datos.",
    };
}