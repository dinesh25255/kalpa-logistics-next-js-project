import { Skeleton } from "@/components/ui/skeleton";
import ProductCardSkeleton from "../shared/ProductCardSkeleton";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const HomePageSkeleton = () => {
  return (
    <div className="px-4 md:px-8 lg:px-16 space-y-12 py-8">
      {/* Hero Section */}
      <div className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
        <Skeleton className="w-full h-full" />
      </div>

      {/* Category Grid */}
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex flex-col items-center space-y-2">
              <Skeleton className="h-24 w-24 rounded-full" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="relative h-[300px] rounded-xl overflow-hidden"
          >
            <Skeleton className="w-full h-full" />
          </div>
        ))}
      </div>

      {/* Promotional Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="h-[250px] rounded-xl overflow-hidden">
            <Skeleton className="w-full h-full" />
          </div>
        ))}
      </div>

      {/* Featured Products Carousel */}
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePageSkeleton;
