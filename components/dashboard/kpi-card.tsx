import { ArrowUpRight, type LucideIcon } from "lucide-react";

import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";

interface KpiCardProps {
    title: string;
    value: string;
    description: string;
    icon: LucideIcon;
}

export function KpiCard({ title, value, description, icon: Icon }: KpiCardProps) {
    return (
        <Card className="border-slate-200/90 bg-white/95 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <CardContent className="p-5">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</p>
                        <CardTitle className="mt-2 text-[1.8rem] tracking-tight text-slate-900">{value}</CardTitle>
                        <CardDescription className="mt-1 text-slate-600">{description}</CardDescription>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-2.5 shadow-sm">
                        <Icon className="h-5 w-5 text-sky-700" />
                    </div>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-700">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    Seguimiento en tiempo casi real
                </div>
            </CardContent>
        </Card>
    );
}
