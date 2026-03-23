import { renderToBuffer } from "@react-pdf/renderer";

import { MonitoringReportDocument } from "@/components/pdf/monitoring-report-document";
import { alertsMock, historyMock, sensorReadingsMock } from "@/lib/mock-data";
import {
    buildMonitoringPdfReport,
    isMonitoringSnapshot,
    type MonitoringPdfRequestBody,
} from "@/lib/pdf-report-data";
import { calculateKpis } from "@/lib/monitoring-service";
import type { MonitoringSnapshot } from "@/types/monitoring";

export const runtime = "nodejs";

function buildDefaultSnapshot(): MonitoringSnapshot {
    return {
        sensors: sensorReadingsMock,
        history: historyMock,
        alerts: alertsMock,
        fetchedAt: new Date().toLocaleString("es-CL"),
    };
}

async function createPdfResponse(snapshot: MonitoringSnapshot, body?: MonitoringPdfRequestBody): Promise<Response> {
    const report = buildMonitoringPdfReport(
        snapshot,
        body?.kpis ?? calculateKpis(snapshot.sensors),
        body?.exportedAt ?? new Date().toLocaleString("es-CL"),
        body?.platformName
    );

    const buffer = await renderToBuffer(MonitoringReportDocument({ report }));
    const pdfBytes = new Uint8Array(buffer);

    return new Response(pdfBytes, {
        status: 200,
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": 'attachment; filename="reporte-monitoreo-operacional.pdf"',
            "Cache-Control": "no-store",
        },
    });
}

export async function GET(): Promise<Response> {
    return createPdfResponse(buildDefaultSnapshot());
}

export async function POST(request: Request): Promise<Response> {
    try {
        const body: unknown = await request.json();

        if (!body || typeof body !== "object") {
            return Response.json({ message: "Payload invalido para exportar PDF." }, { status: 400 });
        }

        const candidate = body as Partial<MonitoringPdfRequestBody>;

        if (!isMonitoringSnapshot(candidate.snapshot)) {
            return Response.json({ message: "Snapshot invalido para exportar PDF." }, { status: 400 });
        }

        return createPdfResponse(candidate.snapshot, candidate as MonitoringPdfRequestBody);
    } catch (error) {
        console.error("[api/reports/monitoring-pdf] Error exportando PDF", error);
        return Response.json(
            { message: "No fue posible generar el PDF del monitoreo." },
            { status: 500 }
        );
    }
}