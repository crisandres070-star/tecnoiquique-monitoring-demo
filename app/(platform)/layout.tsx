import type { ReactNode } from "react";

import { PlatformShell } from "@/components/layout/platform-shell";

interface PlatformLayoutProps {
    children: ReactNode;
}

export default function PlatformLayout({ children }: PlatformLayoutProps) {
    return <PlatformShell>{children}</PlatformShell>;
}
