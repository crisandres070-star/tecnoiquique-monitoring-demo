"use client";

import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { HistoryPoint } from "@/types/monitoring";

interface FlowTrendChartProps {
    data: HistoryPoint[];
}

export function FlowTrendChart({ data }: FlowTrendChartProps) {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle className="text-lg">Tendencia de Caudales Totales</CardTitle>
                <CardDescription>Total Monumental y Total Fedora Riego por tramo horario.</CardDescription>
            </CardHeader>
            <CardContent className="h-[340px] pt-1">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="flowMonumental" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0369a1" stopOpacity={0.35} />
                                <stop offset="95%" stopColor="#0369a1" stopOpacity={0.04} />
                            </linearGradient>
                            <linearGradient id="flowFedora" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0f766e" stopOpacity={0.25} />
                                <stop offset="95%" stopColor="#0f766e" stopOpacity={0.04} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#e2e8f0" strokeDasharray="2 3" />
                        <XAxis dataKey="hour" tickLine={false} axisLine={false} tick={{ fill: "#475569", fontSize: 12 }} />
                        <YAxis tickLine={false} axisLine={false} domain={[850, 1250]} tick={{ fill: "#64748b", fontSize: 12 }} />
                        <Tooltip />
                        <Area
                            type="monotone"
                            dataKey="totalMonumental"
                            stroke="#0369a1"
                            fill="url(#flowMonumental)"
                            strokeWidth={2}
                            name="Total Monumental"
                        />
                        <Area
                            type="monotone"
                            dataKey="totalFedoraRiego"
                            stroke="#0f766e"
                            fill="url(#flowFedora)"
                            strokeWidth={2}
                            name="Total Fedora Riego"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
