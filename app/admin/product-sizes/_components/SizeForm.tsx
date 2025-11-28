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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { sizeSchema, SizeFormValues } from "./schema";
import { ProductSize } from "@/types/productSize";
import {
  useCreateProductSizeMutation,
  useUpdateProductSizeMutation,
} from "@/store/api/productSizeApi";
import { useGetCategoriesQuery } from "@/store/api/categoryApi";
import { toast } from "sonner";
import { Category } from "@/types/category";

interface SizeFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: ProductSize | null;
}

export function SizeForm({ open, onOpenChange, initialData }: SizeFormProps) {
  const [createSize, { isLoading: isCreating }] =
    useCreateProductSizeMutation();
  const [updateSize, { isLoading: isUpdating }] =
    useUpdateProductSizeMutation();
  const { data: categoriesData } = useGetCategoriesQuery();

  const form = useForm<SizeFormValues>({
    resolver: zodResolver(sizeSchema),
    defaultValues: {
      title: "",
      categoryId: "",
      standard: "INT",
    },
  });

  useEffect(() => {
    if (initialData) {
      form.reset({
        title: initialData.title,
        categoryId: initialData.categoryId._id,
        standard: initialData.standard,
      });
    } else {
      form.reset({
        title: "",
        categoryId: "",
        standard: "INT",
      });
    }
  }, [initialData, form, open]);

  const onSubmit = async (data: SizeFormValues) => {
    try {
      if (initialData) {
        await updateSize({ id: initialData._id, ...data }).unwrap();
        toast.success("Size updated successfully");
      } else {
        await createSize(data).unwrap();
        toast.success("Size created successfully");
      }
      onOpenChange(false);
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  const isLoading = isCreating || isUpdating;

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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Size" : "Add New Size"}
          </DialogTitle>
          <DialogDescription>
            {initialData
              ? "Update size information"
              : "Create a new product size"}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Size Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., XL, 42, 10" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="categoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {availableCategories.map((cat) => (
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
            <FormField
              control={form.control}
              name="standard"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Standard</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select standard" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="INT">International (INT)</SelectItem>
                      <SelectItem value="US">US</SelectItem>
                      <SelectItem value="UK">UK</SelectItem>
                      <SelectItem value="EU">EU</SelectItem>
                      <SelectItem value="CM">Centimeters (CM)</SelectItem>
                      <SelectItem value="IN">Inches (IN)</SelectItem>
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
