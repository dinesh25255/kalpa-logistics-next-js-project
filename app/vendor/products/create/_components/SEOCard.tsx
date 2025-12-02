import React, { useMemo } from "react";
import {
  Control,
  Controller,
  UseFormWatch,
  FieldErrors,
} from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ProductFormValues } from "../_schemas/productSchema";

interface SEOCardProps {
  control: Control<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  watch: UseFormWatch<ProductFormValues>;
}

export const SEOCard = React.memo(
  ({ control, errors, watch }: SEOCardProps) => {
    const slug = watch("slug");
    const metaTitle = watch("seo.metaTitle");
    const metaDescription = watch("seo.metaDescription");

    // SEO Preview
    const seoPreview = useMemo(() => {
      return {
        title: metaTitle || "Your Product Title",
        description:
          metaDescription || "Your product description will appear here...",
        url: `kalpamart.com/products/${slug || "product-slug"}`,
      };
    }, [metaTitle, metaDescription, slug]);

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
          </div>

          {/* Meta Title */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="metaTitle">Meta Title</Label>
              <span className="text-xs text-muted-foreground">
                {metaTitle?.length || 0}/60
              </span>
            </div>
            <Controller
              name="seo.metaTitle"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  id="metaTitle"
                  placeholder="Enter meta title"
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
              <span className="text-xs text-muted-foreground">
                {metaDescription?.length || 0}/160
              </span>
            </div>
            <Controller
              name="seo.metaDescription"
              control={control}
              render={({ field }) => (
                <Textarea
                  {...field}
                  id="metaDescription"
                  placeholder="Enter meta description"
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
