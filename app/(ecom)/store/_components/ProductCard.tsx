"use client";
import { motion } from "framer-motion";
import { Star, Heart, ShoppingCart } from "lucide-react";
import { Product } from "../types";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useParams } from "next/navigation";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const params = useParams();
  const storeId = params?.id || product.vendorId;

  const formatPrice = (price: number) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  return (
    <Link href={`/store/${storeId}/product/${product.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="group bg-white dark:bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 dark:border-border"
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-muted">
          {!imageLoaded && (
            <div className="absolute inset-0 skeleton-shimmer" />
          )}
          <img
            src={product.image}
            alt={product.name}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1.5">
            {product.isNew && (
              <Badge className="bg-cyan-500 text-white border-0 text-xs font-medium px-2 py-0.5">
                New
              </Badge>
            )}
            {product.isBestSeller && (
              <Badge className="bg-green-500 text-white border-0 text-xs font-medium px-2 py-0.5">
                Best Seller
              </Badge>
            )}
            {product.discount && (
              <Badge className="bg-red-500 text-white border-0 text-xs font-medium px-2 py-0.5">
                -{product.discount}%
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-white dark:hover:bg-card"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isWishlisted
                  ? "text-destructive fill-destructive"
                  : "text-foreground"
              }`}
            />
          </button>

          {/* Quick Add */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <button className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white py-2.5 rounded-lg font-medium text-sm hover:bg-orange-600 transition-colors shadow-sm">
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-3.5">
          <h3 className="font-medium text-gray-900 dark:text-foreground line-clamp-2 mb-2 text-sm group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex items-center">
              <Star className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-foreground">
              {product.rating}
            </span>
            <span className="text-sm text-muted-foreground">
              ({product.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-orange-600 dark:text-orange-500">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
