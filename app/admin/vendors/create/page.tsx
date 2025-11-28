"use client";

import { useState, useCallback, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRegisterVendorMutation } from "@/store/api/vendorApi";
import { toast } from "sonner";
import {
  Loader2,
  ArrowLeft,
  X,
  Upload,
  Plus,
  Trash2,
  FileText,
} from "lucide-react";
import { useGetCategoriesQuery } from "@/store/api/categoryApi";
import {
  useGetProvincesQuery,
  useGetDistrictsQuery,
  useGetCitiesQuery,
} from "@/store/api/locationApi";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Combined Vendor Schema
const vendorSchema = z.object({
  // Basic Info
  name: z.string().min(3, "Shop name is required"),
  slug: z
    .string()
    .min(3, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase, numbers, and hyphens only"),
  shopDescription: z
    .string()
    .min(10, "Description must be at least 10 characters"),
  contact: z.object({
    email: z.string().email("Invalid email"),
    phone: z.string().min(10, "Phone number is required"),
    address: z.string().min(5, "Address is required"),
  }),

  // Business & Location
  businessInfo: z.object({
    registrationNumber: z.string().min(1, "Registration number is required"),
    taxId: z.string().min(1, "Tax ID is required"),
  }),
  provinceId: z.string().min(1, "Province is required"),
  districtId: z.string().min(1, "District is required"),
  cityId: z.string().min(1, "City is required"),
  fullAddress: z.string().min(5, "Full address is required"),
  shopEstablishedDate: z.string().min(1, "Established date is required"),
  shopCategoryId: z.string().min(1, "Shop category is required"),

  // Social Links
  socialLinks: z.object({
    facebook: z.string().url("Invalid URL").optional().or(z.literal("")),
    tiktok: z.string().url("Invalid URL").optional().or(z.literal("")),
    instagram: z.string().url("Invalid URL").optional().or(z.literal("")),
    youtube: z.string().url("Invalid URL").optional().or(z.literal("")),
  }),

  // Settings & KYC
  settings: z.object({
    commissionRate: z
      .number()
      .min(0, "Commission rate must be positive")
      .optional(),
  }),
  kyc: z.array(
    z.object({
      type: z.string(),
      status: z.string(),
    })
  ),
});

type VendorFormData = z.infer<typeof vendorSchema>;

export default function CreateVendorPage() {
  const router = useRouter();
  const [registerVendor, { isLoading }] = useRegisterVendorMutation();

  // Data Fetching
  const { data: categoriesData } = useGetCategoriesQuery();
  const { data: provincesData } = useGetProvincesQuery();
  const { data: allDistrictsData } = useGetDistrictsQuery();
  const { data: allCitiesData } = useGetCitiesQuery();

  // File States
  const [shopLogo, setShopLogo] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  // Use field.id as key for stable file tracking
  const [kycFiles, setKycFiles] = useState<{ [key: string]: File | null }>({});
  const [dragActiveIndex, setDragActiveIndex] = useState<number | null>(null);

  const form = useForm<VendorFormData>({
    resolver: zodResolver(vendorSchema),
    defaultValues: {
      name: "",
      slug: "",
      shopDescription: "",
      contact: {
        email: "",
        phone: "",
        address: "",
      },
      businessInfo: {
        registrationNumber: "",
        taxId: "",
      },
      provinceId: "",
      districtId: "",
      cityId: "",
      fullAddress: "",
      shopEstablishedDate: "",
      shopCategoryId: "",
      socialLinks: {
        facebook: "",
        tiktok: "",
        instagram: "",
        youtube: "",
      },
      settings: {
        commissionRate: 10,
      },
      kyc: [{ type: "company_registration", status: "pending" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "kyc",
  });

  // Watchers & Filtering
  const selectedProvince = form.watch("provinceId");
  const selectedDistrict = form.watch("districtId");
  const watchName = form.watch("name");

  const districts = allDistrictsData?.data?.filter(
    (d: any) => d.provinceId._id === selectedProvince
  );
  const cities = allCitiesData?.data?.filter(
    (c: any) => c.districtId._id === selectedDistrict
  );

  // Auto-generate slug
  useEffect(() => {
    if (watchName && !form.getValues("slug")) {
      const slug = watchName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      form.setValue("slug", slug);
    }
  }, [watchName, form]);

  // File Handlers
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: (file: File | null) => void,
    setPreview: (url: string | null) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const removeFile = (
    setFile: (file: File | null) => void,
    setPreview: (url: string | null) => void
  ) => {
    setFile(null);
    setPreview(null);
  };

  // KYC File Handlers
  const handleKycFileChange = useCallback(
    (id: string, file: File | undefined) => {
      if (file) {
        setKycFiles((prev) => ({ ...prev, [id]: file }));
      }
    },
    []
  );

  const handleDrag = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActiveIndex(index);
    } else if (e.type === "dragleave") {
      setDragActiveIndex(null);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, index: number, id: string) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActiveIndex(null);
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        setKycFiles((prev) => ({ ...prev, [id]: e.dataTransfer.files[0] }));
      }
    },
    []
  );

  const removeKycFile = useCallback((id: string) => {
    setKycFiles((prev) => {
      const newFiles = { ...prev };
      delete newFiles[id];
      return newFiles;
    });
  }, []);

  const onSubmit = async (data: VendorFormData) => {
    if (!shopLogo) {
      toast.error("Shop logo is required");
      return;
    }

    // Validate KYC files
    for (let i = 0; i < fields.length; i++) {
      const fieldId = fields[i].id;
      if (!kycFiles[fieldId]) {
        form.setError(`kyc.${i}.type` as any, {
          type: "manual",
          message: "Document file is required",
        });
        return;
      }
    }

    const formData = new FormData();

    // Basic info
    formData.append("name", data.name);
    formData.append("slug", data.slug);
    formData.append("shopDescription", data.shopDescription);
    formData.append("contact", JSON.stringify(data.contact));

    // Business info
    formData.append("businessInfo", JSON.stringify(data.businessInfo));
    formData.append("provinceId", data.provinceId);
    formData.append("districtId", data.districtId);
    formData.append("cityId", data.cityId);
    formData.append("fullAddress", data.fullAddress);
    formData.append(
      "shopEstablishedDate",
      new Date(data.shopEstablishedDate).toISOString()
    );
    formData.append("shopCategoryId", data.shopCategoryId);

    // Social links
    if (data.socialLinks) {
      formData.append("socialLinks", JSON.stringify(data.socialLinks));
    }

    // Settings
    if (data.settings) {
      formData.append("settings", JSON.stringify(data.settings));
    }

    // KYC metadata
    const kycMetadata = data.kyc.map((item) => ({
      type: item.type,
      status: item.status,
    }));
    formData.append("kyc", JSON.stringify(kycMetadata));

    // Files
    formData.append("shopLogo", shopLogo);
    if (coverImage) formData.append("coverImage", coverImage);

    // KYC Files
    fields.forEach((field, index) => {
      const file = kycFiles[field.id];
      if (file) {
        formData.append(`kyc[${index}].file`, file);
      }
    });

    try {
      await registerVendor(formData).unwrap();
      toast.success("Vendor created successfully!");
      router.push("/admin/vendors");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create vendor");
    }
  };

  const categories = categoriesData?.data || [];
  const provinces = provincesData?.data || [];

  return (
    <div className="p-6 w-full">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Create New Vendor</h1>
          <p className="text-muted-foreground">
            Add a new vendor to the system
          </p>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Shop Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Tech Gadgets Nepal" {...field} />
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
                      <FormLabel>Shop Slug *</FormLabel>
                      <FormControl>
                        <Input placeholder="tech-gadgets-nepal" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="shopDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell us about your shop..."
                        className="resize-none min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
                <h3 className="font-medium">Contact Information</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="contact.email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Business Email *</FormLabel>
                        <FormControl>
                          <Input placeholder="info@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="contact.phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input placeholder="+977-9800000000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="contact.address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Address *</FormLabel>
                      <FormControl>
                        <Input placeholder="New Road, Kathmandu" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {/* Business & Location */}
          <Card>
            <CardHeader>
              <CardTitle>Business & Location Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
                <h3 className="font-medium">Business Details</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="businessInfo.registrationNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Registration Number *</FormLabel>
                        <FormControl>
                          <Input placeholder="REG-12345" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="businessInfo.taxId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tax ID / PAN *</FormLabel>
                        <FormControl>
                          <Input placeholder="PAN-12345" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="shopEstablishedDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Established Date *</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="shopCategoryId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Shop Category *</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {categories.map((cat: any) => (
                              <SelectItem key={cat._id} value={cat._id}>
                                {cat.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
                <h3 className="font-medium">Location</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <FormField
                    control={form.control}
                    name="provinceId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Province *</FormLabel>
                        <Select
                          onValueChange={(val) => {
                            field.onChange(val);
                            form.setValue("districtId", "");
                            form.setValue("cityId", "");
                          }}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Province" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {provinces.map((prov: any) => (
                              <SelectItem key={prov._id} value={prov._id}>
                                {prov.title}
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
                    name="districtId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>District *</FormLabel>
                        <Select
                          onValueChange={(val) => {
                            field.onChange(val);
                            form.setValue("cityId", "");
                          }}
                          defaultValue={field.value}
                          disabled={!selectedProvince}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select District" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {(districts || []).map((dist: any) => (
                              <SelectItem key={dist._id} value={dist._id}>
                                {dist.title}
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
                    name="cityId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City *</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          disabled={!selectedDistrict}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select City" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {(cities || []).map((city: any) => (
                              <SelectItem key={city._id} value={city._id}>
                                {city.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="fullAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Address *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Shop No. 45, Civil Mall, Sundhara"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {/* Media Files */}
          <Card>
            <CardHeader>
              <CardTitle>Shop Media</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
                {/* Shop Logo */}
                <div className="space-y-2">
                  <FormLabel>Shop Logo *</FormLabel>
                  <div className="flex items-center gap-4">
                    {logoPreview ? (
                      <div className="relative w-24 h-24 rounded-full overflow-hidden border">
                        <Image
                          src={logoPreview}
                          alt="Logo Preview"
                          fill
                          className="object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            removeFile(setShopLogo, setLogoPreview)
                          }
                          className="absolute top-0 right-0 bg-destructive text-white p-1 rounded-full"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center border border-dashed">
                        <Upload className="h-6 w-6 text-muted-foreground" />
                      </div>
                    )}
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleFileChange(e, setShopLogo, setLogoPreview)
                      }
                      className="max-w-xs"
                    />
                  </div>
                </div>

                {/* Cover Image */}
                <div className="space-y-2">
                  <FormLabel>Cover Image (Optional)</FormLabel>
                  <div className="space-y-2">
                    {coverPreview ? (
                      <div className="relative w-full h-32 rounded-lg overflow-hidden border">
                        <Image
                          src={coverPreview}
                          alt="Cover Preview"
                          fill
                          className="object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            removeFile(setCoverImage, setCoverPreview)
                          }
                          className="absolute top-2 right-2 bg-destructive text-white p-1 rounded-full"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-full h-32 rounded-lg bg-muted flex items-center justify-center border border-dashed">
                        <span className="text-muted-foreground text-sm">
                          No cover image selected
                        </span>
                      </div>
                    )}
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleFileChange(e, setCoverImage, setCoverPreview)
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
                <h3 className="font-medium">Social Links (Optional)</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="socialLinks.facebook"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Facebook</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="https://facebook.com/..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="socialLinks.instagram"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Instagram</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="https://instagram.com/..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="socialLinks.tiktok"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>TikTok</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="https://tiktok.com/..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="socialLinks.youtube"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>YouTube</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="https://youtube.com/..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* KYC Documents */}
          <Card>
            <CardHeader>
              <CardTitle>KYC Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Documents</h3>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => append({ type: "other", status: "pending" })}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Document
                  </Button>
                </div>

                <div className="space-y-4">
                  {fields.map((field, index) => (
                    <div
                      key={field.id}
                      className="flex flex-col md:flex-row gap-4 items-start md:items-end border p-4 rounded-md bg-background relative group"
                    >
                      <div className="flex-1 space-y-2 w-full">
                        <FormLabel>Document Type</FormLabel>
                        <Select
                          onValueChange={(val) => {
                            const currentKyc = form.getValues("kyc");
                            currentKyc[index].type = val;
                            form.setValue("kyc", currentKyc);
                          }}
                          defaultValue={field.type}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="company_registration">
                              Company Registration
                            </SelectItem>
                            <SelectItem value="tax_clearance">
                              Tax Clearance
                            </SelectItem>
                            <SelectItem value="citizenship">
                              Citizenship
                            </SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex-1 space-y-2 w-full">
                        <FormLabel>File Upload</FormLabel>
                        <div
                          className={cn(
                            "relative border-2 border-dashed rounded-lg p-4 transition-colors text-center cursor-pointer hover:bg-muted/50",
                            dragActiveIndex === index
                              ? "border-primary bg-primary/10"
                              : "border-muted-foreground/25",
                            kycFiles[field.id]
                              ? "border-green-500/50 bg-green-500/5"
                              : ""
                          )}
                          onDragEnter={(e) => handleDrag(e, index)}
                          onDragLeave={(e) => handleDrag(e, index)}
                          onDragOver={(e) => handleDrag(e, index)}
                          onDrop={(e) => handleDrop(e, index, field.id)}
                          onClick={() =>
                            document
                              .getElementById(`file-upload-${index}`)
                              ?.click()
                          }
                        >
                          <Input
                            id={`file-upload-${index}`}
                            type="file"
                            className="hidden"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={(e) =>
                              handleKycFileChange(field.id, e.target.files?.[0])
                            }
                          />

                          {kycFiles[field.id] ? (
                            <div className="flex items-center justify-center gap-2 text-sm text-green-600">
                              <FileText className="h-4 w-4" />
                              <span className="truncate max-w-[150px]">
                                {kycFiles[field.id]?.name}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 ml-1 hover:text-destructive"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeKycFile(field.id);
                                }}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center gap-1 text-muted-foreground">
                              <Upload className="h-6 w-6 mb-1" />
                              <span className="text-xs font-medium">
                                Click or drag file here
                              </span>
                              <span className="text-[10px]">
                                PDF, JPG, PNG (max 5MB)
                              </span>
                            </div>
                          )}
                        </div>
                        {form.formState.errors.kyc?.[index]?.type && (
                          <p className="text-xs text-destructive mt-1">
                            {form.formState.errors.kyc[index]?.type?.message}
                          </p>
                        )}
                      </div>

                      {index > 0 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 md:static md:mb-1 text-muted-foreground hover:text-destructive"
                          onClick={() => {
                            remove(index);
                            removeKycFile(field.id);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="settings.commissionRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Commission Rate (%)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        {...field}
                        onChange={(e) => {
                          const value = e.target.valueAsNumber;
                          field.onChange(isNaN(value) ? 0 : value);
                        }}
                      />
                    </FormControl>
                    <FormDescription>
                      Platform commission rate for this vendor
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Vendor
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
