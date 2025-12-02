import React from "react";
import {
  Control,
  Controller,
  UseFormSetValue,
  FieldErrors,
  useFieldArray,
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

    const { data: colorsData } = useGetProductColorsQuery();
    const { data: sizesData } = useGetProductSizesQuery();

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
                      {/* SKU */}
                      <div className="space-y-2">
                        <Label>SKU *</Label>
                        <Controller
                          name={`variants.${index}.sku`}
                          control={control}
                          render={({ field }) => (
                            <Input {...field} placeholder="Variant SKU" />
                          )}
                        />
                      </div>

                      {/* Color */}
                      <div className="space-y-2">
                        <Label>Color *</Label>
                        <Controller
                          name={`variants.${index}.colors`}
                          control={control}
                          render={({ field }) => (
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger>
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
                      </div>

                      {/* Size */}
                      <div className="space-y-2">
                        <Label>Size *</Label>
                        <Controller
                          name={`variants.${index}.sizes`}
                          control={control}
                          render={({ field }) => (
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger>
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
                      </div>

                      {/* Price */}
                      <div className="space-y-2">
                        <Label>Price *</Label>
                        <Controller
                          name={`variants.${index}.price`}
                          control={control}
                          render={({ field }) => (
                            <Input
                              {...field}
                              type="number"
                              step="0.01"
                              placeholder="0.00"
                            />
                          )}
                        />
                      </div>

                      {/* Stock */}
                      <div className="space-y-2">
                        <Label>Stock *</Label>
                        <Controller
                          name={`variants.${index}.stock`}
                          control={control}
                          render={({ field }) => (
                            <Input {...field} type="number" placeholder="0" />
                          )}
                        />
                      </div>

                      {/* Barcode */}
                      <div className="space-y-2">
                        <Label>Barcode</Label>
                        <Controller
                          name={`variants.${index}.barcode`}
                          control={control}
                          render={({ field }) => (
                            <Input
                              {...field}
                              placeholder="Barcode (optional)"
                            />
                          )}
                        />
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
