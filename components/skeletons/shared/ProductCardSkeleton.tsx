import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const ProductCardSkeleton = () => {
  return (
    <Card className="h-full overflow-hidden border-border">
      <CardHeader className="p-0">
        <AspectRatio ratio={1 / 1}>
          <Skeleton className="h-full w-full rounded-none" />
        </AspectRatio>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {/* Category/Brand */}
        <Skeleton className="h-3 w-1/3" />

        {/* Title */}
        <Skeleton className="h-4 w-3/4" />

        {/* Rating */}
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-3 w-3 rounded-full" />
          ))}
          <Skeleton className="h-3 w-8 ml-2" />
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-2">
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCardSkeleton;
