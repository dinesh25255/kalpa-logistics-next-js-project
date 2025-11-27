import { Skeleton } from "@/components/ui/skeleton";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const ImageGallerySkeleton = () => {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl overflow-hidden border border-border bg-muted">
        <AspectRatio ratio={1 / 1}>
          <Skeleton className="h-full w-full" />
        </AspectRatio>
      </div>
      <div className="flex gap-4 overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-20 w-20 rounded-lg shrink-0" />
        ))}
      </div>
    </div>
  );
};

export default ImageGallerySkeleton;
