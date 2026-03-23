import type { MonitoringAlert, MonitoringSnapshot, SensorReading } from "@/types/monitoring";

export interface PowerBISensorRow {
    timestamp: string;
    sensorName: string;
    category: string;
    value: number;
    unit: string;
    max: number;
    status: string;
}

export interface PowerBIHistoryRow {
    hour: string;
    totalMonumental: number;
    totalFedoraRiego: number;
    caudalS19: number;
    poolLevel: number;
}

export interface PowerBIAlertRow {
    id: string;
    timestamp: string;
    sensorName: string;
    severity: string;
    status: string;
    title: string;
}

export function sensorToPowerBIRow(sensor: SensorReading, timestamp: string): PowerBISensorRow {
    return {
        timestamp,
        sensorName: sensor.name,
        category: sensor.category,
        value: sensor.value,
        unit: sensor.unit,
        max: sensor.max,
        status: sensor.status,
    };
}

export function alertToPowerBIRow(alert: MonitoringAlert): PowerBIAlertRow {
    return {
        id: alert.id,
        timestamp: alert.timestamp,
        sensorName: alert.sensorName,
        severity: alert.severity,
        status: alert.status,
        title: alert.title,
    };
}

// Esta capa deja el dashboard listo para publicar tablas limpias en un dataset de Power BI.
export function snapshotToPowerBITables(snapshot: MonitoringSnapshot): {
    sensors: PowerBISensorRow[];
    history: PowerBIHistoryRow[];
    alerts: PowerBIAlertRow[];
} {
    return {
        sensors: snapshot.sensors.map((sensor) => sensorToPowerBIRow(sensor, snapshot.fetchedAt)),
        history: snapshot.history.map((point) => ({
            hour: point.hour,
            totalMonumental: point.totalMonumental,
            totalFedoraRiego: point.totalFedoraRiego,
            caudalS19: point.caudalS19,
            poolLevel: point.poolLevel,
        })),
        alerts: snapshot.alerts.map(alertToPowerBIRow),
    };
}
