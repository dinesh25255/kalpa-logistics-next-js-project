import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import StatsCardSkeleton from "../shared/StatsCardSkeleton";
import TableSkeleton from "../shared/TableSkeleton";

const VendorBillingSkeleton = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-4 w-48" />
        </div>
        <Skeleton className="h-10 w-32" />
      </div>

      {/* Balance Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatsCardSkeleton />
        <StatsCardSkeleton />
        <StatsCardSkeleton />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Payment Methods */}
        <Card className="md:col-span-1">
          <CardHeader>
            <Skeleton className="h-6 w-40" />
          </CardHeader>
          <CardContent className="space-y-4">
            {[...Array(2)].map((_, i) => (
              <div
                key={i}
                className="p-4 border border-border rounded-lg space-y-3"
              >
                <div className="flex justify-between items-center">
                  <Skeleton className="h-8 w-12" />
                  <Skeleton className="h-4 w-4 rounded-full" />
                </div>
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-3 w-24" />
              </div>
            ))}
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>

        {/* Transaction History */}
        <Card className="md:col-span-2">
          <CardHeader>
            <Skeleton className="h-6 w-40" />
          </CardHeader>
          <CardContent>
            <TableSkeleton rowCount={6} columnCount={4} showCheckbox={false} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendorBillingSkeleton;
