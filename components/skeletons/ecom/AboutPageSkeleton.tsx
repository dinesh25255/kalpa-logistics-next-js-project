import { Skeleton } from "@/components/ui/skeleton";

const AboutPageSkeleton = () => {
  return (
    <div className="container mx-auto px-4 py-8 md:px-8 lg:px-16 space-y-12">
      <div className="text-center space-y-4">
        <Skeleton className="h-10 w-64 mx-auto" />
        <Skeleton className="h-4 w-1/2 mx-auto" />
      </div>

      <Skeleton className="w-full h-[400px] rounded-2xl" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    </div>
  );
};

export default AboutPageSkeleton;
