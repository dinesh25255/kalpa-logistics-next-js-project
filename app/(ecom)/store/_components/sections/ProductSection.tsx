"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Filter,
  SlidersHorizontal,
  ChevronDown,
  X,
  Grid3X3,
  LayoutGrid,
} from "lucide-react";
import { Product } from "../../types";
import { ProductCard } from "../ProductCard";
import { useState, useEffect, useMemo } from "react";
import { ProductGridSkeleton } from "../SkeletonLoaders";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";

interface ProductsSectionProps {
  products: Product[];
  categories: string[];
}

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "popular", label: "Most Popular" },
];

const ratingFilters = [4, 3, 2, 1];

export const ProductsSection = ({
  products,
  categories,
}: ProductsSectionProps) => {
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [showDiscount, setShowDiscount] = useState(false);
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price filter
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Rating filter
    if (minRating) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // Discount filter
    if (showDiscount) {
      result = result.filter((p) => p.discount);
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }

    return result;
  }, [products, selectedCategory, sortBy, priceRange, minRating, showDiscount]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const clearFilters = () => {
    setSelectedCategory("All");
    setPriceRange([0, 10000]);
    setMinRating(null);
    setShowDiscount(false);
  };

  const activeFiltersCount = [
    selectedCategory !== "All",
    priceRange[0] > 0 || priceRange[1] < 10000,
    minRating !== null,
    showDiscount,
  ].filter(Boolean).length;

  if (loading) {
    return (
      <div className="kalpa-section">
        <ProductGridSkeleton count={12} />
      </div>
    );
  }

  return (
    <div className="kalpa-section">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="w-4 h-4" />
            Filters
            {activeFiltersCount > 0 && (
              <span className="ml-1 px-2 py-0.5 bg-orange-500 text-white text-xs rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </Button>
          <span className="text-sm text-muted-foreground">
            {filteredProducts.length} products
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1 bg-gray-100 dark:bg-muted rounded-lg p-1">
            <button
              onClick={() => setGridCols(3)}
              className={`p-1.5 rounded transition-colors ${
                gridCols === 3
                  ? "bg-orange-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-muted-foreground/20"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setGridCols(4)}
              className={`p-1.5 rounded transition-colors ${
                gridCols === 4
                  ? "bg-orange-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-muted-foreground/20"
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
          </div>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SlidersHorizontal className="w-4 h-4 mr-2 text-orange-600 dark:text-orange-500" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="bg-white dark:bg-card rounded-xl border border-gray-100 dark:border-border p-4 md:p-6 mb-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-foreground">
                  Filters
                </h3>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-orange-600 dark:text-orange-500 hover:underline font-medium"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Category */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">
                    Category
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                          selectedCategory === cat
                            ? "bg-orange-500 text-white"
                            : "bg-gray-100 dark:bg-muted text-gray-700 dark:text-muted-foreground hover:bg-gray-200 dark:hover:bg-muted/80"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">
                    Price Range
                  </label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={10000}
                    step={100}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Rs. {priceRange[0]}</span>
                    <span>Rs. {priceRange[1]}</span>
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">
                    Minimum Rating
                  </label>
                  <div className="space-y-2">
                    {ratingFilters.map((rating) => (
                      <button
                        key={rating}
                        onClick={() =>
                          setMinRating(minRating === rating ? null : rating)
                        }
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                          minRating === rating
                            ? "bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-500 font-medium"
                            : "hover:bg-gray-100 dark:hover:bg-muted"
                        }`}
                      >
                        {"★".repeat(rating)}
                        {"☆".repeat(5 - rating)}
                        <span className="text-muted-foreground">& up</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Other */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">
                    Other
                  </label>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="discount"
                      checked={showDiscount}
                      onCheckedChange={(checked) =>
                        setShowDiscount(checked as boolean)
                      }
                    />
                    <label
                      htmlFor="discount"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      On Sale Only
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            No products found matching your filters.
          </p>
          <Button variant="outline" onClick={clearFilters}>
            Clear Filters
          </Button>
        </div>
      ) : (
        <>
          <div
            className={`grid grid-cols-2 gap-4 md:gap-6 ${
              gridCols === 3
                ? "md:grid-cols-3"
                : "md:grid-cols-3 lg:grid-cols-4"
            }`}
          >
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {/* Load More */}
          {hasMore && (
            <div className="flex justify-center mt-8">
              <Button
                variant="outline"
                onClick={() => setVisibleCount((prev) => prev + 12)}
                className="px-8"
              >
                Load More Products
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
