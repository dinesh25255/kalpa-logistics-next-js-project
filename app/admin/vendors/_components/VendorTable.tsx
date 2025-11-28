"use client";

import { Eye, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Vendor, VendorStatus } from "@/types/vendor";
import { format } from "date-fns";
import { getImageUrl } from "@/lib/utils";

interface VendorTableProps {
  vendors: Vendor[];
  onView: (vendor: Vendor) => void;
  onUpdateStatus: (vendor: Vendor) => void;
  onDelete: (vendor: Vendor) => void;
}

const statusConfig: Record<VendorStatus, { bg: string; text: string }> = {
  pending: { bg: "bg-orange-100", text: "text-orange-800" },
  active: { bg: "bg-green-100", text: "text-green-800" },
  suspended: { bg: "bg-yellow-100", text: "text-yellow-800" },
  rejected: { bg: "bg-red-100", text: "text-red-800" },
  deactivated: { bg: "bg-slate-100", text: "text-slate-800" },
};

export function VendorTable({
  vendors,
  onView,
  onUpdateStatus,
  onDelete,
}: VendorTableProps) {
  const getCategoryName = (category: any): string => {
    if (typeof category === "string") return category;
    return category?.name || "N/A";
  };

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vendor</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vendors.map((vendor) => (
              <TableRow key={vendor._id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage
                        src={getImageUrl(vendor.shopLogo)}
                        alt={vendor.name}
                        className="bg-gray-100"
                      />
                      <AvatarFallback>
                        {vendor.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{vendor.name}</div>
                      <div className="text-sm text-muted-foreground">
                        @{vendor.slug}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    <div>{vendor.contact.email}</div>
                    <div className="text-muted-foreground">
                      {vendor.contact.phone}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <code className="text-xs bg-muted px-2 py-1 rounded">
                    {getCategoryName(vendor.shopCategoryId)}
                  </code>
                </TableCell>
                <TableCell>
                  <Badge
                    className={statusConfig[vendor.status].bg}
                    variant="secondary"
                  >
                    {vendor.status.charAt(0).toUpperCase() +
                      vendor.status.slice(1)}
                  </Badge>
                </TableCell>
                <TableCell>
                  {format(new Date(vendor.createdAt), "MMM dd, yyyy")}
                </TableCell>
                <TableCell>
                  {format(new Date(vendor.updatedAt), "MMM dd, yyyy")}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => onView(vendor)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onUpdateStatus(vendor)}>
                        Update Status
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => onDelete(vendor)}
                        className="text-destructive"
                      >
                        Delete Vendor
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile/Tablet Cards */}
      <div className="md:hidden space-y-4">
        {vendors.map((vendor) => (
          <div
            key={vendor._id}
            className="border rounded-lg p-4 space-y-3 bg-card"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={vendor.shopLogo} alt={vendor.name} />
                  <AvatarFallback>
                    {vendor.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{vendor.name}</div>
                  <div className="text-sm text-muted-foreground">
                    @{vendor.slug}
                  </div>
                </div>
              </div>
              <Badge
                className={statusConfig[vendor.status].bg}
                variant="secondary"
              >
                {vendor.status}
              </Badge>
            </div>

            <div className="text-sm space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Email:</span>
                <span>{vendor.contact.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Phone:</span>
                <span>{vendor.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Category:</span>
                <code className="text-xs bg-muted px-2 py-1 rounded">
                  {getCategoryName(vendor.shopCategoryId)}
                </code>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Created:</span>
                <span>
                  {format(new Date(vendor.createdAt), "MMM dd, yyyy")}
                </span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => onView(vendor)}
              >
                <Eye className="mr-2 h-4 w-4" />
                View
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onUpdateStatus(vendor)}>
                    Update Status
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onDelete(vendor)}
                    className="text-destructive"
                  >
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
