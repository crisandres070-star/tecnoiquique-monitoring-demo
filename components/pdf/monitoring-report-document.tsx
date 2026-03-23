import {
    Document,
    Page,
    StyleSheet,
    Text,
    View,
} from "@react-pdf/renderer";

import type { MonitoringPdfReportData } from "@/lib/pdf-report-data";

const styles = StyleSheet.create({
    page: {
        backgroundColor: "#F8FAFC",
        color: "#0F172A",
        fontSize: 10,
        lineHeight: 1.45,
        paddingTop: 34,
        paddingBottom: 42,
        paddingHorizontal: 30,
    },
    header: {
        backgroundColor: "#0F172A",
        borderRadius: 18,
        color: "#FFFFFF",
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 18,
        paddingHorizontal: 20,
        paddingVertical: 18,
    },
    brand: {
        color: "#93C5FD",
        fontSize: 10,
        marginBottom: 6,
        textTransform: "uppercase",
    },
    title: {
        fontSize: 22,
        fontWeight: 700,
        marginBottom: 6,
    },
    subtitle: {
        color: "#CBD5E1",
        fontSize: 10,
        maxWidth: 290,
    },
    headerMeta: {
        alignItems: "flex-end",
        gap: 6,
        maxWidth: 180,
    },
    liveBadge: {
        backgroundColor: "#DBEAFE",
        borderRadius: 999,
        color: "#1D4ED8",
        fontSize: 9,
        fontWeight: 700,
        paddingHorizontal: 10,
        paddingVertical: 4,
        textTransform: "uppercase",
    },
    metaText: {
        color: "#E2E8F0",
        fontSize: 9,
        textAlign: "right",
    },
    section: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        marginBottom: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    sectionTitle: {
        color: "#0F172A",
        fontSize: 12,
        fontWeight: 700,
        marginBottom: 8,
    },
    paragraph: {
        color: "#334155",
        fontSize: 10,
    },
    kpiGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginTop: 8,
    },
    kpiCard: {
        backgroundColor: "#EFF6FF",
        borderRadius: 12,
        marginBottom: 10,
        minHeight: 76,
        paddingHorizontal: 12,
        paddingVertical: 10,
        width: "48%",
    },
    kpiLabel: {
        color: "#475569",
        fontSize: 9,
        marginBottom: 6,
        textTransform: "uppercase",
    },
    kpiValue: {
        color: "#0F172A",
        fontSize: 16,
        fontWeight: 700,
        marginBottom: 4,
    },
    kpiDescription: {
        color: "#64748B",
        fontSize: 9,
    },
    rowHeader: {
        backgroundColor: "#E2E8F0",
        borderRadius: 8,
        flexDirection: "row",
        marginBottom: 6,
        paddingHorizontal: 10,
        paddingVertical: 8,
    },
    rowHeaderText: {
        color: "#334155",
        fontSize: 8.5,
        fontWeight: 700,
        textTransform: "uppercase",
    },
    tableRow: {
        borderBottomColor: "#E2E8F0",
        borderBottomWidth: 1,
        flexDirection: "row",
        paddingHorizontal: 10,
        paddingVertical: 8,
    },
    cellSensor: {
        width: "32%",
    },
    cellCategory: {
        width: "16%",
    },
    cellValue: {
        width: "16%",
        textAlign: "right",
    },
    cellStatus: {
        width: "14%",
        textAlign: "right",
    },
    cellUtilization: {
        width: "10%",
        textAlign: "right",
    },
    cellUpdated: {
        width: "12%",
        textAlign: "right",
    },
    cellText: {
        color: "#0F172A",
        fontSize: 9,
    },
    cellMuted: {
        color: "#64748B",
        fontSize: 8.5,
    },
    alertCard: {
        backgroundColor: "#FFF1F2",
        borderRadius: 12,
        marginBottom: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    alertHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 4,
    },
    alertTitle: {
        color: "#881337",
        fontSize: 10,
        fontWeight: 700,
    },
    alertSeverity: {
        color: "#BE123C",
        fontSize: 8.5,
        fontWeight: 700,
        textTransform: "uppercase",
    },
    trendRow: {
        borderBottomColor: "#E2E8F0",
        borderBottomWidth: 1,
        flexDirection: "row",
        paddingHorizontal: 8,
        paddingVertical: 7,
    },
    trendHour: {
        width: "14%",
    },
    trendValue: {
        width: "21.5%",
        textAlign: "right",
    },
    footer: {
        bottom: 20,
        color: "#64748B",
        fontSize: 8.5,
        left: 30,
        position: "absolute",
        right: 30,
        textAlign: "center",
    },
    emptyState: {
        color: "#64748B",
        fontSize: 9,
    },
});

interface MonitoringReportDocumentProps {
    report: MonitoringPdfReportData;
}

export function MonitoringReportDocument({ report }: MonitoringReportDocumentProps) {
    return (
        <Document title={report.reportTitle} author={report.platformName} subject="Monitoreo operacional">
            <Page size="A4" style={styles.page}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.brand}>{report.platformName}</Text>
                        <Text style={styles.title}>{report.reportTitle}</Text>
                        <Text style={styles.subtitle}>
                            Resumen ejecutivo de caudales, niveles, alertas y tendencias para presentacion comercial y tecnica.
                        </Text>
                    </View>

                    <View style={styles.headerMeta}>
                        <Text style={styles.liveBadge}>En vivo</Text>
                        <Text style={styles.metaText}>Exportado: {report.exportedAt}</Text>
                        <Text style={styles.metaText}>Lectura: {report.fetchedAt}</Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Resumen ejecutivo</Text>
                    <Text style={styles.paragraph}>{report.executiveSummary}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>KPIs principales</Text>
                    <View style={styles.kpiGrid}>
                        {report.kpis.map((item) => (
                            <View key={item.label} style={styles.kpiCard}>
                                <Text style={styles.kpiLabel}>{item.label}</Text>
                                <Text style={styles.kpiValue}>{item.value}</Text>
                                <Text style={styles.kpiDescription}>{item.description}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Estado operacional</Text>
                    <View style={styles.kpiGrid}>
                        {report.statusBreakdown.map((item) => (
                            <View key={item.label} style={styles.kpiCard}>
                                <Text style={styles.kpiLabel}>{item.label}</Text>
                                <Text style={styles.kpiValue}>{item.value}</Text>
                                <Text style={styles.kpiDescription}>{item.description}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={styles.section} wrap={false}>
                    <Text style={styles.sectionTitle}>Sensores clave</Text>
                    <View style={styles.rowHeader}>
                        <Text style={[styles.rowHeaderText, styles.cellSensor]}>Sensor</Text>
                        <Text style={[styles.rowHeaderText, styles.cellCategory]}>Categoria</Text>
                        <Text style={[styles.rowHeaderText, styles.cellValue]}>Lectura</Text>
                        <Text style={[styles.rowHeaderText, styles.cellStatus]}>Estado</Text>
                        <Text style={[styles.rowHeaderText, styles.cellUtilization]}>Uso</Text>
                        <Text style={[styles.rowHeaderText, styles.cellUpdated]}>Actualizacion</Text>
                    </View>
                    {report.keySensors.map((sensor) => (
                        <View key={sensor.name} style={styles.tableRow}>
                            <Text style={[styles.cellText, styles.cellSensor]}>{sensor.name}</Text>
                            <Text style={[styles.cellMuted, styles.cellCategory]}>{sensor.category}</Text>
                            <Text style={[styles.cellText, styles.cellValue]}>{sensor.reading}</Text>
                            <Text style={[styles.cellText, styles.cellStatus]}>{sensor.status}</Text>
                            <Text style={[styles.cellText, styles.cellUtilization]}>{sensor.utilization}</Text>
                            <Text style={[styles.cellMuted, styles.cellUpdated]}>{sensor.updated}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Alertas criticas</Text>
                    {report.criticalAlerts.length === 0 ? (
                        <Text style={styles.emptyState}>No hay alertas activas al momento de exportar.</Text>
                    ) : (
                        report.criticalAlerts.map((alert) => (
                            <View key={`${alert.sensorName}-${alert.timestamp}`} style={styles.alertCard}>
                                <View style={styles.alertHeader}>
                                    <Text style={styles.alertTitle}>{alert.sensorName}: {alert.title}</Text>
                                    <Text style={styles.alertSeverity}>{alert.severity}</Text>
                                </View>
                                <Text style={styles.paragraph}>{alert.description}</Text>
                                <Text style={styles.cellMuted}>{alert.timestamp}</Text>
                            </View>
                        ))
                    )}
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Tendencias resumidas</Text>
                    <View style={styles.rowHeader}>
                        <Text style={[styles.rowHeaderText, styles.trendHour]}>Hora</Text>
                        <Text style={[styles.rowHeaderText, styles.trendValue]}>Monumental</Text>
                        <Text style={[styles.rowHeaderText, styles.trendValue]}>Fedora</Text>
                        <Text style={[styles.rowHeaderText, styles.trendValue]}>S-19</Text>
                        <Text style={[styles.rowHeaderText, styles.trendValue]}>Piscina</Text>
                    </View>
                    {report.trendSummary.map((point) => (
                        <View key={point.hour} style={styles.trendRow}>
                            <Text style={[styles.cellText, styles.trendHour]}>{point.hour}</Text>
                            <Text style={[styles.cellText, styles.trendValue]}>{point.totalMonumental}</Text>
                            <Text style={[styles.cellText, styles.trendValue]}>{point.totalFedoraRiego}</Text>
                            <Text style={[styles.cellText, styles.trendValue]}>{point.caudalS19}</Text>
                            <Text style={[styles.cellText, styles.trendValue]}>{point.poolLevel}</Text>
                        </View>
                    ))}
                </View>

                <Text fixed style={styles.footer}>
                    {report.footerNote}
                </Text>
            </Page>
        </Document>
    );
}