import { DatabaseZap } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function EmptyState() {
    return (
        <Card className="mx-auto max-w-2xl border-dashed">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <DatabaseZap className="h-5 w-5 text-slate-500" />
                    Sin datos de monitoreo disponibles
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-slate-600">
                    No se recibieron lecturas en este momento. Cuando se conecte la fuente de datos real,
                    esta vista mostrara sensores, historico y alertas automaticamente.
                </p>
            </CardContent>
        </Card>
    );
}
