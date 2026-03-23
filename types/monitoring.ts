export type SensorStatus = "ok" | "alert" | "warning" | "offline";
export type AlarmSeverity = "critica" | "advertencia" | "normalizada";
export type SensorCategory =
    | "Totales"
    | "Caudales S"
    | "Caudales N"
    | "Caudales I"
    | "Piscinas"
    | "Otros sensores especiales";

export interface SensorReading {
    name: string;
    category: SensorCategory;
    value: number;
    max: number;
    unit: string;
    status: SensorStatus;
    updated: string;
}

export interface HistoryPoint {
    hour: string;
    totalMonumental: number;
    totalFedoraRiego: number;
    caudalS19: number;
    poolLevel: number;
}

export interface MonitoringAlert {
    id: string;
    sensorName: string;
    title: string;
    description: string;
    severity: AlarmSeverity;
    status: "activa" | "atendida";
    timestamp: string;
}

export interface NetworkDevice {
    id: string;
    name: string;
    ip: string;
    status: "online" | "intermitente" | "offline";
    latencyMs: number;
    lastSeen: string;
}

export interface LocationSector {
    id: string;
    name: string;
    zone: string;
    connectedSensors: number;
    operationalStatus: SensorStatus;
}

export interface MonitoringSnapshot {
    sensors: SensorReading[];
    history: HistoryPoint[];
    alerts: MonitoringAlert[];
    fetchedAt: string;
}

export interface DashboardKpis {
    activeSensors: number;
    criticalAlerts: number;
    totalFlow: number;
    poolLevel: number;
    totalIrrigation: number;
}
