import { Badge } from "@/components/ui/badge";

interface LiveBadgeProps {
    pollingMs: number;
}

export function LiveBadge({ pollingMs }: LiveBadgeProps) {
    return (
        <Badge
            variant="info"
            className="gap-2 border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-800 shadow-[0_0_0_3px_rgba(16,185,129,0.12)]"
        >
            <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            En vivo • Actualizacion cada {Math.round(pollingMs / 1000)}s
        </Badge>
    );
}
