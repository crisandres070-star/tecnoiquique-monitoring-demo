"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface SidebarItemProps {
    href: string;
    label: string;
    icon: LucideIcon;
    onNavigate?: () => void;
}

export function SidebarItem({ href, label, icon: Icon, onNavigate }: SidebarItemProps) {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            onClick={onNavigate}
            className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                    ? "bg-slate-700/90 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
            )}
        >
            {isActive && <span className="absolute left-1 top-2.5 bottom-2.5 w-1 rounded-full bg-cyan-300" />}
            <Icon
                className={cn(
                    "h-4.5 w-4.5 transition-transform duration-200",
                    isActive ? "text-cyan-300" : "text-slate-400 group-hover:text-cyan-300"
                )}
            />
            {label}
        </Link>
    );
}
