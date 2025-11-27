"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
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
import { provinceSchema, ProvinceFormValues } from "./schemas";
import {
  useCreateProvinceMutation,
  useUpdateProvinceMutation,
} from "@/store/api/locationApi";
import { Province } from "@/types/location";
import { useEffect } from "react";
import { toast } from "sonner";

interface ProvinceFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: Province | null;
}

export function ProvinceForm({
  open,
  onOpenChange,
  initialData,
}: ProvinceFormProps) {
  const [createProvince, { isLoading: isCreating }] =
    useCreateProvinceMutation();
  const [updateProvince, { isLoading: isUpdating }] =
    useUpdateProvinceMutation();

  const form = useForm<ProvinceFormValues>({
    resolver: zodResolver(provinceSchema),
    defaultValues: {
      title: "",
      code: "",
    },
  });

  useEffect(() => {
    if (initialData) {
      form.reset({
        title: initialData.title,
        code: initialData.code,
      });
    } else {
      form.reset({
        title: "",
        code: "",
      });
    }
  }, [initialData, form, open]);

  const onSubmit = async (data: ProvinceFormValues) => {
    try {
      if (initialData) {
        await updateProvince({ id: initialData._id, ...data }).unwrap();
        toast.success("Province updated successfully");
      } else {
        await createProvince(data).unwrap();
        toast.success("Province created successfully");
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
            {initialData ? "Edit Province" : "Create Province"}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Province Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Code</FormLabel>
                  <FormControl>
                    <Input placeholder="P1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : "Save"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
