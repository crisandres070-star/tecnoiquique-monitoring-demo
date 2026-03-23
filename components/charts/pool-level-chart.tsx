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

interface PoolLevelChartProps {
    data: HistoryPoint[];
}

export function PoolLevelChart({ data }: PoolLevelChartProps) {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle className="text-lg">Nivel de Piscina</CardTitle>
                <CardDescription>Comportamiento del nivel de reserva en metros.</CardDescription>
            </CardHeader>
            <CardContent className="h-[340px] pt-1">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="poolGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0284c7" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#0284c7" stopOpacity={0.04} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#e2e8f0" strokeDasharray="2 3" />
                        <XAxis dataKey="hour" tickLine={false} axisLine={false} tick={{ fill: "#475569", fontSize: 12 }} />
                        <YAxis tickLine={false} axisLine={false} domain={[2, 5]} tick={{ fill: "#64748b", fontSize: 12 }} />
                        <Tooltip />
                        <Area
                            type="monotone"
                            dataKey="poolLevel"
                            stroke="#0284c7"
                            fill="url(#poolGradient)"
                            strokeWidth={2}
                            name="Nivel Piscina"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
