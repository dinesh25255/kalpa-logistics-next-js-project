import { Skeleton } from "@/components/ui/skeleton";
import StatsCardSkeleton from "../shared/StatsCardSkeleton";
import ChartSkeleton from "../shared/ChartSkeleton";

const AdminAnalyticsSkeleton = () => {
  return (
    <div className="space-y-6 p-6">
      <div className="space-y-2">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-4 w-32" />
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <StatsCardSkeleton key={i} />
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>

      {/* Secondary Charts */}
      <div className="grid gap-4 md:grid-cols-3">
        <ChartSkeleton className="h-[300px]" />
        <ChartSkeleton className="h-[300px]" />
        <ChartSkeleton className="h-[300px]" />
      </div>
    </div>
  );
};

export default AdminAnalyticsSkeleton;
