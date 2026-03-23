"use client";

import {
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { HistoryPoint } from "@/types/monitoring";

interface CriticalSensorChartProps {
    data: HistoryPoint[];
}

export function CriticalSensorChart({ data }: CriticalSensorChartProps) {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle className="text-lg">Sensor Critico S-19</CardTitle>
                <CardDescription>Seguimiento de comportamiento por sobre umbral operativo.</CardDescription>
            </CardHeader>
            <CardContent className="h-[340px] pt-1">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid stroke="#e2e8f0" strokeDasharray="2 3" />
                        <XAxis dataKey="hour" tickLine={false} axisLine={false} tick={{ fill: "#475569", fontSize: 12 }} />
                        <YAxis tickLine={false} axisLine={false} domain={[150, 380]} tick={{ fill: "#64748b", fontSize: 12 }} />
                        <Tooltip />
                        <Line
                            type="monotone"
                            dataKey="caudalS19"
                            stroke="#e11d48"
                            strokeWidth={2.5}
                            dot={{ r: 3, fill: "#e11d48" }}
                            activeDot={{ r: 5 }}
                            name="Caudal S-19"
                        />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
