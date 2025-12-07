"usec client";
import { motion } from "framer-motion";
import { ChevronRight, Sparkles, TrendingUp, Clock } from "lucide-react";
import { Product, Promotion, Collection } from "../../types";
import { ProductCard } from "../ProductCard";
import { useEffect, useState } from "react";
import {
  PromotionSkeleton,
  ProductGridSkeleton,
  CollectionGridSkeleton,
} from "../SkeletonLoaders";

interface HomeSectionProps {
  products: Product[];
  collections: Collection[];
  promotions: Promotion[];
  onTabChange: (tab: string) => void;
}

export const HomeSection = ({
  products,
  collections,
  promotions,
  onTabChange,
}: HomeSectionProps) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const bestSellers = products.filter((p) => p.isBestSeller);
  const newArrivals = products.filter((p) => p.isNew);
  const featuredCollections = collections.slice(0, 4);

  if (loading) {
    return (
      <div className="kalpa-section space-y-12">
        <PromotionSkeleton />
        <ProductGridSkeleton count={4} />
        <CollectionGridSkeleton count={4} />
      </div>
    );
  }

  return (
    <div className="kalpa-section space-y-12">
      {/* Promotions Carousel */}
      {promotions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src={promotions[0].image}
              alt={promotions[0].title}
              className="w-full h-48 md:h-56 lg:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-r from-foreground/80 to-transparent flex items-center">
              <div className="p-6 md:p-10 max-w-lg">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500 text-white text-sm font-medium mb-3 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  Limited Offer
                </span>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground mb-2">
                  {promotions[0].title}
                </h2>
                <p className="text-primary-foreground/90 mb-4">
                  {promotions[0].description}
                </p>
                <button className="px-5 py-2.5 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors shadow-sm">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Best Sellers */}
      {bestSellers.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-50 dark:bg-orange-500/10">
                <TrendingUp className="w-5 h-5 text-orange-600 dark:text-orange-500" />
              </div>
              <div>
                <h2 className="kalpa-heading text-xl md:text-2xl">
                  Best Sellers
                </h2>
                <p className="text-sm text-muted-foreground">
                  Most popular products from this store
                </p>
              </div>
            </div>
            <button
              onClick={() => onTabChange("products")}
              className="flex items-center gap-1 text-orange-600 dark:text-orange-500 font-medium text-sm hover:underline"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {bestSellers.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </motion.section>
      )}

      {/* Featured Collections */}
      {featuredCollections.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="kalpa-heading text-xl md:text-2xl">
                Featured Collections
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Curated selections for you
              </p>
            </div>
            <button
              onClick={() => onTabChange("collections")}
              className="flex items-center gap-1 text-orange-600 dark:text-orange-500 font-medium text-sm hover:underline"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredCollections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group bg-white dark:bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer border border-gray-100 dark:border-border"
              >
                <div className="relative aspect-4/3 overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-foreground/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-semibold text-primary-foreground text-lg">
                      {collection.name}
                    </h3>
                    <p className="text-primary-foreground/80 text-sm">
                      {collection.productCount} Products
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-kalpa-info/10">
                <Clock className="w-5 h-5 text-cyan-600 dark:text-cyan-500" />
              </div>
              <div>
                <h2 className="kalpa-heading text-xl md:text-2xl">
                  New Arrivals
                </h2>
                <p className="text-sm text-muted-foreground">
                  Fresh additions to the store
                </p>
              </div>
            </div>
            <button
              onClick={() => onTabChange("products")}
              className="flex items-center gap-1 text-orange-600 dark:text-orange-500 font-medium text-sm hover:underline"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
};
