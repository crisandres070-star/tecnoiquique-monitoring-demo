import { Skeleton } from "@/components/ui/skeleton";

export function DashboardLoading() {
    return (
        <div className="space-y-6">
            <Skeleton className="h-40 w-full rounded-2xl" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Skeleton className="h-32 w-full rounded-2xl" />
                <Skeleton className="h-32 w-full rounded-2xl" />
                <Skeleton className="h-32 w-full rounded-2xl" />
                <Skeleton className="h-32 w-full rounded-2xl" />
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <Skeleton className="h-60 w-full rounded-2xl" />
                <Skeleton className="h-60 w-full rounded-2xl" />
                <Skeleton className="h-60 w-full rounded-2xl" />
            </div>
        </div>
    );
}
