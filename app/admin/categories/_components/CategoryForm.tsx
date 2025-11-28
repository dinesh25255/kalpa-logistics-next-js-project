"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categorySchema, CategoryFormValues } from "./schema";
import { Category } from "@/types/category";
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useGetCategoriesQuery,
} from "@/store/api/categoryApi";
import { toast } from "sonner";

interface CategoryFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: Category | null;
}

export function CategoryForm({
  open,
  onOpenChange,
  initialData,
}: CategoryFormProps) {
  const [createCategory, { isLoading: isCreating }] =
    useCreateCategoryMutation();
  const [updateCategory, { isLoading: isUpdating }] =
    useUpdateCategoryMutation();
  const { data: categoriesData } = useGetCategoriesQuery();

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      parentId: "none",
    },
  });

  // Auto-generate slug from name
  const watchName = form.watch("name");
  useEffect(() => {
    if (!initialData) {
      const isSlugDirty = form.formState.dirtyFields.slug;

      // Only update if slug hasn't been manually modified by the user
      if (!isSlugDirty) {
        const slug = watchName
          ? watchName
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-+|-+$/g, "")
          : "";
        form.setValue("slug", slug, { shouldValidate: true });
      }
    }
  }, [watchName, initialData, form]);

  useEffect(() => {
    if (initialData) {
      form.reset({
        name: initialData.name,
        slug: initialData.slug,
        description: initialData.description || "",
        parentId: initialData.parentId || "none",
      });
    } else {
      form.reset({
        name: "",
        slug: "",
        description: "",
        parentId: "none",
      });
    }
  }, [initialData, form, open]);

  const onSubmit = async (data: CategoryFormValues) => {
    try {
      const payload = {
        ...data,
        parentId: data.parentId === "none" ? null : data.parentId,
      };

      if (initialData) {
        await updateCategory({ id: initialData._id, ...payload }).unwrap();
        toast.success("Category updated successfully");
      } else {
        await createCategory(payload).unwrap();
        toast.success("Category created successfully");
      }
      onOpenChange(false);
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  const isLoading = isCreating || isUpdating;

  // Flatten categories for parent selection with indentation
  const flattenCategories = (
    categories: Category[],
    level = 0,
    excludeId?: string
  ): { _id: string; name: string; level: number }[] => {
    let result: { _id: string; name: string; level: number }[] = [];

    for (const cat of categories) {
      // Skip if this is the category being edited (to prevent circular dependency)
      if (excludeId && cat._id === excludeId) continue;

      result.push({
        _id: cat._id,
        name: cat.name,
        level,
      });

      if (cat.children && cat.children.length > 0) {
        result = [
          ...result,
          ...flattenCategories(cat.children, level + 1, excludeId),
        ];
      }
    }

    return result;
  };

  // Memoize flattened categories
  const availableParents = categoriesData?.data
    ? flattenCategories(categoriesData.data, 0, initialData?._id)
    : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Category" : "Add New Category"}
          </DialogTitle>
          <DialogDescription>
            {initialData
              ? "Update category information"
              : "Create a new product category"}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Electronics" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="slug"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Slug</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., electronics" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Brief category description"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="parentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Parent Category</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value || "none"}
                    value={field.value || "none"}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select parent" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="none">None (Top Level)</SelectItem>
                      {availableParents.map((cat) => (
                        <SelectItem key={cat._id} value={cat._id}>
                          <span
                            style={{ paddingLeft: `${cat.level * 1.5}rem` }}
                            className="block truncate"
                          >
                            {cat.name}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : initialData ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
