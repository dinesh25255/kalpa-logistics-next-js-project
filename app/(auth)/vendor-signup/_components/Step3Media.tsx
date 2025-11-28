"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { step3Schema, Step3FormData } from "./schemas";
import { Upload, X } from "lucide-react";
import Image from "next/image";

interface Step3Props {
  onNext: (
    data: Step3FormData,
    files: { shopLogo: File | null; coverImage: File | null }
  ) => void;
  onBack: () => void;
  defaultValues?: Partial<Step3FormData>;
}

export function Step3Media({ onNext, onBack, defaultValues }: Step3Props) {
  const [shopLogo, setShopLogo] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const form = useForm<Step3FormData>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      socialLinks: {
        facebook: "",
        tiktok: "",
        instagram: "",
        youtube: "",
      },
      ...defaultValues,
    },
  });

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

  const onSubmit = (data: Step3FormData) => {
    if (!shopLogo) {
      // Ideally show error, but for now we'll just proceed or alert
      alert("Shop Logo is required");
      return;
    }
    onNext(data, { shopLogo, coverImage });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
          <h3 className="font-medium">Shop Media</h3>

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
                    onClick={() => removeFile(setShopLogo, setLogoPreview)}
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
                    onClick={() => removeFile(setCoverImage, setCoverPreview)}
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
                    <Input placeholder="https://facebook.com/..." {...field} />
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
                    <Input placeholder="https://instagram.com/..." {...field} />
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
                    <Input placeholder="https://tiktok.com/..." {...field} />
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
                    <Input placeholder="https://youtube.com/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="flex justify-between">
          <Button type="button" variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button type="submit">Next Step</Button>
        </div>
      </form>
    </Form>
  );
}
