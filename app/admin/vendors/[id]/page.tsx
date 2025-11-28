"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useGetVendorByIdQuery } from "@/store/api/vendorApi";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  FileText,
  DollarSign,
  Facebook,
  Instagram,
  Youtube,
  User,
  ExternalLink,
  Calendar,
  Building2,
} from "lucide-react";
import { format } from "date-fns";
import { VendorStatus } from "@/types/vendor";
import { getImageUrl } from "@/lib/utils";

const statusConfig: Record<VendorStatus, { bg: string; text: string }> = {
  pending: { bg: "bg-orange-100", text: "text-orange-800" },
  active: { bg: "bg-green-100", text: "text-green-800" },
  suspended: { bg: "bg-yellow-100", text: "text-yellow-800" },
  rejected: { bg: "bg-red-100", text: "text-red-800" },
  deactivated: { bg: "bg-slate-100", text: "text-slate-800" },
};

export default function VendorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);
  const { data, isLoading } = useGetVendorByIdQuery(id);

  if (isLoading) {
    return (
      <div className="container mx-auto p-6 space-y-6">
        <Skeleton className="h-10 w-full" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64 md:col-span-2" />
        </div>
      </div>
    );
  }

  if (!data?.data) {
    return (
      <div className="container mx-auto p-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Vendor not found
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const vendor = data.data;
  // Handle category safely if it exists as an object
  const category =
    typeof vendor.shopCategoryId === "object" ? vendor.shopCategoryId : null;
  const statusStyle = statusConfig[vendor.status];
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="h-9 w-9 shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-semibold truncate">{vendor.name}</h1>
              <div className="flex items-center gap-2">
                <Badge
                  className={`${statusStyle.bg} ${statusStyle.text} border-0 capitalize`}
                >
                  {vendor.status}
                </Badge>
                {vendor.remark && (
                  <p className="text-xs text-gray-600">
                    ( Status Remark : {vendor.remark} )
                  </p>
                )}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Vendor Details</p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Left Column - Shop Overview */}
          <div className="lg:col-span-2 space-y-4">
            {/* Shop Header Card */}
            <Card className="shadow-sm overflow-hidden">
              {vendor.coverImage && (
                <div className="h-32 overflow-hidden">
                  <img
                    src={getImageUrl(vendor.coverImage)}
                    alt="Cover"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16 border-2 border-background -mt-10 shadow-md">
                    <AvatarImage
                      src={getImageUrl(vendor.shopLogo)}
                      alt={vendor.name}
                    />
                    <AvatarFallback className="text-lg font-semibold">
                      {vendor.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0 pt-1">
                    <h2 className="font-semibold text-lg">{vendor.name}</h2>
                    <p className="text-sm text-muted-foreground">
                      @{vendor.slug}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-3 line-clamp-2">
                  {vendor.shopDescription}
                </p>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t">
                  <div className="flex items-center gap-2 text-sm">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span>{category?.name || "N/A"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      Est.{" "}
                      {format(new Date(vendor.shopEstablishedDate), "MMM yyyy")}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* KYC Documents */}
            <SectionCard title="KYC Documents">
              <div className="grid gap-3 sm:grid-cols-3">
                {vendor.kyc.map((doc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border/50"
                  >
                    <div className="h-9 w-9 rounded-lg bg-background flex items-center justify-center shrink-0">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium capitalize truncate">
                        {doc.type.replace("_", " ")}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="secondary"
                          className={`text-xs px-1.5 py-0 h-5 ${
                            doc.status === "verified"
                              ? "bg-status-active text-status-active-foreground"
                              : "bg-status-pending text-status-pending-foreground"
                          }`}
                        >
                          {doc.status}
                        </Badge>
                        {doc.url && (
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-primary hover:underline flex items-center gap-0.5"
                          >
                            View <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* Business Info */}
            <div className="grid gap-4 sm:grid-cols-2">
              <SectionCard title="Business Information">
                <div className="space-y-3">
                  <InfoRow
                    icon={FileText}
                    label="Registration Number"
                    value={vendor.businessInfo.registrationNumber}
                  />
                  <InfoRow
                    icon={FileText}
                    label="Tax ID"
                    value={vendor.businessInfo.taxId}
                  />
                </div>
              </SectionCard>

              <SectionCard title="Commission Settings">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <DollarSign className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Proposed Rate
                    </p>
                    <p className="text-lg font-semibold">
                      {vendor.settings.commissionRate || 0}%
                    </p>
                  </div>
                </div>
              </SectionCard>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Contact */}
            <SectionCard title="Contact">
              <div className="space-y-3">
                <InfoRow
                  icon={Mail}
                  label="Email"
                  value={vendor.contact.email}
                />
                <InfoRow
                  icon={Phone}
                  label="Phone"
                  value={vendor.contact.phone}
                />
              </div>
            </SectionCard>

            {/* Location */}
            <SectionCard title="Location">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">{vendor.fullAddress}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {vendor.cityName}, {vendor.districtName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {vendor.provinceName}
                  </p>
                </div>
              </div>
            </SectionCard>

            {/* Social Links */}
            {vendor.socialLinks && (
              <SectionCard title="Social Media">
                <div className="flex gap-2">
                  {vendor.socialLinks.facebook && (
                    <a
                      href={vendor.socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                  )}
                  {vendor.socialLinks.instagram && (
                    <a
                      href={vendor.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                  {vendor.socialLinks.youtube && (
                    <a
                      href={vendor.socialLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
                    >
                      <Youtube className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </SectionCard>
            )}

            {/* Added By */}
            {vendor.personalInfo && (
              <SectionCard title="Added By">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">
                      {vendor.personalInfo.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {vendor.personalInfo.email}
                    </p>
                    <Badge
                      variant="secondary"
                      className="text-xs mt-1 capitalize"
                    >
                      {vendor.personalInfo.role}
                    </Badge>
                  </div>
                </div>
              </SectionCard>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium truncate">{value}</p>
      </div>
    </div>
  );
}

function SectionCard({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={`shadow-sm ${className}`}>
      <CardHeader className="pb-3 pt-4 px-4">
        <CardTitle className="text-sm font-semibold text-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0">{children}</CardContent>
    </Card>
  );
}
