# Plataforma de Monitoreo Operacional

Demo profesional para presentacion comercial y tecnica de monitoreo de caudales y niveles.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Componentes estilo shadcn/ui (base reusable en components/ui)
- Recharts
- lucide-react

## Ejecucion local

1. Instalar dependencias:

	npm install

2. Iniciar entorno de desarrollo:

	npm run dev

3. Abrir en navegador:

	http://localhost:3000

## Scripts utiles

- npm run dev: servidor de desarrollo
- npm run lint: validacion ESLint
- npm run build: compilacion de produccion
- npm run start: ejecucion de build local

## Estructura principal

- app/page.tsx: redireccion a /dashboard
- app/(platform)/layout.tsx: layout principal con shell de plataforma
- app/(platform)/dashboard/page.tsx: dashboard en vivo
- app/(platform)/graficos/page.tsx: analitica visual
- app/(platform)/reportes/page.tsx: reporteria avanzada (placeholder pro)
- app/(platform)/alarmas/page.tsx: centro de alarmas
- app/(platform)/monitoreo-ip/page.tsx: estado de conectividad IP
- app/(platform)/ubicacion/page.tsx: vista de sectores y ubicacion
- app/(platform)/configuracion/page.tsx: configuracion del sistema
- app/api/monitoring/live/route.ts: endpoint interno de pruebas/proxy
- app/api/reports/monitoring-pdf/route.ts: generacion de PDF ejecutivo
- components/layout/platform-shell.tsx: contenedor principal de la plataforma
- components/layout/sidebar.tsx: sidebar corporativo con version mobile
- components/layout/sidebar-item.tsx: item reusable de navegacion
- components/dashboard/dashboard-header.tsx: encabezado ejecutivo
- components/dashboard/live-badge.tsx: estado en vivo y cadencia de refresco
- components/dashboard/kpi-card.tsx: tarjetas KPI resumen
- components/dashboard/sensor-card.tsx: tarjeta por sensor con progreso y estado
- components/dashboard/status-badge.tsx: badge visual por estado operativo
- components/dashboard/history-section.tsx: graficos historicos (area + linea)
- components/dashboard/alerts-section.tsx: panel de alertas y recomendaciones
- components/dashboard/error-state.tsx: estado de error elegante con reintento
- components/charts/flow-trend-chart.tsx: tendencia de caudales totales
- components/charts/critical-sensor-chart.tsx: tendencia del sensor critico
- components/charts/pool-level-chart.tsx: evolucion de nivel de piscina
- components/pdf/export-pdf-button.tsx: boton reusable para descarga de PDF
- components/pdf/monitoring-report-document.tsx: documento react-pdf corporativo
- lib/mock-data.ts: datos mock iniciales (sensores, historico, alertas)
- lib/live-monitoring-service.ts: motor mock live con variaciones realistas
- lib/monitoring-service.ts: orquestador hibrido mock/real con fallback
- lib/real-monitoring-service.ts: consumo de fuente real
- lib/monitoring-adapter.ts: transformacion de payload externo a contrato interno
- lib/pdf-report-data.ts: transformacion reusable del snapshot a reporte PDF
- lib/powerbi-ready.ts: transformacion tabular para futura integracion Power BI
- lib/env.ts: configuracion tipada de banderas y endpoints
- hooks/use-live-monitoring.ts: polling live encapsulado cada 5 segundos
- types/monitoring.ts: tipos de dominio

## Modo hibrido MOCK / REAL

El dashboard mantiene la misma UI y consume una sola interfaz de datos.

- Capa de orquestacion: `lib/monitoring-service.ts`
- Adaptador de datos externos: `lib/monitoring-adapter.ts`
- Servicio real: `lib/real-monitoring-service.ts`
- Configuracion de entorno: `lib/env.ts`
- API interna de pruebas/proxy: `app/api/monitoring/live/route.ts`

Flujo hibrido:

1. La UI llama a `getMonitoringSnapshot()`.
2. `NEXT_PUBLIC_DATA_SOURCE` decide si usa `mock` o `real`.
3. En `real`, se consulta el endpoint interno (`/api/monitoring/live`).
4. El route handler puede actuar como proxy a `MONITORING_REAL_ENDPOINT` y adapta la respuesta al contrato interno.
5. Si falla la fuente real y `NEXT_PUBLIC_REAL_FALLBACK_TO_MOCK=true`, se usa mock y se muestra aviso en UI.

## Variables de entorno

Copiar `.env.example` a `.env.local` y ajustar:

- `NEXT_PUBLIC_DATA_SOURCE=mock|real`
- `NEXT_PUBLIC_MONITORING_PROXY_ENDPOINT=/api/monitoring/live`
- `NEXT_PUBLIC_REAL_FALLBACK_TO_MOCK=true|false`
- `MONITORING_REAL_ENDPOINT=<url_upstream_real>`

Ejemplos:

Modo demo comercial (mock):

`NEXT_PUBLIC_DATA_SOURCE=mock`

Modo real con fallback:

`NEXT_PUBLIC_DATA_SOURCE=real`
`NEXT_PUBLIC_REAL_FALLBACK_TO_MOCK=true`
`MONITORING_REAL_ENDPOINT=https://sistema-interno.local/jsonRT`

## Actualizacion automatica cada 5 segundos

La actualizacion en vivo se implementa en dos capas:

1. `hooks/use-live-monitoring.ts` inicia un intervalo de 5000 ms y limpia correctamente al desmontar.
2. `lib/live-monitoring-service.ts` genera variaciones realistas dentro de limites min/max para evitar saltos absurdos.

Resultado:

- KPI y sensores se recalculan en cada ciclo.
- Se refrescan historicos y alertas.
- Se actualiza `lastUpdated` automaticamente.

## Como probar ambos modos

1. Mock:
	- Definir `NEXT_PUBLIC_DATA_SOURCE=mock`
	- Ejecutar `npm run dev`
	- Verificar que el dashboard carga como demo

2. Real (simulado con proxy interno):
	- Definir `NEXT_PUBLIC_DATA_SOURCE=real`
	- Dejar `MONITORING_REAL_ENDPOINT` vacio (o `/api/monitoring/live`)
	- Ejecutar `npm run dev`
	- Verificar funcionamiento hibrido y fallback si falla la fuente real

3. Real (upstream externo):
	- Definir `NEXT_PUBLIC_DATA_SOURCE=real`
	- Configurar `MONITORING_REAL_ENDPOINT` con la URL real
	- Si el upstream devuelve forma externa, el adaptador la transforma al contrato interno
	- Si falla y fallback esta activo, UI muestra aviso y usa mock

## Preparacion para jsonRT y Power BI

La implementacion real ya deja el punto de integracion para endpoints internos del cliente:

1. Conectar `MONITORING_REAL_ENDPOINT` a la salida disponible de jsonRT o gateway interno.
2. Ajustar mapeo en `lib/monitoring-adapter.ts` si la estructura real difiere.
3. Mantener intactos los componentes visuales, porque dependen solo de `types/monitoring.ts`.

La capa `lib/powerbi-ready.ts` deja lista la exportacion tabular para futura integracion con Power BI sin acoplar la UI a una fuente especifica.

## Exportacion a PDF

La demo incluye exportacion profesional a PDF desde el dashboard y la seccion de reportes.

Flujo:

1. El dashboard obtiene el snapshot live actual mediante `hooks/use-live-monitoring.ts`.
2. `components/pdf/export-pdf-button.tsx` envia ese snapshot a `app/api/reports/monitoring-pdf/route.ts`.
3. `lib/pdf-report-data.ts` construye un resumen ejecutivo reusable sin duplicar logica.
4. `components/pdf/monitoring-report-document.tsx` genera el documento usando `@react-pdf/renderer`.
5. El navegador descarga un PDF con KPIs, sensores clave, alertas y tendencias resumidas.

## Alcance de esta demo

- Incluye estados visuales, KPI, tabs, historico, alertas y responsive.
- No incluye login.
- No incluye scraping.
- No depende de API real en esta etapa.
