import type { ReactNode } from "react";

import { Sidebar } from "@/components/layout/sidebar";

interface PlatformShellProps {
    children: ReactNode;
}

export function PlatformShell({ children }: PlatformShellProps) {
    return (
        <div className="min-h-screen bg-slate-100/80 lg:flex">
            <Sidebar />
            <main className="flex-1">
                <div className="mx-auto w-full max-w-[1580px] px-4 py-5 sm:px-6 lg:px-8 lg:py-8 xl:px-10">{children}</div>
            </main>
        </div>
    );
}
