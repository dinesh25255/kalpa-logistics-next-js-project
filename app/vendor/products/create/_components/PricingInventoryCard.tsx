import React from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductFormValues } from "../_schemas/productSchema";

interface PricingInventoryCardProps {
  control: Control<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
}

export const PricingInventoryCard = React.memo(
  ({ control, errors }: PricingInventoryCardProps) => {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Pricing & Inventory</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            {/* Price */}
            <div className="space-y-2">
              <Label htmlFor="price">
                Price <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="price"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="price"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className={errors.price ? "border-destructive" : ""}
                  />
                )}
              />
              {errors.price && (
                <p className="text-sm text-destructive">
                  {errors.price.message}
                </p>
              )}
            </div>

            {/* Compare Price */}
            <div className="space-y-2">
              <Label htmlFor="comparePrice">Compare at Price</Label>
              <Controller
                name="comparePrice"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    value={field.value || ""}
                    id="comparePrice"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className={errors.comparePrice ? "border-destructive" : ""}
                  />
                )}
              />
              {errors.comparePrice && (
                <p className="text-sm text-destructive">
                  {errors.comparePrice.message}
                </p>
              )}
            </div>

            {/* Cost Price */}
            <div className="space-y-2">
              <Label htmlFor="costPrice">Cost Price</Label>
              <Controller
                name="costPrice"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    value={field.value || ""}
                    id="costPrice"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                  />
                )}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Stock Quantity */}
            <div className="space-y-2">
              <Label htmlFor="stockQuantity">
                Stock Quantity <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="stockQuantity"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="stockQuantity"
                    type="number"
                    placeholder="0"
                    className={errors.stockQuantity ? "border-destructive" : ""}
                  />
                )}
              />
              {errors.stockQuantity && (
                <p className="text-sm text-destructive">
                  {errors.stockQuantity.message}
                </p>
              )}
            </div>

            {/* Inventory Status */}
            <div className="space-y-2">
              <Label htmlFor="inventoryStatus">Inventory Status</Label>
              <Controller
                name="inventoryStatus"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="in_stock">In Stock</SelectItem>
                      <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                      <SelectItem value="preorder">Pre-order</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
);

PricingInventoryCard.displayName = "PricingInventoryCard";
