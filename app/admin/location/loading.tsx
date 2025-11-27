import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-9 w-[300px] mb-2" />
        <Skeleton className="h-5 w-[200px]" />
      </div>
      <div className="space-y-4">
        <Skeleton className="h-10 w-[400px]" />
        <div className="rounded-md border p-4">
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
