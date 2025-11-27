import { Skeleton } from "@/components/ui/skeleton";

const ListItemSkeleton = () => {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-lg" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
      <div className="text-right space-y-2">
        <Skeleton className="h-4 w-16 ml-auto" />
        <Skeleton className="h-5 w-20 rounded-full ml-auto" />
      </div>
    </div>
  );
};

export default ListItemSkeleton;
