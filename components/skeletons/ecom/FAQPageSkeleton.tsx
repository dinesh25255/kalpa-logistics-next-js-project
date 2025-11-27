import { Skeleton } from "@/components/ui/skeleton";

const FAQPageSkeleton = () => {
  return (
    <div className="container mx-auto px-4 py-8 md:px-8 lg:px-16 max-w-3xl">
      <div className="text-center space-y-4 mb-12">
        <Skeleton className="h-10 w-48 mx-auto" />
        <Skeleton className="h-4 w-2/3 mx-auto" />
      </div>

      <div className="space-y-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="border border-border rounded-lg p-4">
            <div className="flex justify-between items-center">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-4 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQPageSkeleton;
