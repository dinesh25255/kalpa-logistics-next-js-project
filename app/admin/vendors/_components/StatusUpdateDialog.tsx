"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";
import { useUpdateVendorStatusMutation } from "@/store/api/vendorApi";
import { Vendor, VendorStatus } from "@/types/vendor";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const statusUpdateSchema = z.object({
  status: z.enum(["pending", "active", "suspended", "rejected", "deactivated"]),
  remark: z.string().min(10, "Remark must be at least 10 characters"),
});

type StatusUpdateFormData = z.infer<typeof statusUpdateSchema>;

interface StatusUpdateDialogProps {
  vendor: Vendor;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusOptions: {
  value: VendorStatus;
  label: string;
  description: string;
}[] = [
  {
    value: "pending",
    label: "Pending",
    description: "Awaiting admin review",
  },
  {
    value: "active",
    label: "Active",
    description: "Vendor is active and operational",
  },
  {
    value: "suspended",
    label: "Suspended",
    description: "Temporarily blocked from operations",
  },
  {
    value: "rejected",
    label: "Rejected",
    description: "Application rejected",
  },
  {
    value: "deactivated",
    label: "Deactivated",
    description: "Permanently deactivated",
  },
];

export function StatusUpdateDialog({
  vendor,
  open,
  onOpenChange,
}: StatusUpdateDialogProps) {
  const [updateStatus, { isLoading }] = useUpdateVendorStatusMutation();

  const form = useForm<StatusUpdateFormData>({
    resolver: zodResolver(statusUpdateSchema),
    defaultValues: {
      status: vendor.status,
      remark: "",
    },
  });

  const onSubmit = async (data: StatusUpdateFormData) => {
    try {
      await updateStatus({
        id: vendor._id,
        data,
      }).unwrap();

      toast.success(`Vendor status updated to ${data.status}`);
      onOpenChange(false);
      form.reset();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update vendor status");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Update Vendor Status</DialogTitle>
          <DialogDescription>
            Update the status for <strong>{vendor.name}</strong>. Please provide
            a remark explaining the reason for this status change.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Status</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {statusOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <div>
                            <div className="font-medium">{option.label}</div>
                            <div className="text-xs text-muted-foreground">
                              {option.description}
                            </div>
                          </div>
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
              name="remark"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Admin Remark</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Explain the reason for this status change..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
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
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Update Status
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
