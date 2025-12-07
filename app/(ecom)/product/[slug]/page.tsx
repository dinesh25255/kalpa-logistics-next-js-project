"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  ShoppingCart,
  Star,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/store/slices/cartSlice";
import { toggleWishlist } from "@/store/slices/wishlistSlice";
import { toast } from "sonner";
import { RootState } from "@/store/store";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

// Demo product data (in real app, fetch from API)
const productData = {
  "1": {
    id: "1",
    name: "Stylish Bodycon Dress for Girls and Women",
    price: 1650,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800",
    ],
    vendor: "Fashion Hub",
    rating: 4,
    reviews: 128,
    description:
      "Elegant bodycon dress perfect for any occasion. Made with premium fabric for ultimate comfort and style.",
    features: [
      "Premium fabric",
      "Machine washable",
      "Perfect fit",
      "Available in multiple sizes",
    ],
    stock: 15,
  },
};

const ProductDetail = () => {
  const { slug } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((item: any) => item.id === slug);
  const product = productData[slug as keyof typeof productData];

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <div>Product not found</div>;
  }

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        vendor: product.vendor,
      })
    );
    toast.message(
      `${product.name.toLocaleUpperCase()} has been added to your cart.`
    );
  };

  const handleToggleWishlist = () => {
    dispatch(
      toggleWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        vendor: product.vendor,
      })
    );
    toast.message(
      `${product.name.toLocaleUpperCase()} has been added to your wish list.`
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 md:px-8 lg:px-16">
      <button
        onClick={() => router.back()}
        className="text-primary hover:underline mb-6"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-square rounded-2xl overflow-hidden bg-muted"
          >
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="flex gap-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                  selectedImage === idx
                    ? "border-primary"
                    : "border-transparent"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {product.name}
            </h1>
            <p className="text-muted-foreground">
              by{" "}
              <Link href={`/store/101`} className="underline text-orange-500">
                {product.vendor}
              </Link>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={
                    i < product.rating
                      ? "fill-orange-500 text-orange-500"
                      : "text-orange-500"
                  }
                />
              ))}
            </div>
            <span className="text-muted-foreground">
              {product.reviews} reviews
            </span>
          </div>

          <div className="text-4xl font-bold text-primary">
            NPR {product.price}
          </div>

          <p className="text-foreground">{product.description}</p>

          <div className="space-y-2">
            <h3 className="font-semibold">Features:</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              {product.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center border border-border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 hover:bg-muted"
              >
                -
              </button>
              <span className="px-4 py-2 border-x border-border">
                {quantity}
              </span>
              <button
                onClick={() =>
                  setQuantity(Math.min(product.stock, quantity + 1))
                }
                className="px-4 py-2 hover:bg-muted"
              >
                +
              </button>
            </div>
            <span className="text-muted-foreground">
              {product.stock} in stock
            </span>
          </div>

          <div className="flex gap-4">
            <Button
              size={"lg"}
              onClick={handleAddToCart}
              className="flex-1 bg-orange-500 hover:bg-orange-600"
            >
              <ShoppingCart className="mr-2" size={20} />
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant={"outline"}
              className={` ${
                isInWishlist
                  ? "text-destructive border-orange-500"
                  : "text-foreground"
              }`}
              onClick={handleToggleWishlist}
            >
              <Heart
                className={`h-5 w-5 ${
                  isInWishlist ? " fill-orange-500 text-orange-500" : ""
                }`}
              />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-border">
            <div className="flex items-center gap-3">
              <Truck className="text-primary" size={24} />
              <div>
                <p className="font-semibold">Free Delivery</p>
                <p className="text-sm text-muted-foreground">
                  On orders over NPR 2000
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="text-primary" size={24} />
              <div>
                <p className="font-semibold">Secure Payment</p>
                <p className="text-sm text-muted-foreground">100% secure</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="text-primary" size={24} />
              <div>
                <p className="font-semibold">Easy Returns</p>
                <p className="text-sm text-muted-foreground">7 days return</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
