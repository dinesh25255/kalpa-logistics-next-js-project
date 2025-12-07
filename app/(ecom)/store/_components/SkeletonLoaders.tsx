import { motion } from "framer-motion";

export const ProductCardSkeleton = () => (
  <div className="kalpa-card overflow-hidden">
    <div className="aspect-square skeleton-shimmer" />
    <div className="p-4 space-y-3">
      <div className="h-4 skeleton-shimmer w-3/4" />
      <div className="h-4 skeleton-shimmer w-1/2" />
      <div className="flex gap-2">
        <div className="h-3 skeleton-shimmer w-12" />
        <div className="h-3 skeleton-shimmer w-16" />
      </div>
      <div className="h-5 skeleton-shimmer w-24" />
    </div>
  </div>
);

export const CollectionCardSkeleton = () => (
  <div className="kalpa-card overflow-hidden">
    <div className="aspect-3/2 skeleton-shimmer" />
    <div className="p-4 space-y-2">
      <div className="h-5 skeleton-shimmer w-3/4" />
      <div className="h-4 skeleton-shimmer w-1/3" />
    </div>
  </div>
);

export const ReviewSkeleton = () => (
  <div className="kalpa-card p-4 space-y-4">
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full skeleton-shimmer" />
      <div className="flex-1 space-y-2">
        <div className="h-4 skeleton-shimmer w-32" />
        <div className="h-3 skeleton-shimmer w-24" />
      </div>
    </div>
    <div className="space-y-2">
      <div className="h-4 skeleton-shimmer w-full" />
      <div className="h-4 skeleton-shimmer w-3/4" />
    </div>
  </div>
);

export const PromotionSkeleton = () => (
  <div className="h-48 md:h-56 skeleton-shimmer rounded-xl" />
);

export const ProductGridSkeleton = ({ count = 8 }: { count?: number }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
    {[...Array(count)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: i * 0.05 }}
      >
        <ProductCardSkeleton />
      </motion.div>
    ))}
  </div>
);

export const CollectionGridSkeleton = ({ count = 6 }: { count?: number }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
    {[...Array(count)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: i * 0.05 }}
      >
        <CollectionCardSkeleton />
      </motion.div>
    ))}
  </div>
);

export const ReviewListSkeleton = ({ count = 5 }: { count?: number }) => (
  <div className="space-y-4">
    {[...Array(count)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: i * 0.05 }}
      >
        <ReviewSkeleton />
      </motion.div>
    ))}
  </div>
);
