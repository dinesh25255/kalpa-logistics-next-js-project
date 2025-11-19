"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Truck, CheckCircle, Clock } from "lucide-react";
import { useRouter } from "next/navigation";

interface Order {
  id: string;
  total: number;
  status: string;
  created_at: string;
  order_items: {
    quantity: number;
    price: number;
    products: {
      name: string;
      image_url: string;
    };
  }[];
}

const Orders = () => {
  const navigate = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  //   useEffect(() => {
  //     const loadOrders = async () => {
  //       const {
  //         data: { session },
  //       } = await supabase.auth.getSession();
  //       if (!session) {
  //         navigate("/auth");
  //         return;
  //       }

  //       const { data, error } = await supabase
  //         .from("orders")
  //         .select(
  //           `
  //           *,
  //           order_items (
  //             quantity,
  //             price,
  //             products (
  //               name,
  //               image_url
  //             )
  //           )
  //         `
  //         )
  //         .eq("user_id", session.user.id)
  //         .order("created_at", { ascending: false });

  //       if (error) {
  //         toast({
  //           variant: "destructive",
  //           title: "Error",
  //           description: "Failed to load orders",
  //         });
  //       } else {
  //         setOrders(data || []);
  //       }
  //       setLoading(false);
  //     };

  //     loadOrders();
  //   }, [navigate, toast]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case "processing":
        return <Package className="h-5 w-5 text-blue-500" />;
      case "shipped":
        return <Truck className="h-5 w-5 text-purple-500" />;
      case "delivered":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Package className="h-5 w-5" />;
    }
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {loading ? (
        <div className="text-center py-12">Loading orders...</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12">
          <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <p className="text-lg text-muted-foreground mb-4">No orders yet</p>
          <button
            onClick={() => navigate.push("/")}
            className="text-primary hover:underline"
          >
            Start shopping
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border rounded-xl p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {getStatusIcon(order.status)}
                    <span className="font-semibold capitalize">
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Order placed on{" "}
                    {new Date(order.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">Total</p>
                  <p className="text-2xl font-bold">NPR {order.total}</p>
                </div>
              </div>

              <div className="space-y-3">
                {order.order_items.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <img
                      src={item.products.image_url}
                      alt={item.products.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{item.products.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Qty: {item.quantity} × NPR {item.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Orders;
