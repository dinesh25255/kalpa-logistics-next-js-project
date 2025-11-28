"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useDeleteVendorMutation } from "@/store/api/vendorApi";
import { Vendor } from "@/types/vendor";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface DeleteConfirmProps {
  vendor: Vendor;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeleteConfirm({
  vendor,
  open,
  onOpenChange,
}: DeleteConfirmProps) {
  const [deleteVendor, { isLoading }] = useDeleteVendorMutation();

  const handleDelete = async () => {
    try {
      await deleteVendor(vendor._id).unwrap();
      toast.success(`Vendor "${vendor.name}" deleted successfully`);
      onOpenChange(false);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete vendor");
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the
            vendor <strong>{vendor.name}</strong> and remove all associated data
            from the system.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={isLoading}
            className="bg-destructive hover:bg-destructive/90"
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Delete Vendor
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
