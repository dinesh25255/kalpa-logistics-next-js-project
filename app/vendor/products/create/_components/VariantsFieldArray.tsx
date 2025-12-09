import React, { useEffect } from "react";
import {
  Control,
  Controller,
  UseFormSetValue,
  FieldErrors,
  useFieldArray,
  useWatch,
} from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";
import { ProductFormValues } from "../_schemas/productSchema";
import { useGetProductColorsQuery } from "@/store/api/productColorApi";
import { useGetProductSizesQuery } from "@/store/api/productSizeApi";
import { useGetCategoriesQuery } from "@/store/api/categoryApi";
import {
  generateVariantSKU,
  findCategoryById,
  getRootCategoryId,
} from "../_lib/productHelpers";

interface VariantsFieldArrayProps {
  control: Control<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  hasVariants: boolean;
  setValue: UseFormSetValue<ProductFormValues>;
}

export const VariantsFieldArray = React.memo(
  ({ control, errors, hasVariants, setValue }: VariantsFieldArrayProps) => {
    const { fields, append, remove } = useFieldArray({
      control,
      name: "variants",
    });

    // Watch selected category and product title for filtering and SKU generation
    const categories = useWatch({ control, name: "categories" });
    const productTitle = useWatch({ control, name: "title" });
    const selectedCategoryId = categories?.[0];

    // Fetch categories to find the selected category and extract root ID
    const { data: categoriesData } = useGetCategoriesQuery();

    // Find the selected category and get its root parent ID
    const getRootCategoryIdFromSelection = () => {
      if (!selectedCategoryId || !categoriesData?.data) {
        return null;
      }

      const selectedCategory = findCategoryById(
        categoriesData.data,
        selectedCategoryId
      );

      if (!selectedCategory) {
        return null;
      }

      // If category has a path, extract the root ID from it
      if (selectedCategory.path) {
        const rootId = getRootCategoryId(selectedCategory.path);
        return rootId || selectedCategoryId;
      }

      // If no path, check if this category has parentId
      // If parentId is null, this IS a root category
      if (!selectedCategory.parentId) {
        return selectedCategoryId;
      }

      // If has parentId but no path, try to find the root by traversing
      // This shouldn't happen with proper data, but as fallback
      return selectedCategoryId;
    };

    const rootCategoryId = getRootCategoryIdFromSelection();

    const { data: colorsData } = useGetProductColorsQuery();
    const { data: sizesData } = useGetProductSizesQuery(
      rootCategoryId
        ? { categoryId: rootCategoryId, active: true }
        : { active: true }
    );

    const colors = colorsData?.data || [];
    const sizes = sizesData?.data || [];

    const addVariant = () => {
      append({
        sku: "",
        colors: "",
        sizes: "",
        price: 0,
        stock: 0,
        barcode: "",
      });
    };

    const handleVariantsToggle = (checked: boolean) => {
      if (!checked && fields.length > 0) {
        const confirmed = window.confirm(
          "Disabling variants will remove all variant data. Continue?"
        );
        if (!confirmed) return;
      }
      setValue("hasVariants", checked);
      if (!checked) {
        setValue("variants", []);
      }
    };

    // Auto-generate SKU when color and/or size are selected
    const handleAutoGenerateSKU = (
      index: number,
      colorId?: string,
      sizeId?: string
    ) => {
      if (!productTitle) return;

      // Need at least one: color or size
      if (!colorId && !sizeId) return;

      const color = colorId ? colors.find((c) => c._id === colorId) : null;
      const size = sizeId ? sizes.find((s) => s._id === sizeId) : null;

      // Generate SKU with available data
      const generatedSKU = generateVariantSKU(
        productTitle,
        color?.name,
        size?.title
      );
      setValue(`variants.${index}.sku`, generatedSKU);
    };

    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Product Variants</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Enable if product has multiple variants (color, size, etc.)
              </p>
            </div>
            <Controller
              name="hasVariants"
              control={control}
              render={({ field }) => (
                <Switch
                  checked={field.value}
                  onCheckedChange={handleVariantsToggle}
                />
              )}
            />
          </div>
        </CardHeader>
        {hasVariants && (
          <CardContent className="space-y-4">
            {fields.map((field, index) => (
              <Card key={field.id}>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-2">
                      <Label>Variant #{index + 1}</Label>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => remove(index)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* Color */}
                      <div className="space-y-2">
                        <Label>
                          Color{" "}
                          <span className="text-xs text-muted-foreground">
                            (at least color or size required)
                          </span>
                        </Label>
                        <Controller
                          name={`variants.${index}.colors`}
                          control={control}
                          render={({ field: colorField }) => (
                            <Select
                              value={colorField.value}
                              onValueChange={(value) => {
                                colorField.onChange(value);
                                const sizeValue =
                                  control._formValues.variants[index]?.sizes;
                                // Generate SKU with optional size
                                handleAutoGenerateSKU(index, value, sizeValue);
                              }}
                            >
                              <SelectTrigger
                                className={
                                  errors.variants?.[index]?.colors
                                    ? "border-destructive"
                                    : ""
                                }
                              >
                                <SelectValue placeholder="Select color" />
                              </SelectTrigger>
                              <SelectContent>
                                {colors.map((color) => (
                                  <SelectItem key={color._id} value={color._id}>
                                    <div className="flex items-center gap-2">
                                      <div
                                        className="w-4 h-4 rounded-full border"
                                        style={{
                                          backgroundColor: color.hexValue,
                                        }}
                                      />
                                      {color.name}
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                        {errors.variants?.[index]?.colors && (
                          <p className="text-sm text-destructive">
                            {errors.variants[index]?.colors?.message}
                          </p>
                        )}
                      </div>

                      {/* Size */}
                      <div className="space-y-2">
                        <Label>
                          Size{" "}
                          <span className="text-xs text-muted-foreground">
                            (at least color or size required)
                          </span>
                        </Label>
                        <Controller
                          name={`variants.${index}.sizes`}
                          control={control}
                          render={({ field: sizeField }) => (
                            <Select
                              value={sizeField.value}
                              onValueChange={(value) => {
                                sizeField.onChange(value);
                                const colorValue =
                                  control._formValues.variants[index]?.colors;
                                // Generate SKU with optional color
                                handleAutoGenerateSKU(index, colorValue, value);
                              }}
                            >
                              <SelectTrigger
                                className={
                                  errors.variants?.[index]?.sizes
                                    ? "border-destructive"
                                    : ""
                                }
                              >
                                <SelectValue placeholder="Select size" />
                              </SelectTrigger>
                              <SelectContent>
                                {sizes.map((size) => (
                                  <SelectItem key={size._id} value={size._id}>
                                    {size.title}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                        {errors.variants?.[index]?.sizes && (
                          <p className="text-sm text-destructive">
                            {errors.variants[index]?.sizes?.message}
                          </p>
                        )}
                      </div>

                      {/* SKU (Auto-generated) */}
                      <div className="space-y-2">
                        <Label>SKU *</Label>
                        <Controller
                          name={`variants.${index}.sku`}
                          control={control}
                          render={({ field }) => (
                            <Input
                              {...field}
                              placeholder="Auto-generated or enter manually"
                              className={
                                errors.variants?.[index]?.sku
                                  ? "border-destructive"
                                  : ""
                              }
                            />
                          )}
                        />
                        {errors.variants?.[index]?.sku && (
                          <p className="text-sm text-destructive">
                            {errors.variants[index]?.sku?.message}
                          </p>
                        )}
                      </div>

                      {/* Price */}
                      <div className="space-y-2">
                        <Label>Price *</Label>
                        <Controller
                          name={`variants.${index}.price`}
                          control={control}
                          render={({ field }) => (
                            <Input
                              type="number"
                              step="0.01"
                              placeholder="0.00"
                              value={field.value}
                              onChange={(e) =>
                                field.onChange(parseFloat(e.target.value) || 0)
                              }
                              onBlur={field.onBlur}
                              name={field.name}
                              ref={field.ref}
                              className={
                                errors.variants?.[index]?.price
                                  ? "border-destructive"
                                  : ""
                              }
                            />
                          )}
                        />
                        {errors.variants?.[index]?.price && (
                          <p className="text-sm text-destructive">
                            {errors.variants[index]?.price?.message}
                          </p>
                        )}
                      </div>

                      {/* Stock */}
                      <div className="space-y-2">
                        <Label>Stock *</Label>
                        <Controller
                          name={`variants.${index}.stock`}
                          control={control}
                          render={({ field }) => (
                            <Input
                              type="number"
                              placeholder="0"
                              value={field.value}
                              onChange={(e) =>
                                field.onChange(parseInt(e.target.value) || 0)
                              }
                              onBlur={field.onBlur}
                              name={field.name}
                              ref={field.ref}
                              className={
                                errors.variants?.[index]?.stock
                                  ? "border-destructive"
                                  : ""
                              }
                            />
                          )}
                        />
                        {errors.variants?.[index]?.stock && (
                          <p className="text-sm text-destructive">
                            {errors.variants[index]?.stock?.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {errors.variants && (
              <p className="text-sm text-destructive">
                {errors.variants.message}
              </p>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={addVariant}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Variant
            </Button>
          </CardContent>
        )}
      </Card>
    );
  }
);

VariantsFieldArray.displayName = "VariantsFieldArray";
