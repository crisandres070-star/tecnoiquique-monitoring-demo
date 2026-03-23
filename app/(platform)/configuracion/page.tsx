import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ConfiguracionPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Configuracion del Sistema</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">
                    Preferencias operacionales y parametros de continuidad preparados para futuras etapas.
                </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Frecuencia de actualizacion</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600">
                        Dashboard live cada 5 segundos, con opcion futura de perfiles por rol operativo.
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Umbrales de alerta</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600">
                        Definicion editable de limites por sensor para advertencia y criticidad.
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Integraciones futuras</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600">
                        Conexion con fuentes reales, exportacion operativa y capa de integracion Power BI.
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
