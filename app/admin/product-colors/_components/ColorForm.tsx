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
import { colorSchema, ColorFormValues } from "./schema";
import { ProductColor } from "@/types/productColor";
import {
  useCreateProductColorMutation,
  useUpdateProductColorMutation,
} from "@/store/api/productColorApi";
import { toast } from "sonner";

interface ColorFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: ProductColor | null;
}

export function ColorForm({ open, onOpenChange, initialData }: ColorFormProps) {
  const [createColor, { isLoading: isCreating }] =
    useCreateProductColorMutation();
  const [updateColor, { isLoading: isUpdating }] =
    useUpdateProductColorMutation();

  const form = useForm<ColorFormValues>({
    resolver: zodResolver(colorSchema),
    defaultValues: {
      name: "",
      hexValue: "#000000",
    },
  });

  useEffect(() => {
    if (initialData) {
      form.reset({
        name: initialData.name,
        hexValue: initialData.hexValue,
      });
    } else {
      form.reset({
        name: "",
        hexValue: "#000000",
      });
    }
  }, [initialData, form, open]);

  const onSubmit = async (data: ColorFormValues) => {
    try {
      if (initialData) {
        await updateColor({ id: initialData._id, ...data }).unwrap();
        toast.success("Color updated successfully");
      } else {
        await createColor(data).unwrap();
        toast.success("Color created successfully");
      }
      onOpenChange(false);
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  const isLoading = isCreating || isUpdating;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Color" : "Add New Color"}
          </DialogTitle>
          <DialogDescription>
            {initialData
              ? "Update color information"
              : "Create a new product color"}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Color Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Crimson" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="hexValue"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hex Value</FormLabel>
                  <div className="flex gap-2">
                    <FormControl>
                      <div className="relative flex-1">
                        <Input placeholder="#000000" {...field} />
                        <div
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded border shadow-sm"
                          style={{ backgroundColor: field.value }}
                        />
                      </div>
                    </FormControl>
                    <Input
                      type="color"
                      className="w-12 p-1 h-10 cursor-pointer"
                      {...field}
                    />
                  </div>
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
