import type {
    AlarmSeverity,
    HistoryPoint,
    MonitoringAlert,
    MonitoringSnapshot,
    SensorCategory,
    SensorReading,
    SensorStatus,
} from "@/types/monitoring";

interface ExternalSensorRaw {
    id: string;
    display_name: string;
    current_value: number;
    max_capacity: number;
    measurement_unit: string;
    state: "ok" | "alert" | "offline" | "warning";
    last_update: string;
}

interface ExternalHistoryRaw {
    time_label: string;
    monumental_total: number;
    fedora_total: number;
    critical_s19: number;
    pool_level: number;
}

interface ExternalAlertRaw {
    id: string;
    sensor_name: string;
    title: string;
    description: string;
    severity: AlarmSeverity;
    status: "activa" | "atendida";
    timestamp: string;
}

interface ExternalMonitoringPayload {
    sensors: ExternalSensorRaw[];
    history: ExternalHistoryRaw[];
    alerts?: ExternalAlertRaw[];
    fetched_at: string;
}

function normalizeStatus(status: ExternalSensorRaw["state"]): SensorStatus {
    return status;
}

function inferCategory(sensorName: string): SensorCategory {
    if (sensorName.startsWith("Total ")) {
        return "Totales";
    }

    if (sensorName.startsWith("Caudal S-")) {
        return "Caudales S";
    }

    if (sensorName.startsWith("Caudal N-")) {
        return "Caudales N";
    }

    if (sensorName.startsWith("Caudal I")) {
        return "Caudales I";
    }

    if (sensorName.includes("Piscina")) {
        return "Piscinas";
    }

    return "Otros sensores especiales";
}

function isInternalSnapshot(payload: unknown): payload is MonitoringSnapshot {
    if (!payload || typeof payload !== "object") {
        return false;
    }

    const candidate = payload as Partial<MonitoringSnapshot>;
    return (
        Array.isArray(candidate.sensors) &&
        Array.isArray(candidate.history) &&
        Array.isArray(candidate.alerts) &&
        typeof candidate.fetchedAt === "string"
    );
}

function isExternalPayload(payload: unknown): payload is ExternalMonitoringPayload {
    if (!payload || typeof payload !== "object") {
        return false;
    }

    const candidate = payload as Partial<ExternalMonitoringPayload>;
    return (
        Array.isArray(candidate.sensors) &&
        Array.isArray(candidate.history) &&
        typeof candidate.fetched_at === "string"
    );
}

function mapExternalSensors(input: ExternalSensorRaw[]): SensorReading[] {
    return input.map((sensor) => ({
        name: sensor.display_name,
        category: inferCategory(sensor.display_name),
        value: sensor.current_value,
        max: sensor.max_capacity,
        unit: sensor.measurement_unit,
        status: normalizeStatus(sensor.state),
        updated: sensor.last_update,
    }));
}

function mapExternalHistory(input: ExternalHistoryRaw[]): HistoryPoint[] {
    return input.map((point) => ({
        hour: point.time_label,
        totalMonumental: point.monumental_total,
        totalFedoraRiego: point.fedora_total,
        caudalS19: point.critical_s19,
        poolLevel: point.pool_level,
    }));
}

function mapExternalAlerts(input: ExternalAlertRaw[]): MonitoringAlert[] {
    return input.map((alert) => ({
        id: alert.id,
        sensorName: alert.sensor_name,
        title: alert.title,
        description: alert.description,
        severity: alert.severity,
        status: alert.status,
        timestamp: alert.timestamp,
    }));
}

export function adaptToMonitoringSnapshot(payload: unknown): MonitoringSnapshot {
    if (isInternalSnapshot(payload)) {
        return payload;
    }

    if (isExternalPayload(payload)) {
        return {
            sensors: mapExternalSensors(payload.sensors),
            history: mapExternalHistory(payload.history),
            alerts: mapExternalAlerts(payload.alerts ?? []),
            fetchedAt: payload.fetched_at,
        };
    }

    throw new Error("Respuesta externa invalida para MonitoringSnapshot");
}
