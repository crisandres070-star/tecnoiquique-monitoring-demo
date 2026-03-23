import * as React from "react";

import { cn } from "@/lib/utils";

interface ProgressProps extends React.ComponentProps<"div"> {
    value?: number;
    indicatorClassName?: string;
}

function Progress({
    className,
    value = 0,
    indicatorClassName,
    ...props
}: ProgressProps) {
    const safeValue = Math.max(0, Math.min(100, value));

    return (
        <div
            data-slot="progress"
            className={cn("h-2.5 w-full overflow-hidden rounded-full bg-slate-100", className)}
            {...props}
        >
            <div
                className={cn(
                    "h-full rounded-full bg-sky-600 transition-all duration-500",
                    indicatorClassName
                )}
                style={{ width: `${safeValue}%` }}
            />
        </div>
    );
}

export { Progress };
