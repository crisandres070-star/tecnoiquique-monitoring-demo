"use client";

import { useState } from "react";
import { Download, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { DashboardKpis, MonitoringSnapshot } from "@/types/monitoring";

interface ExportPdfButtonProps {
    snapshot?: MonitoringSnapshot | null;
    kpis?: DashboardKpis | null;
    label?: string;
    variant?: "default" | "secondary" | "ghost";
}

function buildFilename(): string {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    return `reporte-monitoreo-${timestamp}.pdf`;
}

export function ExportPdfButton({
    snapshot,
    kpis,
    label = "Exportar PDF",
    variant = "default",
}: ExportPdfButtonProps) {
    const [isExporting, setIsExporting] = useState(false);

    async function handleClick() {
        try {
            setIsExporting(true);

            const response = snapshot
                ? await fetch("/api/reports/monitoring-pdf", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        snapshot,
                        kpis,
                        exportedAt: new Date().toLocaleString("es-CL"),
                    }),
                })
                : await fetch("/api/reports/monitoring-pdf", {
                    method: "GET",
                });

            if (!response.ok) {
                throw new Error("No fue posible generar el PDF.");
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const anchor = document.createElement("a");
            anchor.href = url;
            anchor.download = buildFilename();
            document.body.appendChild(anchor);
            anchor.click();
            anchor.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            const message = error instanceof Error ? error.message : "No fue posible exportar el PDF.";
            window.alert(message);
        } finally {
            setIsExporting(false);
        }
    }

    return (
        <Button variant={variant} onClick={handleClick} disabled={isExporting}>
            {isExporting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
            {isExporting ? "Exportando..." : label}
        </Button>
    );
}