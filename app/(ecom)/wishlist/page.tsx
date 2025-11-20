"use client";
import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { removeFromWishlist } from "@/store/slices/wishlistSlice";
import { addToCart } from "@/store/slices/cartSlice";

import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const Wishlist = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);

  const handleRemove = (id: string) => {
    dispatch(removeFromWishlist(id));
    toast.message("Item has removed from your wishlist");
  };

  const handleAddToCart = (item: any) => {
    dispatch(addToCart(item));
    toast(`${item.name} has been added to your cart`);
  };

  return (
    <main className="container mx-auto px-4 sm:px-8 lg:px-16 py-12">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-12">
          <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <p className="text-lg text-muted-foreground mb-4">
            Your wishlist is empty
          </p>
          <Button onClick={() => router.push("/")}>Start Shopping</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-card border border-border rounded-xl overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={() => handleRemove(item.id)}
                  className="absolute top-2 right-2 p-2 bg-background/80 rounded-full hover:bg-destructive  transition-colors"
                >
                  <Trash2 className="h-4 w-4 text-orange-500" />
                </button>
              </div>

              <div className="p-4">
                <h3 className="font-semibold mb-1 truncate">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {item.vendor}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">NPR {item.price}</span>
                  <Button
                    size="sm"
                    onClick={() => handleAddToCart(item)}
                    className="bg-orange-500 text-white hover:bg-orange-600"
                  >
                    <ShoppingCart className="h-4 w-4 mr-" />
                    Add
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Wishlist;
