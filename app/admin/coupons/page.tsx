"use client";
import { useState } from "react";
import { Plus, Edit, Trash2, Copy, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const mockCoupons = [
  {
    id: "1",
    code: "BLACKFRIDAY50",
    type: "percentage",
    discount: 50,
    minSpend: 100,
    usageLimit: 1000,
    usedCount: 234,
    status: "active",
    startDate: "2024-11-24",
    endDate: "2024-11-30",
  },
  {
    id: "2",
    code: "WELCOME10",
    type: "percentage",
    discount: 10,
    minSpend: 0,
    usageLimit: null,
    usedCount: 892,
    status: "active",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
  },
  {
    id: "3",
    code: "FREESHIP",
    type: "free_shipping",
    discount: 0,
    minSpend: 50,
    usageLimit: 500,
    usedCount: 445,
    status: "active",
    startDate: "2024-11-01",
    endDate: "2024-11-30",
  },
  {
    id: "4",
    code: "SUMMER25",
    type: "percentage",
    discount: 25,
    minSpend: 75,
    usageLimit: 200,
    usedCount: 200,
    status: "expired",
    startDate: "2024-08-01",
    endDate: "2024-08-31",
  },
];

const statusColors = {
  active: "default",
  expired: "destructive",
  scheduled: "secondary",
  disabled: "outline",
} as const;

const Coupons = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<
    (typeof mockCoupons)[0] | null
  >(null);

  const activeCoupons = mockCoupons.filter((c) => c.status === "active").length;
  const totalUsage = mockCoupons.reduce((sum, c) => sum + c.usedCount, 0);

  const copyCouponCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("Copied!", {
      description: `Coupon code "${code}" copied to clipboard`,
    });
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Coupons & Discounts</h1>
          <p className="text-muted-foreground">
            Manage promotional codes and discount rules
          </p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Coupon
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              Active Coupons
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCoupons}</div>
            <p className="text-xs text-muted-foreground">Currently available</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalUsage.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Most Used</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">WELCOME10</div>
            <p className="text-xs text-muted-foreground">892 redemptions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg. Discount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">21.25%</div>
            <p className="text-xs text-muted-foreground">Across all coupons</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Coupons</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Discount</TableHead>
                <TableHead>Min. Spend</TableHead>
                <TableHead>Usage</TableHead>
                <TableHead>Valid Until</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockCoupons.map((coupon) => (
                <TableRow key={coupon.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <code className="font-mono font-bold bg-muted px-2 py-1 rounded">
                        {coupon.code}
                      </code>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => copyCouponCode(coupon.code)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {coupon.type.replace("_", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {coupon.type === "percentage" ? (
                      <div className="flex items-center gap-1">
                        <Percent className="h-3 w-3" />
                        <span>{coupon.discount}%</span>
                      </div>
                    ) : (
                      "Free Shipping"
                    )}
                  </TableCell>
                  <TableCell>${coupon.minSpend}</TableCell>
                  <TableCell>
                    {coupon.usedCount}
                    {coupon.usageLimit && ` / ${coupon.usageLimit}`}
                  </TableCell>
                  <TableCell>{coupon.endDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        statusColors[coupon.status as keyof typeof statusColors]
                      }
                    >
                      {coupon.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditingCoupon(coupon);
                          setIsDialogOpen(true);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) setEditingCoupon(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCoupon ? "Edit Coupon" : "Create New Coupon"}
            </DialogTitle>
            <DialogDescription>
              Configure discount code and usage rules
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="code">Coupon Code</Label>
              <Input
                id="code"
                placeholder="e.g., SUMMER25"
                defaultValue={editingCoupon?.code}
                className="font-mono"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="type">Discount Type</Label>
                <Input
                  id="type"
                  placeholder="percentage, fixed, free_shipping"
                  defaultValue={editingCoupon?.type}
                />
              </div>
              <div>
                <Label htmlFor="discount">Discount Value</Label>
                <Input
                  id="discount"
                  type="number"
                  placeholder="e.g., 25"
                  defaultValue={editingCoupon?.discount}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="min-spend">Minimum Spend ($)</Label>
                <Input
                  id="min-spend"
                  type="number"
                  placeholder="0"
                  defaultValue={editingCoupon?.minSpend}
                />
              </div>
              <div>
                <Label htmlFor="usage-limit">Usage Limit</Label>
                <Input
                  id="usage-limit"
                  type="number"
                  placeholder="Leave empty for unlimited"
                  defaultValue={editingCoupon?.usageLimit || ""}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="start-date">Start Date</Label>
                <Input
                  id="start-date"
                  type="date"
                  defaultValue={editingCoupon?.startDate}
                />
              </div>
              <div>
                <Label htmlFor="end-date">End Date</Label>
                <Input
                  id="end-date"
                  type="date"
                  defaultValue={editingCoupon?.endDate}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsDialogOpen(false)}>
              {editingCoupon ? "Update" : "Create"} Coupon
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Coupons;
