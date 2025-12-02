import React from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetCategoriesQuery } from "@/store/api/categoryApi";
import { ProductFormValues } from "../_schemas/productSchema";
import { Category } from "@/types/category";

interface BasicInfoCardProps {
  control: Control<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
}

// Dummy brand data (TODO: Replace with real API when available)
const DUMMY_BRANDS = [
  { _id: "brand-1", name: "Nike" },
  { _id: "brand-2", name: "Adidas" },
  { _id: "brand-3", name: "Puma" },
  { _id: "brand-4", name: "Reebok" },
  { _id: "brand-5", name: "Under Armour" },
];

export const BasicInfoCard = React.memo(
  ({ control, errors }: BasicInfoCardProps) => {
    const { data: categoriesData, isLoading: loadingCategories } =
      useGetCategoriesQuery();

    // Helper to flatten categories for selection
    const flattenCategories = (
      categories: Category[],
      level = 0
    ): { _id: string; name: string; level: number }[] => {
      let result: { _id: string; name: string; level: number }[] = [];
      for (const cat of categories) {
        result.push({ _id: cat._id, name: cat.name, level });
        if (cat.children && cat.children.length > 0) {
          result = [...result, ...flattenCategories(cat.children, level + 1)];
        }
      }
      return result;
    };

    const availableCategories = categoriesData?.data
      ? flattenCategories(categoriesData.data)
      : [];

    return (
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">
              Product Title <span className="text-destructive">*</span>
            </Label>
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  id="title"
                  placeholder="Enter product title"
                  className={errors.title ? "border-destructive" : ""}
                />
              )}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">
              Description <span className="text-destructive">*</span>
            </Label>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <Textarea
                  {...field}
                  id="description"
                  placeholder="Enter detailed product description"
                  rows={5}
                  className={errors.description ? "border-destructive" : ""}
                />
              )}
            />
            {errors.description && (
              <p className="text-sm text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Short Description */}
          <div className="space-y-2">
            <Label htmlFor="shortDescription">Short Description</Label>
            <Controller
              name="shortDescription"
              control={control}
              render={({ field }) => (
                <Textarea
                  {...field}
                  id="shortDescription"
                  placeholder="Brief product summary (optional)"
                  rows={2}
                />
              )}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Categories */}
            <div className="space-y-2">
              <Label htmlFor="categories">
                Categories <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="categories"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value[0] || ""}
                    onValueChange={(value) => field.onChange([value])}
                    disabled={loadingCategories}
                  >
                    <SelectTrigger
                      className={errors.categories ? "border-destructive" : ""}
                    >
                      <SelectValue
                        placeholder={
                          loadingCategories ? "Loading..." : "Select category"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {availableCategories.map((category) => (
                        <SelectItem key={category._id} value={category._id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.categories && (
                <p className="text-sm text-destructive">
                  {errors.categories.message}
                </p>
              )}
            </div>

            {/* Brand (Dummy Data) */}
            <div className="space-y-2">
              <Label htmlFor="brandId">Brand</Label>
              <Controller
                name="brandId"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value || ""}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select brand (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      {DUMMY_BRANDS.map((brand) => (
                        <SelectItem key={brand._id} value={brand._id}>
                          {brand.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            {/* SKU */}
            <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Controller
                name="sku"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="sku"
                    placeholder="Product SKU (optional)"
                  />
                )}
              />
            </div>

            {/* Barcode */}
            <div className="space-y-2">
              <Label htmlFor="barcode">Barcode</Label>
              <Controller
                name="barcode"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="barcode"
                    placeholder="Barcode (optional)"
                  />
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
);

BasicInfoCard.displayName = "BasicInfoCard";
