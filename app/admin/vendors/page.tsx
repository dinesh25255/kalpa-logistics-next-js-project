"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetVendorsQuery } from "@/store/api/vendorApi";
import { StatusUpdateDialog } from "./_components/StatusUpdateDialog";
import { Vendor } from "@/types/vendor";
import { useRouter } from "next/navigation";
import { VendorTable } from "./_components/VendorTable";
import { DeleteConfirm } from "./_components/DeleteConfirm";

const VendorsPage = () => {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const { data: vendorsData } = useGetVendorsQuery({
    page,
    limit,
  });

  const [statusUpdateVendor, setStatusUpdateVendor] = useState<Vendor | null>(
    null
  );
  const [deleteVendor, setDeleteVendor] = useState<Vendor | null>(null);

  const handleView = (vendor: Vendor) => {
    router.push(`/admin/vendors/${vendor._id}`);
  };

  const handleCreate = () => {
    router.push("/admin/vendors/create");
  };

  const vendors = vendorsData?.data?.vendors || [];
  const total = vendorsData?.data?.total || 0;
  const currentPage = vendorsData?.data?.page || 1;

  // Calculate stats
  const activeVendors = vendors.filter((v) => v.status === "active").length;
  const pendingVendors = vendors.filter((v) => v.status === "pending").length;
  const suspendedVendors = vendors.filter(
    (v) => v.status === "suspended"
  ).length;
  const deactivatedVendors = vendors.filter(
    (v) => v.status === "deactivated"
  ).length;
  const rejectedVendors = vendors.filter((v) => v.status === "rejected").length;

  const totalPages = Math.ceil(total / limit);

  const formatedVendorInfo = [
    {
      count: activeVendors,
      label: "Active",
      color: "green",
      description: "Currently active",
    },
    {
      count: pendingVendors,
      label: "Pending",
      color: "orange",
      description: "Pending approval",
    },
    {
      count: suspendedVendors,
      label: "Suspended",
      color: "yellow",
      description: "Currently suspended",
    },
    {
      count: deactivatedVendors,
      label: "Deactivated",
      color: "slate",
      description: "Currently deactivated",
    },
    {
      count: rejectedVendors,
      label: "Rejected",
      color: "red",
      description: "Currently rejected",
    },
  ];
  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Vendor Management</h1>
          <p className="text-muted-foreground">
            Manage vendors, review applications, and update statuses
          </p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Add Vendor
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
        {formatedVendorInfo.map((info) => (
          <Card key={info.label} className={`bg-${info.color}-100 p-3`}>
            <CardHeader className="">
              <CardTitle className="text-sm font-medium">
                {info.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold text-${info.color}-600`}>
                {info.count}
              </div>
              <p className="text-xs text-muted-foreground">
                {info.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Vendor Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Vendors</CardTitle>
        </CardHeader>
        <CardContent>
          <VendorTable
            vendors={vendors}
            onView={handleView}
            onUpdateStatus={setStatusUpdateVendor}
            onDelete={setDeleteVendor}
          />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4 px-2">
              <div className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages} ({total} total vendors)
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setPage(currentPage - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage(currentPage + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {vendors.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No vendors found. Create your first vendor to get started.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialogs */}
      {statusUpdateVendor && (
        <StatusUpdateDialog
          vendor={statusUpdateVendor}
          open={!!statusUpdateVendor}
          onOpenChange={(open: boolean) => !open && setStatusUpdateVendor(null)}
        />
      )}

      {deleteVendor && (
        <DeleteConfirm
          vendor={deleteVendor}
          open={!!deleteVendor}
          onOpenChange={(open: boolean) => !open && setDeleteVendor(null)}
        />
      )}
    </div>
  );
};

export default VendorsPage;
