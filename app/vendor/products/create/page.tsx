"use client";

import { useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import {
  productSchema,
  defaultProductValues,
  type ProductFormValues,
} from "./_schemas/productSchema";
import {
  generateSlug,
  saveDraft,
  loadDraft,
  clearDraft,
  calculateTotalStock,
} from "./_lib/productHelpers";
import {
  useCreateProductMutation,
  useGetProductQuery,
  useUpdateProductMutation,
} from "@/store/api/productApi";

// Import form section components
import {
  BasicInfoCard,
  PricingInventoryCard,
  VariantsFieldArray,
  ImagesUploader,
  SEOCard,
  StatusCard,
} from "./_components";

/**
 * Product Form Page
 * Handles both create and edit modes with comprehensive validation
 * Submits data as FormData to backend
 */
const ProductFormPage = () => {
  const router = useRouter();
  const params = useParams();
  const productId = params?.id as string | undefined;
  const isEdit = !!productId;

  // API Mutations
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();

  // Fetch product data for edit mode
  const { data: productData, isLoading: isLoadingProduct } = useGetProductQuery(
    productId!,
    {
      skip: !isEdit,
    }
  );

  // Form setup with react-hook-form
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as any,
    defaultValues: defaultProductValues,
    mode: "onBlur",
    shouldUnregister: false,
  });

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isDirty },
  } = form;

  // Watch fields for dynamic behavior
  const title = watch("title");
  const hasVariants = watch("hasVariants");
  const variants = watch("variants");
  const slug = watch("slug");

  // Auto-generate slug from title
  useEffect(() => {
    if (title && !slug && !isEdit) {
      const generatedSlug = generateSlug(title);
      setValue("slug", generatedSlug, { shouldValidate: false });
    }
  }, [title, slug, isEdit, setValue]);

  // Calculate total stock from variants
  useEffect(() => {
    if (hasVariants && variants.length > 0) {
      const totalStock = calculateTotalStock(variants);
      setValue("stockQuantity", totalStock, { shouldValidate: false });
    }
  }, [hasVariants, variants, setValue]);

  // Load product data for edit mode
  useEffect(() => {
    if (productData?.data && isEdit) {
      const product = productData.data;
      reset({
        title: product.title,
        slug: product.slug,
        description: product.description,
        shortDescription: product.shortDescription || "",
        price: product.price,
        comparePrice: product.comparePrice,
        costPrice: product.costPrice,
        sku: product.sku || "",
        barcode: product.barcode || "",
        tags: product.tags || [],
        categories: product.categories || [],
        brandId: product.brandId || "",
        images: product.images || [],
        colors: product.colors || [],
        sizes: product.sizes || [],
        hasVariants: product.variants && product.variants.length > 0,
        variants: product.variants || [],
        inventoryStatus: product.inventoryStatus,
        stockQuantity: product.stockQuantity,
        status: product.status,
        seo: product.seo || {},
      });
    }
  }, [productData, isEdit, reset]);

  // Autosave draft every 30 seconds
  useEffect(() => {
    if (!isEdit && isDirty) {
      const interval = setInterval(() => {
        const formData = form.getValues();
        saveDraft(formData);
      }, 30000); // 30 seconds

      return () => clearInterval(interval);
    }
  }, [isEdit, isDirty, form]);

  // Load draft on mount (only for create mode)
  useEffect(() => {
    if (!isEdit) {
      const draft = loadDraft();
      if (draft) {
        const shouldRestore = window.confirm(
          "A draft was found. Would you like to restore it?"
        );
        if (shouldRestore) {
          reset(draft);
          toast.info("Draft restored");
        } else {
          clearDraft();
        }
      }
    }
  }, [isEdit, reset]);

  // Form submission handler - converts to FormData
  const onSubmit = useCallback(
    async (data: ProductFormValues) => {
      try {
        const formData = new FormData();

        // Basic fields
        formData.append("title", data.title);
        formData.append("slug", data.slug || generateSlug(data.title));
        formData.append("description", data.description);
        if (data.shortDescription) {
          formData.append("shortDescription", data.shortDescription);
        }

        // Pricing
        formData.append("price", data.price.toString());
        if (data.comparePrice) {
          formData.append("comparePrice", data.comparePrice.toString());
        }
        if (data.costPrice) {
          formData.append("costPrice", data.costPrice.toString());
        }

        // SKU & Barcode
        if (data.sku) formData.append("sku", data.sku);
        if (data.barcode) formData.append("barcode", data.barcode);

        // Arrays - send as JSON strings
        formData.append("tags", JSON.stringify(data.tags));
        formData.append("categories", JSON.stringify(data.categories));
        formData.append("colors", JSON.stringify(data.colors));
        formData.append("sizes", JSON.stringify(data.sizes));

        // Brand
        if (data.brandId) formData.append("brandId", data.brandId);

        // Images - append File objects
        if (data.images && Array.isArray(data.images)) {
          data.images.forEach((image: any) => {
            if (image instanceof File) {
              formData.append("images", image);
            }
          });
        }

        // Variants
        if (data.hasVariants && data.variants.length > 0) {
          formData.append("variants", JSON.stringify(data.variants));
        }

        // Inventory
        formData.append("inventoryStatus", data.inventoryStatus);
        formData.append("stockQuantity", data.stockQuantity.toString());

        // Status
        formData.append("status", data.status);

        // SEO
        formData.append("seo", JSON.stringify(data.seo));

        let response;
        if (isEdit) {
          response = await updateProduct({
            id: productId!,
            data: formData,
          }).unwrap();
        } else {
          response = await createProduct(formData).unwrap();
        }

        if (response.success) {
          toast.success(isEdit ? "Product Updated" : "Product Created", {
            description: response.message,
          });

          // Clear draft on successful creation
          if (!isEdit) {
            clearDraft();
          }

          // Redirect to products list
          router.push("/vendor/products");
        }
      } catch (error: any) {
        console.error("Product submission error:", error);

        // Handle API validation errors
        if (error?.data?.errors) {
          toast.error("Validation Error", {
            description: "Please check the form for errors",
          });
        } else {
          toast.error(
            isEdit ? "Failed to Update Product" : "Failed to Create Product",
            {
              description: error?.data?.message || "An error occurred",
            }
          );
        }
      }
    },
    [isEdit, productId, createProduct, updateProduct, router]
  );

  // Loading state for edit mode
  if (isEdit && isLoadingProduct) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const isSubmitting = isCreating || isUpdating;

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.push("/vendor/products")}
          disabled={isSubmitting}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">
            {isEdit ? "Edit Product" : "Add New Product"}
          </h1>
          <p className="text-muted-foreground">
            {isEdit
              ? "Update product information"
              : "Create a new product for your store"}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <BasicInfoCard control={control} errors={errors} />

            {!hasVariants && (
              <PricingInventoryCard control={control} errors={errors} />
            )}

            <VariantsFieldArray
              control={control}
              errors={errors}
              hasVariants={hasVariants}
              setValue={setValue}
            />

            <SEOCard control={control} errors={errors} watch={watch} />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            <ImagesUploader
              control={control}
              errors={errors}
              setValue={setValue}
            />

            <StatusCard control={control} errors={errors} />

            {/* Submit Buttons */}
            <Card className="p-4 space-y-2">
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isEdit ? "Update Product" : "Create Product"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => router.push("/vendor/products")}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ProductFormPage;
