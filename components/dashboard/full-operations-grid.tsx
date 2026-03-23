"use client";

import { useMemo, useState } from "react";

import type { SensorCategory, SensorReading } from "@/types/monitoring";

import { EmptyState } from "@/components/dashboard/empty-state";
import {
    OperationalFilters,
    type OperationalFiltersValue,
} from "@/components/dashboard/operational-filters";
import { OperationalGroup } from "@/components/dashboard/operational-group";

interface FullOperationsGridProps {
    sensors: SensorReading[];
}

const CATEGORY_ORDER: SensorCategory[] = [
    "Totales",
    "Caudales S",
    "Caudales N",
    "Caudales I",
    "Piscinas",
    "Otros sensores especiales",
];

export function FullOperationsGrid({ sensors }: FullOperationsGridProps) {
    const [filters, setFilters] = useState<OperationalFiltersValue>({
        query: "",
        category: "todas",
        status: "todos",
        onlyAlerts: false,
    });

    const filteredSensors = useMemo(() => {
        return sensors.filter((sensor) => {
            const byQuery =
                filters.query.trim().length === 0 ||
                sensor.name.toLowerCase().includes(filters.query.trim().toLowerCase());

            const byCategory = filters.category === "todas" || sensor.category === filters.category;
            const byStatus = filters.status === "todos" || sensor.status === filters.status;
            const byAlert = !filters.onlyAlerts || sensor.status === "alert" || sensor.status === "warning";

            return byQuery && byCategory && byStatus && byAlert;
        });
    }, [filters, sensors]);

    const groupedSensors = useMemo(() => {
        return CATEGORY_ORDER.map((category) => ({
            category,
            sensors: filteredSensors.filter((sensor) => sensor.category === category),
        })).filter((group) => group.sensors.length > 0);
    }, [filteredSensors]);

    return (
        <div className="space-y-5">
            <OperationalFilters
                categories={CATEGORY_ORDER}
                value={filters}
                onChange={setFilters}
            />

            {groupedSensors.length === 0 ? (
                <EmptyState />
            ) : (
                <div className="space-y-5">
                    {groupedSensors.map((group) => (
                        <OperationalGroup
                            key={group.category}
                            title={group.category}
                            sensors={group.sensors}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
