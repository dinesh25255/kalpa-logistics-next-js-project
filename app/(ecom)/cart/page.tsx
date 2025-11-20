"use client";
import { motion } from "framer-motion";
import { Trash2, ShoppingBag, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { removeFromCart, updateQuantity } from "@/store/slices/cartSlice";
import { useRouter } from "next/navigation";
import { NavLink } from "@/components/shared/NavLink";

const Cart = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { items, total } = useSelector((state: RootState) => state.cart);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingBag size={64} className="mx-auto text-muted mb-4" />
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <NavLink to="/">
          <Button size={"lg"} className="bg-orange-500 hover:bg-orange-600">
            Continue Shopping
          </Button>
        </NavLink>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-8 lg:px-16 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border rounded-xl p-4 flex gap-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {item.vendor}
                </p>
                <div className="flex items-center gap-2 py-2">
                  <Button
                    size={"sm"}
                    variant={"outline"}
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: Math.max(1, item.quantity - 1),
                        })
                      )
                    }
                    className="w-8 h-8 rounded border-orange-500 text-orange-500 hover:bg-muted flex items-center justify-center"
                  >
                    <Minus />
                  </Button>
                  <span className="w-12 text-center">{item.quantity}</span>
                  <Button
                    size={"sm"}
                    variant={"outline"}
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity + 1,
                        })
                      )
                    }
                    className="w-8 h-8 rounded border-orange-500 text-orange-500 hover:bg-muted flex items-center justify-center"
                  >
                    <Plus />
                  </Button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-primary mb-2">
                  NPR {(item.price * item.quantity).toFixed(2)}
                </p>
                <Button
                  size={"sm"}
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className=" bg-orange-500 hover:bg-orange-600"
                >
                  <Trash2 size={20} />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1 ">
          <div className="bg-card border border-border rounded-xl p-6 sticky top-32">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">NPR {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold">NPR 100</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">
                  NPR {(total + 100).toFixed(2)}
                </span>
              </div>
            </div>
            <Button
              size={"lg"}
              onClick={() => router.push("/checkout")}
              className="w-full bg-orange-500 hover:bg-orange-600"
            >
              Proceed to Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
