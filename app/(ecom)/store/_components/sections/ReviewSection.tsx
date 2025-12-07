"use client";
import { motion } from "framer-motion";
import { Star, ThumbsUp, Filter, PenLine } from "lucide-react";
import { Review, Vendor } from "../../types";
import { useState, useEffect } from "react";

import { ReviewListSkeleton } from "../SkeletonLoaders";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

interface ReviewsSectionProps {
  reviews: Review[];
  vendor: Vendor;
  ratingBreakdown: Record<number, number>;
}

export const ReviewsSection = ({
  reviews,
  vendor,
  ratingBreakdown,
}: ReviewsSectionProps) => {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [helpfulClicked, setHelpfulClicked] = useState<Set<string>>(new Set());

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const totalReviews = Object.values(ratingBreakdown).reduce(
    (a, b) => a + b,
    0
  );

  const filteredReviews =
    filter === "all"
      ? reviews
      : reviews.filter((r) => r.rating === parseInt(filter));

  const handleHelpful = (reviewId: string) => {
    setHelpfulClicked((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
  };

  if (loading) {
    return (
      <div className="kalpa-section">
        <ReviewListSkeleton count={5} />
      </div>
    );
  }

  return (
    <div className="kalpa-section">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Rating Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-card rounded-xl border border-gray-100 dark:border-border p-6 shadow-sm"
        >
          <h2 className="font-semibold text-gray-900 dark:text-foreground mb-4">
            Customer Reviews
          </h2>

          {/* Overall Rating */}
          <div className="text-center mb-6">
            <p className="text-5xl font-bold mb-2">{vendor.rating}</p>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(vendor.rating)
                      ? "text-orange-500 fill-orange-500"
                      : "text-gray-300 dark:text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Based on {totalReviews.toLocaleString()} reviews
            </p>
          </div>

          {/* Rating Breakdown */}
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = ratingBreakdown[star] || 0;
              const percentage =
                totalReviews > 0 ? (count / totalReviews) * 100 : 0;

              return (
                <button
                  key={star}
                  onClick={() =>
                    setFilter(
                      filter === star.toString() ? "all" : star.toString()
                    )
                  }
                  className={`w-full flex items-center gap-3 group ${
                    filter === star.toString()
                      ? "opacity-100"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <span className="text-sm font-medium w-8">{star}★</span>
                  <Progress
                    value={percentage}
                    className="flex-1 h-2 bg-gray-200 dark:bg-gray-700"
                    indicatorClassName="bg-orange-500"
                  />
                  <span className="text-sm text-muted-foreground w-12 text-right">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Reviews List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2"
        >
          {/* Filter Bar */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              {filteredReviews.length} reviews
            </p>
            <div className="flex items-center gap-3">
              <Link href={`/store/${vendor.id}/review`}>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 border-orange-500 text-orange-600 dark:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-500/10"
                >
                  <PenLine className="w-4 h-4" />
                  Write Review
                </Button>
              </Link>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-[160px]">
                  <Filter className="w-4 h-4 mr-2 text-orange-600 dark:text-orange-500" />
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Reviews</SelectItem>
                  <SelectItem value="5">5 Stars</SelectItem>
                  <SelectItem value="4">4 Stars</SelectItem>
                  <SelectItem value="3">3 Stars</SelectItem>
                  <SelectItem value="2">2 Stars</SelectItem>
                  <SelectItem value="1">1 Star</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Reviews */}
          <div className="space-y-4">
            {filteredReviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white dark:bg-card rounded-xl border border-gray-100 dark:border-border p-4 md:p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={review.userAvatar}
                    alt={review.userName}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-2">
                      <h4 className="font-semibold text-foreground">
                        {review.userName}
                      </h4>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < review.rating
                                  ? "text-orange-500 fill-orange-500"
                                  : "text-gray-300 dark:text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                    </div>

                    {/* Product Purchased */}
                    {review.productName && (
                      <div className="flex items-center gap-2 mb-3 p-2 bg-muted rounded-lg">
                        {review.productImage && (
                          <img
                            src={review.productImage}
                            alt={review.productName}
                            className="w-8 h-8 rounded object-cover"
                          />
                        )}
                        <span className="text-sm text-muted-foreground">
                          Purchased:{" "}
                          <span className="text-foreground font-medium">
                            {review.productName}
                          </span>
                        </span>
                      </div>
                    )}

                    <p className="text-foreground leading-relaxed mb-4">
                      {review.comment}
                    </p>

                    <button
                      onClick={() => handleHelpful(review.id)}
                      className={`flex items-center gap-2 text-sm transition-colors ${
                        helpfulClicked.has(review.id)
                          ? "text-orange-600 dark:text-orange-500"
                          : "text-muted-foreground hover:text-gray-900 dark:hover:text-foreground"
                      }`}
                    >
                      <ThumbsUp
                        className={`w-4 h-4 ${
                          helpfulClicked.has(review.id) ? "fill-current" : ""
                        }`}
                      />
                      Helpful (
                      {review.helpful + (helpfulClicked.has(review.id) ? 1 : 0)}
                      )
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredReviews.length > 5 && (
            <div className="flex justify-center mt-6">
              <Button variant="outline">Load More Reviews</Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
