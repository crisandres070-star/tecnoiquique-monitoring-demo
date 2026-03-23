"use client";

import type { SensorCategory, SensorStatus } from "@/types/monitoring";

import { Card, CardContent } from "@/components/ui/card";

export interface OperationalFiltersValue {
    query: string;
    category: SensorCategory | "todas";
    status: SensorStatus | "todos";
    onlyAlerts: boolean;
}

interface OperationalFiltersProps {
    categories: SensorCategory[];
    value: OperationalFiltersValue;
    onChange: (next: OperationalFiltersValue) => void;
}

export function OperationalFilters({ categories, value, onChange }: OperationalFiltersProps) {
    return (
        <Card className="shadow-sm">
            <CardContent className="grid gap-3 p-4 md:grid-cols-2 xl:grid-cols-4">
                <input
                    type="text"
                    placeholder="Buscar sensor por nombre..."
                    value={value.query}
                    onChange={(event) => onChange({ ...value, query: event.target.value })}
                    className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none ring-sky-200 transition focus:ring-2"
                />

                <select
                    value={value.category}
                    onChange={(event) =>
                        onChange({
                            ...value,
                            category: event.target.value as SensorCategory | "todas",
                        })
                    }
                    className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none ring-sky-200 transition focus:ring-2"
                >
                    <option value="todas">Todas las categorias</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>

                <select
                    value={value.status}
                    onChange={(event) =>
                        onChange({
                            ...value,
                            status: event.target.value as SensorStatus | "todos",
                        })
                    }
                    className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none ring-sky-200 transition focus:ring-2"
                >
                    <option value="todos">Todos los estados</option>
                    <option value="ok">Operativo</option>
                    <option value="warning">Advertencia</option>
                    <option value="alert">Alerta</option>
                    <option value="offline">Offline</option>
                </select>

                <label className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700">
                    <input
                        type="checkbox"
                        checked={value.onlyAlerts}
                        onChange={(event) => onChange({ ...value, onlyAlerts: event.target.checked })}
                        className="h-4 w-4 rounded border-slate-300 text-rose-600"
                    />
                    Ver solo alertas
                </label>
            </CardContent>
        </Card>
    );
}
