"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Grid3X3,
  LayoutGrid,
  SlidersHorizontal,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  mockCollections,
  mockProducts,
  mockVendor,
} from "../../../data/mockdata";
import { ProductCard } from "../../../_components/ProductCard";
import { useParams } from "next/navigation";
import Link from "next/link";

const CollectionDetail = () => {
  const { collectionId } = useParams();
  const [sortBy, setSortBy] = useState("featured");
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  const collection =
    mockCollections.find((c) => c.id === collectionId) || mockCollections[0];

  // Mock: filter products for this collection
  const collectionProducts = mockProducts.slice(
    0,
    collection.productCount > mockProducts.length
      ? mockProducts.length
      : collection.productCount
  );

  const sortedProducts = [...collectionProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "newest":
        return a.isNew ? -1 : 1;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background">
      {/* Header - Fixed with proper spacing */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-28 z-100 bg-white/60 dark:bg-card/60 backdrop-blur-md border-b shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center gap-3">
            <Link href={`/store/${mockVendor.id}`}>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1 min-w-0">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-foreground truncate">
                {collection.name}
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1.5">
                <Package className="h-3.5 w-3.5" />
                {collection.productCount} Products
              </p>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="relative h-48 sm:h-56 md:h-64 overflow-hidden"
      >
        <img
          src={collection.image}
          alt={collection.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pb-6 sm:pb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
                {collection.name}
              </h2>
              <p className="text-white/90 text-sm sm:text-base">
                Discover our curated selection
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-card rounded-xl border border-gray-100 dark:border-border p-4 mb-6 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-1 bg-orange-500 rounded-full" />
              <p className="text-sm font-medium text-gray-900 dark:text-foreground">
                {sortedProducts.length}{" "}
                {sortedProducts.length === 1 ? "Product" : "Products"}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Grid Toggle */}
              <div className="hidden md:flex items-center gap-1 bg-gray-100 dark:bg-muted rounded-lg p-1">
                <Button
                  variant={gridCols === 3 ? "default" : "ghost"}
                  size="icon"
                  className={`h-8 w-8 ${
                    gridCols === 3
                      ? "bg-orange-500 hover:bg-orange-600 text-white"
                      : "hover:bg-gray-200 dark:hover:bg-muted-foreground/20"
                  }`}
                  onClick={() => setGridCols(3)}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={gridCols === 4 ? "default" : "ghost"}
                  size="icon"
                  className={`h-8 w-8 ${
                    gridCols === 4
                      ? "bg-orange-500 hover:bg-orange-600 text-white"
                      : "hover:bg-gray-200 dark:hover:bg-muted-foreground/20"
                  }`}
                  onClick={() => setGridCols(4)}
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
              </div>

              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] h-10 border-gray-200 dark:border-border">
                  <SlidersHorizontal className="h-4 w-4 mr-2 text-orange-600 dark:text-orange-500" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </motion.div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={sortBy + gridCols}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`grid grid-cols-2 gap-4 sm:gap-5 ${
              gridCols === 3 ? "md:grid-cols-3" : "md:grid-cols-4"
            }`}
          >
            {sortedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <ProductCard product={product} index={index} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {sortedProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-white dark:bg-card rounded-xl border border-gray-100 dark:border-border"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center">
              <Package className="h-8 w-8 text-orange-600 dark:text-orange-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-foreground mb-2">
              No Products Found
            </h3>
            <p className="text-muted-foreground mb-6">
              This collection doesn't have any products yet.
            </p>
            <Link href={`/store/${mockVendor.id}`}>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                Browse All Products
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CollectionDetail;
