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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { districtSchema, DistrictFormValues } from "./schemas";
import {
  useCreateDistrictMutation,
  useUpdateDistrictMutation,
  useGetProvincesQuery,
} from "@/store/api/locationApi";
import { District } from "@/types/location";
import { useEffect } from "react";
import { toast } from "sonner";

interface DistrictFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: District | null;
}

export function DistrictForm({
  open,
  onOpenChange,
  initialData,
}: DistrictFormProps) {
  const [createDistrict, { isLoading: isCreating }] =
    useCreateDistrictMutation();
  const [updateDistrict, { isLoading: isUpdating }] =
    useUpdateDistrictMutation();
  const { data: provincesData } = useGetProvincesQuery();

  const form = useForm<DistrictFormValues>({
    resolver: zodResolver(districtSchema),
    defaultValues: {
      title: "",
      provinceId: "",
    },
  });

  useEffect(() => {
    if (initialData) {
      form.reset({
        title: initialData.title,
        provinceId: initialData.provinceId?._id || "",
      });
    } else {
      form.reset({
        title: "",
        provinceId: "",
      });
    }
  }, [initialData, form, open]);

  const onSubmit = async (data: DistrictFormValues) => {
    try {
      if (initialData) {
        await updateDistrict({ id: initialData._id, ...data }).unwrap();
        toast.success("District updated successfully");
      } else {
        await createDistrict(data).unwrap();
        toast.success("District created successfully");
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
            {initialData ? "Edit District" : "Create District"}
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
                    <Input placeholder="District Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="provinceId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Province</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a province" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {provincesData?.data?.map((province) => (
                        <SelectItem key={province._id} value={province._id}>
                          {province.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
