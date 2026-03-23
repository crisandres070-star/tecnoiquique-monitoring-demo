export type DataSourceMode = "mock" | "real";

function normalizeDataSource(value: string | undefined): DataSourceMode {
    return value?.toLowerCase() === "real" ? "real" : "mock";
}

function normalizeBoolean(value: string | undefined, fallback: boolean): boolean {
    if (!value) {
        return fallback;
    }

    const normalized = value.toLowerCase();
    return normalized === "1" || normalized === "true" || normalized === "yes";
}

export function getDataSourceMode(): DataSourceMode {
    return normalizeDataSource(process.env.NEXT_PUBLIC_DATA_SOURCE);
}

export function getRealMonitoringEndpoint(): string {
    return process.env.NEXT_PUBLIC_MONITORING_PROXY_ENDPOINT ?? "/api/monitoring/live";
}

export function getRealMonitoringUpstreamEndpoint(): string | null {
    const endpoint = process.env.MONITORING_REAL_ENDPOINT;
    if (!endpoint) {
        return null;
    }

    return endpoint;
}

export function shouldFallbackToMock(): boolean {
    return normalizeBoolean(process.env.NEXT_PUBLIC_REAL_FALLBACK_TO_MOCK, true);
}

export const REAL_MODE_POLLING_MS = 30_000;
