import React, { useMemo, useEffect } from "react";
import {
  Control,
  Controller,
  FieldErrors,
  useWatch,
  UseFormSetValue,
  useFormState,
} from "react-hook-form";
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
import { calculateTotalStock } from "../_lib/productHelpers";

interface PricingInventoryCardProps {
  control: Control<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  hasVariants: boolean;
  setValue: UseFormSetValue<ProductFormValues>;
}

export const PricingInventoryCard = React.memo(
  ({ control, errors, hasVariants, setValue }: PricingInventoryCardProps) => {
    const { dirtyFields } = useFormState({ control });

    // Watch variants to calculate total stock
    const variants = useWatch({ control, name: "variants" });
    const slug = useWatch({ control, name: "slug" });
    const sku = useWatch({ control, name: "sku" });

    const calculatedStock = useMemo(() => {
      if (hasVariants && variants && variants.length > 0) {
        return calculateTotalStock(variants);
      }
      return 0;
    }, [hasVariants, variants]);

    // Sync calculated stock to form value when variants are present
    useEffect(() => {
      if (hasVariants) {
        setValue("stockQuantity", calculatedStock);
      }
    }, [hasVariants, calculatedStock, setValue]);

    // Auto-generate SKU from slug when slug changes or SKU is empty
    useEffect(() => {
      if (!hasVariants && slug && !dirtyFields.sku) {
        const generatedSKU = slug.toUpperCase().replace(/-/g, "_");
        setValue("sku", generatedSKU, { shouldDirty: false });
      }
    }, [slug, hasVariants, dirtyFields.sku, setValue]);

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
                {hasVariants ? "Base Price" : "Price"}{" "}
                <span className="text-destructive">*</span>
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

          {/* SKU - Only show when no variants */}
          {!hasVariants && (
            <div className="space-y-2">
              <Label htmlFor="sku">
                SKU <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="sku"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="sku"
                    placeholder="Auto-generated from slug"
                    className={errors.sku ? "border-destructive" : ""}
                  />
                )}
              />
              <p className="text-xs text-muted-foreground">
                Auto-generated from product slug
              </p>
              {errors.sku && (
                <p className="text-sm text-destructive">{errors.sku.message}</p>
              )}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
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
                    id="stockQuantity"
                    type="number"
                    placeholder="0"
                    value={hasVariants ? calculatedStock : field.value}
                    onChange={(e) =>
                      !hasVariants &&
                      field.onChange(parseInt(e.target.value) || 0)
                    }
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                    disabled={hasVariants}
                    className={errors.stockQuantity ? "border-destructive" : ""}
                  />
                )}
              />
              {hasVariants && (
                <p className="text-xs text-muted-foreground">
                  Auto-calculated from variant quantities
                </p>
              )}
              {errors.stockQuantity && (
                <p className="text-sm text-destructive">
                  {errors.stockQuantity.message}
                </p>
              )}
            </div>

            {/* Low Stock Threshold */}
            <div className="space-y-2">
              <Label htmlFor="lowStockThreshold">Low Stock Threshold</Label>
              <Controller
                name="lowStockThreshold"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="lowStockThreshold"
                    type="number"
                    placeholder="5"
                    className={
                      errors.lowStockThreshold ? "border-destructive" : ""
                    }
                  />
                )}
              />
              <p className="text-xs text-muted-foreground">
                Alert when stock falls below this number
              </p>
              {errors.lowStockThreshold && (
                <p className="text-sm text-destructive">
                  {errors.lowStockThreshold.message}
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
