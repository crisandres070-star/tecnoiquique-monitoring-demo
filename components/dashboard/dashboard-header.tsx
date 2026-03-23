import type { ReactNode } from "react";
import Link from "next/link";
import { Clock3, FileBarChart2, RefreshCcw } from "lucide-react";

import { LiveBadge } from "@/components/dashboard/live-badge";
import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
    lastUpdate: string;
    pollingMs: number;
    onRefresh: () => void;
    exportAction?: ReactNode;
    reportHref?: string;
}

export function DashboardHeader({
    lastUpdate,
    pollingMs,
    onRefresh,
    exportAction,
    reportHref = "/reportes",
}: DashboardHeaderProps) {
    return (
        <header className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-7 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                    <LiveBadge pollingMs={pollingMs} />
                </div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl xl:text-[2.05rem]">
                    Plataforma de Monitoreo Operacional
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Vista ejecutiva de caudales, niveles y estados criticos para supervision en tiempo real.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                    <Clock3 className="h-4 w-4 text-sky-700" />
                    <span className="font-medium">Ultima actualizacion</span>
                    <span className="text-slate-500">{lastUpdate}</span>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
                <Button variant="secondary" onClick={onRefresh}>
                    <RefreshCcw className="h-4 w-4" />
                    Actualizar
                </Button>
                {exportAction}
                <Button variant="secondary" asChild>
                    <Link href={reportHref}>
                        <FileBarChart2 className="h-4 w-4" />
                        Ver reporte
                    </Link>
                </Button>
            </div>
        </header>
    );
}
