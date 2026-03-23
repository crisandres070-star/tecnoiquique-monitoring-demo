import { AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ErrorStateProps {
    message: string;
    onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
    return (
        <Card className="mx-auto max-w-2xl border-rose-200 bg-rose-50/40">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-rose-900">
                    <AlertCircle className="h-5 w-5" />
                    No fue posible cargar la fuente de datos real
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-rose-900/90">{message}</p>
                <div>
                    <Button variant="secondary" onClick={onRetry}>
                        Reintentar carga
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
