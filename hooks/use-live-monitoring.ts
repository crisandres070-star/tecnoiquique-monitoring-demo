"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { getInitialLiveSnapshot, getNextLiveSnapshot } from "@/lib/live-monitoring-service";
import { calculateKpis } from "@/lib/monitoring-service";
import type { DashboardKpis, MonitoringSnapshot } from "@/types/monitoring";

interface UseLiveMonitoringResult {
    snapshot: MonitoringSnapshot | null;
    kpis: DashboardKpis | null;
    isLoading: boolean;
    errorMessage: string | null;
    tickMs: number;
    refreshNow: () => void;
}

export function useLiveMonitoring(pollingMs = 5_000): UseLiveMonitoringResult {
    const [snapshot, setSnapshot] = useState<MonitoringSnapshot | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const refreshNow = useCallback(() => {
        try {
            const next = getNextLiveSnapshot();
            setSnapshot(next);
            setErrorMessage(null);
        } catch (error) {
            const message = error instanceof Error ? error.message : "Error inesperado";
            setErrorMessage(message);
            console.error("[use-live-monitoring] Error en refresh", error);
        }
    }, []);

    useEffect(() => {
        try {
            const initial = getInitialLiveSnapshot();
            setSnapshot(initial);
            setErrorMessage(null);
        } catch (error) {
            const message = error instanceof Error ? error.message : "Error inesperado";
            setErrorMessage(message);
            console.error("[use-live-monitoring] Error inicial", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        const intervalId = window.setInterval(() => {
            refreshNow();
        }, pollingMs);

        return () => {
            window.clearInterval(intervalId);
        };
    }, [pollingMs, refreshNow]);

    const kpis = useMemo(() => {
        if (!snapshot) {
            return null;
        }

        return calculateKpis(snapshot.sensors);
    }, [snapshot]);

    return {
        snapshot,
        kpis,
        isLoading,
        errorMessage,
        tickMs: pollingMs,
        refreshNow,
    };
}
