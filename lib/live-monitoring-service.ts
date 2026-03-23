import {
    alertsMock,
    historyMock,
    sensorReadingsMock,
} from "@/lib/mock-data";
import type {
    HistoryPoint,
    MonitoringAlert,
    MonitoringSnapshot,
    SensorReading,
    SensorStatus,
} from "@/types/monitoring";

const CHANGE_STEP_BY_SENSOR: Record<string, number> = {
    "Total Monumental": 14,
    "Total Fedora Riego": 12,
    "Total Fermina Riego": 11,
    "Total Soledad Riego": 11,
    "Total Panteverde": 10,
    "Total Morrum Agua": 10,
    Piscina: 0.06,
    "Piscina Norte": 0.05,
    "Piscina Sur": 0.05,
    "Piscina Reserva": 0.05,
};

function nowTimestamp(): string {
    return new Date().toLocaleString("es-CL");
}

function randomRange(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}

function normalizeStatus(value: number, max: number): SensorStatus {
    if (value <= 0.8) {
        return "offline";
    }

    const ratio = value / max;
    if (ratio >= 1.2) {
        return "alert";
    }

    if (ratio >= 0.92) {
        return "warning";
    }

    return "ok";
}

function getStep(sensor: SensorReading): number {
    if (CHANGE_STEP_BY_SENSOR[sensor.name]) {
        return CHANGE_STEP_BY_SENSOR[sensor.name];
    }

    if (sensor.status === "offline") {
        return 0;
    }

    return sensor.name.startsWith("Caudal") ? 6.5 : 4;
}

function mutateSensor(sensor: SensorReading): SensorReading {
    if (sensor.status === "offline") {
        if (Math.random() < 0.08) {
            const recoveredValue = randomRange(sensor.max * 0.38, sensor.max * 0.6);
            return {
                ...sensor,
                value: Number(recoveredValue.toFixed(1)),
                status: "warning",
                updated: nowTimestamp(),
            };
        }

        return { ...sensor, updated: nowTimestamp() };
    }

    const step = getStep(sensor);
    const delta = randomRange(-step, step);

    const minFloor = sensor.name.includes("Piscina") ? 2.2 : 0;
    const upperBound = sensor.max * 1.35;
    const rawValue = Math.min(upperBound, Math.max(minFloor, sensor.value + delta));
    const nextValue = Number((sensor.unit === "mts" ? rawValue.toFixed(2) : rawValue.toFixed(1)));
    const nextStatus = normalizeStatus(nextValue, sensor.max);

    return {
        ...sensor,
        value: nextValue,
        status: nextStatus,
        updated: nowTimestamp(),
    };
}

function buildAlerts(sensors: SensorReading[]): MonitoringAlert[] {
    const generated: MonitoringAlert[] = sensors
        .filter((sensor) => sensor.status === "alert" || sensor.status === "warning")
        .slice(0, 5)
        .map((sensor, index) => ({
            id: `DYN-${index + 1}`,
            sensorName: sensor.name,
            title:
                sensor.status === "alert"
                    ? "Sensor en condicion critica"
                    : "Sensor cercano a umbral",
            description:
                sensor.status === "alert"
                    ? "Lectura por sobre umbral maximo recomendado."
                    : "Lectura elevada, se sugiere seguimiento operativo.",
            severity: sensor.status === "alert" ? "critica" : "advertencia",
            status: "activa",
            timestamp: nowTimestamp(),
        }));

    const normalized: MonitoringAlert[] = [
        ...generated,
        ...alertsMock.filter((alert) => alert.severity === "normalizada").slice(0, 1),
    ];

    return normalized;
}

function pushHistory(history: HistoryPoint[], sensors: SensorReading[]): HistoryPoint[] {
    const totalMonumental = sensors.find((sensor) => sensor.name === "Total Monumental")?.value ?? 0;
    const totalFedoraRiego = sensors.find((sensor) => sensor.name === "Total Fedora Riego")?.value ?? 0;
    const caudalS19 = sensors.find((sensor) => sensor.name === "Caudal S-19")?.value ?? 0;
    const poolLevel = sensors.find((sensor) => sensor.name === "Piscina")?.value ?? 0;

    const hour = new Date().toLocaleTimeString("es-CL", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });

    const nextPoint: HistoryPoint = {
        hour,
        totalMonumental: Number(totalMonumental.toFixed(1)),
        totalFedoraRiego: Number(totalFedoraRiego.toFixed(1)),
        caudalS19: Number(caudalS19.toFixed(1)),
        poolLevel: Number(poolLevel.toFixed(2)),
    };

    return [...history.slice(-11), nextPoint];
}

let liveSnapshot: MonitoringSnapshot = {
    sensors: sensorReadingsMock,
    history: historyMock,
    alerts: alertsMock,
    fetchedAt: nowTimestamp(),
};

export function getInitialLiveSnapshot(): MonitoringSnapshot {
    liveSnapshot = {
        sensors: sensorReadingsMock,
        history: historyMock,
        alerts: alertsMock,
        fetchedAt: nowTimestamp(),
    };

    return liveSnapshot;
}

export function getNextLiveSnapshot(): MonitoringSnapshot {
    const nextSensors = liveSnapshot.sensors.map(mutateSensor);
    const nextHistory = pushHistory(liveSnapshot.history, nextSensors);
    const nextAlerts = buildAlerts(nextSensors);

    liveSnapshot = {
        sensors: nextSensors,
        history: nextHistory,
        alerts: nextAlerts,
        fetchedAt: nowTimestamp(),
    };

    return liveSnapshot;
}
