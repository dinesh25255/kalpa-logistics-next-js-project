"use client";
import { useState } from "react";
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Printer,
  CreditCard,
  DollarSign,
  QrCode,
  Percent,
  History,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const availableProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    sku: "WH-001",
    barcode: "123456789012",
    stock: 145,
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 299.99,
    sku: "SW-002",
    barcode: "123456789013",
    stock: 67,
  },
  {
    id: 3,
    name: "Laptop Stand",
    price: 49.99,
    sku: "LS-003",
    barcode: "123456789014",
    stock: 12,
  },
  {
    id: 4,
    name: "USB-C Cable",
    price: 19.99,
    sku: "UC-004",
    barcode: "123456789015",
    stock: 234,
  },
  {
    id: 5,
    name: "Desk Lamp",
    price: 39.99,
    sku: "DL-005",
    barcode: "123456789016",
    stock: 89,
  },
];

const recentTransactions = [
  {
    id: "TXN-001",
    date: "2024-01-15 14:32",
    items: 3,
    total: 249.97,
    payment: "Card",
  },
  {
    id: "TXN-002",
    date: "2024-01-15 14:15",
    items: 1,
    total: 99.99,
    payment: "Cash",
  },
  {
    id: "TXN-003",
    date: "2024-01-15 13:58",
    items: 2,
    total: 149.98,
    payment: "Card",
  },
];

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  sku: string;
}

const POS = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [barcodeInput, setBarcodeInput] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discount, setDiscount] = useState(0);
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">(
    "percentage"
  );
  const [paymentMethod, setPaymentMethod] = useState("card");

  const addToCart = (product: (typeof availableProducts)[0]) => {
    if (product.stock === 0) {
      toast.error("Out of stock", {
        description: `${product.name} is currently out of stock.`,
      });
      return;
    }

    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        toast.error("Stock Limit Reached", {
          description: `Only ${product.stock} units available.`,
        });
        return;
      }
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: number, delta: number) => {
    const product = availableProducts.find((p) => p.id === id);
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          if (product && newQty > product.stock) {
            toast.error("Stock Limit", {
              description: `Only ${product.stock} units available.`,
            });
            return item;
          }
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleBarcodeScann = () => {
    if (!barcodeInput) return;
    const product = availableProducts.find((p) => p.barcode === barcodeInput);
    if (product) {
      addToCart(product);
      setBarcodeInput("");
    } else {
      toast("Product Not Found", {
        description: "No product with this barcode exists.",
      });
    }
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountAmount =
    discountType === "percentage" ? subtotal * (discount / 100) : discount;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const tax = afterDiscount * 0.1;
  const total = afterDiscount + tax;

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast("Empty Cart", {
        description: "Please add items to the cart before checkout.",
      });
      return;
    }

    toast("Payment Processed", {
      description: `Total: $${total.toFixed(2)} - Receipt sent to printer.`,
    });
    setCart([]);
    setDiscount(0);
  };

  const filteredProducts = availableProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Point of Sale</h1>
        <p className="text-muted-foreground">
          Process in-store transactions quickly and efficiently
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Product Search</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search products by name or SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <QrCode className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Scan or enter barcode..."
                    value={barcodeInput}
                    onChange={(e) => setBarcodeInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleBarcodeScann()}
                    className="pl-10"
                  />
                </div>
                <Button onClick={handleBarcodeScann}>Scan</Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {filteredProducts.map((product) => (
                  <Button
                    key={product.id}
                    variant="outline"
                    className="h-auto flex-col items-start p-4 hover:bg-accent"
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                  >
                    <div className="w-full flex items-center justify-between">
                      <div className="font-medium">{product.name}</div>
                      <Badge
                        variant={
                          product.stock > 20
                            ? "default"
                            : product.stock > 0
                            ? "secondary"
                            : "destructive"
                        }
                      >
                        {product.stock} left
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {product.sku}
                    </div>
                    <div className="text-lg font-bold text-primary mt-2">
                      ${product.price.toFixed(2)}
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentTransactions.map((txn) => (
                  <div
                    key={txn.id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <div className="font-medium">{txn.id}</div>
                      <div className="text-sm text-muted-foreground">
                        {txn.date}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">
                        ${txn.total.toFixed(2)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {txn.items} items • {txn.payment}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Current Sale</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No items in cart
                </p>
              ) : (
                <>
                  <div className="space-y-3 max-h-[300px] overflow-y-auto">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            ${item.price.toFixed(2)} × {item.quantity} = $
                            {(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-destructive"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>Discount</Label>
                      <div className="flex gap-2">
                        <Select
                          value={discountType}
                          onValueChange={(v: "percentage" | "fixed") =>
                            setDiscountType(v)
                          }
                        >
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="percentage">%</SelectItem>
                            <SelectItem value="fixed">$</SelectItem>
                          </SelectContent>
                        </Select>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="0"
                          value={discount || ""}
                          onChange={(e) => setDiscount(Number(e.target.value))}
                          className="flex-1"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Payment Method</Label>
                      <Select
                        value={paymentMethod}
                        onValueChange={setPaymentMethod}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="card">
                            Credit/Debit Card
                          </SelectItem>
                          <SelectItem value="cash">Cash</SelectItem>
                          <SelectItem value="digital">
                            Digital Wallet
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-sm text-success">
                        <span>
                          Discount (
                          {discountType === "percentage" ? `${discount}%` : "$"}
                          )
                        </span>
                        <span>-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax (10%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-4">
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={handleCheckout}
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      Charge ${total.toFixed(2)}
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline">
                        <Printer className="h-4 w-4 mr-2" />
                        Print
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setCart([]);
                          setDiscount(0);
                        }}
                      >
                        Clear
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default POS;
