import React, { useCallback, useState } from "react";
import {
  Control,
  Controller,
  UseFormSetValue,
  FieldErrors,
} from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, X } from "lucide-react";
import { ProductFormValues } from "../_schemas/productSchema";
import { validateImageFile } from "../_lib/productHelpers";
import { toast } from "sonner";

interface ImagesUploaderProps {
  control: Control<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  setValue: UseFormSetValue<ProductFormValues>;
}

export const ImagesUploader = React.memo(
  ({ control, errors, setValue }: ImagesUploaderProps) => {
    const [dragActive, setDragActive] = useState(false);
    const [imageFiles, setImageFiles] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);

    const handleImageSelect = useCallback(
      (files: FileList | null) => {
        if (!files || files.length === 0) return;

        const file = files[0];
        const validation = validateImageFile(file);

        if (!validation.valid) {
          toast.error("Invalid Image", {
            description: validation.error,
          });
          return;
        }

        if (imageFiles.length >= 10) {
          toast.error("Maximum Images Reached", {
            description: "You can upload up to 10 images",
          });
          return;
        }

        // Create preview URL
        const previewUrl = URL.createObjectURL(file);

        setImageFiles((prev) => [...prev, file]);
        setImagePreviews((prev) => [...prev, previewUrl]);

        // Store file reference (will be used in FormData submission)
        setValue("images", [...imageFiles, file] as any, {
          shouldValidate: true,
        });
      },
      [imageFiles, setValue]
    );

    const removeImage = useCallback(
      (index: number) => {
        // Revoke preview URL to prevent memory leaks
        URL.revokeObjectURL(imagePreviews[index]);

        const newFiles = imageFiles.filter((_, i) => i !== index);
        const newPreviews = imagePreviews.filter((_, i) => i !== index);

        setImageFiles(newFiles);
        setImagePreviews(newPreviews);
        setValue("images", newFiles as any, { shouldValidate: true });
      },
      [imageFiles, imagePreviews, setValue]
    );

    const handleDrag = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "dragenter" || e.type === "dragover") {
        setDragActive(true);
      } else if (e.type === "dragleave") {
        setDragActive(false);
      }
    }, []);

    const handleDrop = useCallback(
      (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleImageSelect(e.dataTransfer.files);
        }
      },
      [handleImageSelect]
    );

    return (
      <Card>
        <CardHeader>
          <CardTitle>Product Images</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Controller
            name="images"
            control={control}
            render={({ field }) => (
              <>
                {/* Upload Area */}
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
                    dragActive
                      ? "border-primary bg-primary/5"
                      : errors.images
                      ? "border-destructive"
                      : "border-muted hover:border-primary"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() =>
                    document.getElementById("image-upload")?.click()
                  }
                >
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Click to select or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    PNG, JPG, WebP up to 5MB (Max 10 images){" "}
                    <span className="text-destructive">*</span>
                  </p>
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => handleImageSelect(e.target.files)}
                  />
                </div>

                {/* Image Preview Grid */}
                {imagePreviews.length > 0 && (
                  <div className="grid grid-cols-2 gap-2">
                    {imagePreviews.map((preview, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={preview}
                          alt={`Product ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                        {index === 0 && (
                          <span className="absolute bottom-1 left-1 text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded">
                            Primary
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {errors.images && (
                  <p className="text-sm text-destructive">
                    {errors.images.message}
                  </p>
                )}
              </>
            )}
          />
        </CardContent>
      </Card>
    );
  }
);

ImagesUploader.displayName = "ImagesUploader";
