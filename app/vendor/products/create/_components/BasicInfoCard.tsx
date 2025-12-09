import React, { useState } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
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
import { CategoryPicker } from "./CategoryPicker";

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

// Tags Input Component
const TagsInput = ({
  value,
  onChange,
}: {
  value: string[];
  onChange: (tags: string[]) => void;
}) => {
  const [inputValue, setInputValue] = useState("");
  const suggestedTags = [
    "New",
    "Best Seller",
    "Trending",
    "Limited Edition",
    "Sale",
    "Hot Deal",
    "Featured",
    "Popular",
    "Clearance",
    "Exclusive",
  ];

  const addTag = (tag: string) => {
    if (tag && !value.includes(tag)) {
      onChange([...value, tag]);
    }
  };

  const removeTag = (e: React.MouseEvent, tagToRemove: string) => {
    e.preventDefault();
    e.stopPropagation();
    onChange(value.filter((t: string) => t !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault();
      addTag(inputValue.trim());
      setInputValue("");
    }
  };

  return (
    <div className="space-y-2">
      <Input
        id="tags"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type and press Enter to add tags"
      />

      {/* Suggested Tags */}
      <div className="flex flex-wrap gap-2">
        <p className="text-xs text-muted-foreground w-full">Suggestions:</p>
        {suggestedTags
          .filter((tag) => !value.includes(tag))
          .map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
              onClick={() => addTag(tag)}
            >
              {tag}
            </Badge>
          ))}
      </div>

      {/* Selected Tags */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((tag: string) => (
            <Badge key={tag} className="gap-1 pr-1">
              <span className="mr-1">{tag}</span>
              <button
                type="button"
                onClick={(e) => removeTag(e, tag)}
                className="inline-flex items-center justify-center rounded-full hover:bg-destructive/20 p-0.5"
              >
                <X className="h-3 w-3 hover:text-destructive" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};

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

          {/* Categories - Using CategoryPicker */}
          <Controller
            name="categories"
            control={control}
            render={({ field }) => (
              <CategoryPicker
                categories={categoriesData?.data || []}
                value={field.value[0] || ""}
                onChange={(value) => field.onChange([value])}
                disabled={loadingCategories}
                error={errors.categories?.message}
              />
            )}
          />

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

          {/* Tags */}
          <div className="space-y-2">
            <Label htmlFor="tags">Tags</Label>
            <Controller
              name="tags"
              control={control}
              render={({ field }) => (
                <TagsInput value={field.value} onChange={field.onChange} />
              )}
            />
          </div>
        </CardContent>
      </Card>
    );
  }
);

BasicInfoCard.displayName = "BasicInfoCard";
