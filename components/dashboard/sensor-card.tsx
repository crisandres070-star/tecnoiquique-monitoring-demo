"use client";

import { Gauge, Waves, WifiOff } from "lucide-react";

import { StatusBadge } from "@/components/dashboard/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { SensorReading, SensorStatus } from "@/types/monitoring";

interface SensorCardProps {
    sensor: SensorReading;
}

const progressColorByStatus: Record<SensorStatus, string> = {
    ok: "bg-emerald-500",
    alert: "bg-rose-500",
    warning: "bg-amber-500",
    offline: "bg-slate-400",
};

function formatValue(value: number): string {
    return Number.isInteger(value) ? value.toString() : value.toFixed(1);
}

export function SensorCard({ sensor }: SensorCardProps) {
    const percentage = (sensor.value / sensor.max) * 100;
    const sensorIcon = sensor.name.includes("Piscina") ? Waves : sensor.status === "offline" ? WifiOff : Gauge;
    const SensorIcon = sensorIcon;

    return (
        <Card className="border-slate-200/90 bg-white transition-shadow duration-300 hover:shadow-md">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base font-semibold">{sensor.name}</CardTitle>
                    <StatusBadge status={sensor.status} />
                </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
                <div className="flex items-end justify-between">
                    <div className="flex items-baseline gap-2">
                        <p key={sensor.value} className="animate-[pulse_0.45s_ease-in-out_1] text-3xl font-semibold tracking-tight text-slate-900">
                            {formatValue(sensor.value)}
                        </p>
                        <span className="text-sm font-medium text-slate-500">{sensor.unit}</span>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-2">
                        <SensorIcon className="h-4 w-4 text-slate-600" />
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                        <span>Uso sobre maximo</span>
                        <span>{Math.round(percentage)}%</span>
                    </div>
                    <Progress
                        value={Math.min(100, percentage)}
                        indicatorClassName={progressColorByStatus[sensor.status]}
                    />
                    <p className="text-xs text-slate-500">Ultima actualizacion: {sensor.updated}</p>
                </div>
            </CardContent>
        </Card>
    );
}
