import type { SensorReading } from "@/types/monitoring";

import { SensorCard } from "@/components/dashboard/sensor-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface OperationalGroupProps {
    title: string;
    sensors: SensorReading[];
}

export function OperationalGroup({ title, sensors }: OperationalGroupProps) {
    const criticalCount = sensors.filter((sensor) => sensor.status === "alert").length;

    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle>{title}</CardTitle>
                    <div className="flex items-center gap-2">
                        <Badge variant="info">{sensors.length} sensores</Badge>
                        {criticalCount > 0 && <Badge variant="danger">{criticalCount} en alerta</Badge>}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pt-0">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                    {sensors.map((sensor) => (
                        <SensorCard key={sensor.name} sensor={sensor} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
