"use client";

import {
    AlarmClock,
    BarChart3,
    Gauge,
    LocateFixed,
    LogOut,
    Menu,
    MonitorSmartphone,
    Settings,
    Sheet,
    X,
} from "lucide-react";
import { useState } from "react";

import { SidebarItem } from "@/components/layout/sidebar-item";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { href: "/dashboard", label: "Dashboard", icon: Gauge },
    { href: "/operacion-completa", label: "Operacion completa", icon: Gauge },
    { href: "/graficos", label: "Graficos", icon: BarChart3 },
    { href: "/reportes", label: "Reportes", icon: Sheet },
    { href: "/alarmas", label: "Alarmas", icon: AlarmClock },
    { href: "/monitoreo-ip", label: "Monitoreo IP", icon: MonitorSmartphone },
    { href: "/ubicacion", label: "Ubicacion", icon: LocateFixed },
    { href: "/configuracion", label: "Configuracion", icon: Settings },
] as const;

interface SidebarContentProps {
    onNavigate?: () => void;
}

function SidebarContent({ onNavigate }: SidebarContentProps) {
    return (
        <div className="flex h-full flex-col">
            <div className="border-b border-slate-800/90 bg-gradient-to-b from-slate-800/40 to-transparent px-4 py-6">
                <p className="text-xl font-semibold tracking-tight text-white">Tecnoiquique</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                    Supervisor
                </p>
            </div>

            <nav className="flex-1 space-y-1.5 px-3 py-5">
                {NAV_ITEMS.map((item) => (
                    <SidebarItem
                        key={item.href}
                        href={item.href}
                        label={item.label}
                        icon={item.icon}
                        onNavigate={onNavigate}
                    />
                ))}
            </nav>

            <div className="border-t border-slate-800/90 bg-slate-900/70 p-3">
                <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                >
                    <LogOut className="h-4.5 w-4.5 text-slate-400" />
                    Cerrar sesion
                </button>
            </div>
        </div>
    );
}

export function Sidebar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            <aside className="hidden w-72 shrink-0 border-r border-slate-800/90 bg-gradient-to-b from-slate-900 to-slate-950 lg:block">
                <SidebarContent />
            </aside>

            <div className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold text-slate-900">Tecnoiquique</p>
                        <p className="text-xs text-slate-500">Supervisor</p>
                    </div>
                    <Button variant="secondary" size="icon" onClick={() => setMobileOpen(true)}>
                        <Menu className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div
                className={cn(
                    "fixed inset-0 z-40 bg-slate-950/50 transition-opacity lg:hidden",
                    mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
                )}
                onClick={() => setMobileOpen(false)}
            />
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-slate-900 to-slate-950 shadow-2xl transition-transform lg:hidden",
                    mobileOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="flex items-center justify-between border-b border-slate-800/90 px-4 py-3">
                    <p className="text-sm font-semibold text-white">Navegacion</p>
                    <Button variant="ghost" size="icon" className="text-slate-300" onClick={() => setMobileOpen(false)}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
                <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </aside>
        </>
    );
}
