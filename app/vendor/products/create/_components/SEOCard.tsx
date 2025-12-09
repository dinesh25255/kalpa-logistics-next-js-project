import React, { useMemo } from "react";
import {
  Control,
  Controller,
  UseFormWatch,
  UseFormSetValue,
  FieldErrors,
  useFormState,
} from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Wand2 } from "lucide-react";
import { ProductFormValues } from "../_schemas/productSchema";
import {
  generateMetaTitle,
  generateMetaDescription,
  findCategoryById,
} from "../_lib/productHelpers";
import { useGetCategoriesQuery } from "@/store/api/categoryApi";

interface SEOCardProps {
  control: Control<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  watch: UseFormWatch<ProductFormValues>;
  setValue: UseFormSetValue<ProductFormValues>;
}

export const SEOCard = React.memo(
  ({ control, errors, watch, setValue }: SEOCardProps) => {
    const { dirtyFields } = useFormState({ control });
    const slug = watch("slug");
    const metaTitle = watch("seo.metaTitle");
    const metaDescription = watch("seo.metaDescription");

    // Watch product fields for auto-generation
    const productTitle = watch("title");
    const description = watch("description");
    const price = watch("price");
    const categories = watch("categories");

    const { data: categoriesData } = useGetCategoriesQuery();

    // Compute disabled states for generate buttons
    const canGenerateTitle = Boolean(productTitle?.trim());
    const canGenerateDescription = Boolean(
      productTitle?.trim() || description?.trim()
    );

    // Auto-generate meta title
    const handleGenerateMetaTitle = () => {
      if (!productTitle) return;

      const generated = generateMetaTitle(productTitle);
      setValue("seo.metaTitle", generated, { shouldDirty: true });
    };

    // Auto-generate meta description
    const handleGenerateMetaDescription = () => {
      if (!productTitle && !description) return;

      let categoryName = "";
      if (categories?.[0] && categoriesData?.data) {
        const category = findCategoryById(categoriesData.data, categories[0]);
        categoryName = category?.name || "";
      }

      const generated = generateMetaDescription(
        productTitle,
        description,
        price,
        categoryName
      );
      setValue("seo.metaDescription", generated, { shouldDirty: true });
    };

    // Auto-generate slug from title
    React.useEffect(() => {
      if (productTitle && !dirtyFields.slug) {
        const generatedSlug = productTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "");
        setValue("slug", generatedSlug, { shouldDirty: false });
      }
    }, [productTitle, dirtyFields.slug, setValue]);

    // SEO Preview
    const seoPreview = useMemo(() => {
      return {
        title: metaTitle || productTitle || "Your Product Title",
        description:
          metaDescription ||
          description?.substring(0, 160) ||
          "Your product description will appear here...",
        url: `kalpamart.com/products/${slug || "product-slug"}`,
      };
    }, [metaTitle, metaDescription, slug, productTitle, description]);

    return (
      <Card>
        <CardHeader>
          <CardTitle>SEO Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Slug */}
          <div className="space-y-2">
            <Label htmlFor="slug">URL Slug</Label>
            <Controller
              name="slug"
              control={control}
              render={({ field }) => (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    /products/
                  </span>
                  <Input
                    {...field}
                    id="slug"
                    placeholder="product-name"
                    className={errors.slug ? "border-destructive" : ""}
                  />
                </div>
              )}
            />
            {errors.slug && (
              <p className="text-sm text-destructive">{errors.slug.message}</p>
            )}
            <p className="text-xs text-muted-foreground">
              Auto-generated from product title
            </p>
          </div>

          {/* Meta Title */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="metaTitle">Meta Title</Label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {metaTitle?.length || 0}/60
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleGenerateMetaTitle}
                  disabled={!canGenerateTitle}
                  className="h-7 px-2"
                >
                  <Wand2 className="h-3 w-3 mr-1" />
                  Generate
                </Button>
              </div>
            </div>
            <Controller
              name="seo.metaTitle"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  id="metaTitle"
                  placeholder="Enter meta title or click Generate"
                  maxLength={60}
                  className={errors.seo?.metaTitle ? "border-destructive" : ""}
                />
              )}
            />
            {errors.seo?.metaTitle && (
              <p className="text-sm text-destructive">
                {errors.seo.metaTitle.message}
              </p>
            )}
          </div>

          {/* Meta Description */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="metaDescription">Meta Description</Label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {metaDescription?.length || 0}/160
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleGenerateMetaDescription}
                  disabled={!canGenerateDescription}
                  className="h-7 px-2"
                >
                  <Wand2 className="h-3 w-3 mr-1" />
                  Generate
                </Button>
              </div>
            </div>
            <Controller
              name="seo.metaDescription"
              control={control}
              render={({ field }) => (
                <Textarea
                  {...field}
                  id="metaDescription"
                  placeholder="Enter meta description or click Generate"
                  rows={3}
                  maxLength={160}
                  className={
                    errors.seo?.metaDescription ? "border-destructive" : ""
                  }
                />
              )}
            />
            {errors.seo?.metaDescription && (
              <p className="text-sm text-destructive">
                {errors.seo.metaDescription.message}
              </p>
            )}
          </div>

          {/* SEO Preview */}
          <div className="mt-4 p-4 border rounded-lg bg-muted/30">
            <p className="text-xs text-muted-foreground mb-2">Search Preview</p>
            <div className="space-y-1">
              <p className="text-sm text-primary font-medium line-clamp-1">
                {seoPreview.title}
              </p>
              <p className="text-xs text-success">{seoPreview.url}</p>
              <p className="text-xs text-muted-foreground line-clamp-2">
                {seoPreview.description}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
);

SEOCard.displayName = "SEOCard";
