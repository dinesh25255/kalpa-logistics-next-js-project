"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/store/slices/cartSlice";
import { toggleWishlist } from "@/store/slices/wishlistSlice";
import { RootState } from "@/store/store";
import { toast } from "sonner";
import Image from "next/image";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  vendor: string;
  rating?: number;
  tag?: string;
}

const ProductCard = ({
  id,
  name,
  price,
  originalPrice,
  image,
  vendor,
  rating = 0,
  tag,
}: ProductCardProps) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((item: any) => item.id === id);

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(addToCart({ id, name, price, image, vendor }));
    toast.success("Added to cart!");
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleWishlist({ id, name, price, image, vendor }));
    toast.success(
      isInWishlist ? "Removed from wishlist" : "Added to wishlist!"
    );
  };

  const handleNavigate = () => {
    router.push(`/product/${id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        className="group cursor-pointer h-[400px] py-0"
        onClick={handleNavigate}
      >
        <div className="relative aspect-square overflow-hidden bg-muted rounded-t-lg">
          <Image
            src={image}
            alt={name}
            height={0}
            width={0}
            sizes="100"
            objectFit="cover"
            className="w-full h-full object-cover object-center group-hover:scale-110 rounded-t-lg transition-transform duration-300"
          />

          {tag && (
            <Badge className="absolute top-2 left-2 bg-primary text-xs">
              {tag}
            </Badge>
          )}

          {discount > 0 && (
            <Badge className="absolute top-2 right-2 bg-orange-500 text-white">
              -{discount}%
            </Badge>
          )}

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        </div>

        <CardContent className="p-4">
          <div className="mb-2">
            <p className="text-xs text-muted-foreground mb-1">{vendor}</p>
            <h3 className="font-semibold text-foreground line-clamp-2 mb-2">
              {name}
            </h3>
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < rating
                      ? "fill-orange-500 text-orange-500"
                      : "text-orange-500"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-bold text-primary">
                Rs. {price.toLocaleString()}
              </p>
              {originalPrice && (
                <p className="text-sm text-muted-foreground line-through">
                  Rs. {originalPrice.toLocaleString()}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={"outline"}
                className={` ${
                  isInWishlist
                    ? "text-destructive border-orange-500"
                    : "text-foreground"
                }`}
                onClick={handleWishlist}
              >
                <Heart
                  className={`h-5 w-5 ${
                    isInWishlist ? " fill-orange-500 text-orange-500" : ""
                  }`}
                />
              </Button>
              <Button
                size="sm"
                className="bg-orange-500 text-white hover:bg-orange-600"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
