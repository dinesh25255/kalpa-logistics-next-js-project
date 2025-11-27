import { Skeleton } from "@/components/ui/skeleton";
import ImageGallerySkeleton from "../shared/ImageGallerySkeleton";
import { Button } from "@/components/ui/button";

const ProductDetailSkeleton = () => {
  return (
    <div className="container mx-auto px-4 py-8 md:px-8 lg:px-16">
      <Skeleton className="h-6 w-24 mb-6" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column - Images */}
        <ImageGallerySkeleton />

        {/* Right Column - Details */}
        <div className="space-y-8">
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-5 w-1/3" />

            <div className="flex items-center gap-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-5 w-5 rounded-full" />
                ))}
              </div>
              <Skeleton className="h-5 w-24" />
            </div>

            <Skeleton className="h-12 w-48" />
          </div>

          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>

          {/* Features */}
          <div className="space-y-3">
            <Skeleton className="h-6 w-32" />
            <ul className="space-y-2">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-4 w-1/2" />
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-6 pt-6 border-t border-border">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-border rounded-lg p-1">
                <Skeleton className="h-8 w-8" />
                <Skeleton className="h-8 w-12 mx-2" />
                <Skeleton className="h-8 w-8" />
              </div>
              <Skeleton className="h-5 w-32" />
            </div>

            <div className="flex gap-4">
              <Skeleton className="h-12 flex-1 rounded-md" />
              <Skeleton className="h-12 w-12 rounded-md" />
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-border">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="space-y-1">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-32" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailSkeleton;
