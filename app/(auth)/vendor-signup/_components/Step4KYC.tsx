"use client";

import { useState, useCallback } from "react";
import { useForm, useFieldArray } from "react-hook-form";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { step4Schema, Step4FormData } from "./schemas";
import { Plus, Trash2, Upload, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step4Props {
  onSubmit: (data: Step4FormData, kycFiles: File[]) => void;
  onBack: () => void;
  isLoading: boolean;
}

export function Step4KYC({ onSubmit, onBack, isLoading }: Step4Props) {
  const [kycFiles, setKycFiles] = useState<{ [key: number]: File | null }>({});
  const [dragActiveIndex, setDragActiveIndex] = useState<number | null>(null);

  const form = useForm<Step4FormData>({
    resolver: zodResolver(step4Schema),
    defaultValues: {
      settings: {
        commissionRate: 0,
      },
      kyc: [{ type: "company_registration", status: "pending" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "kyc",
  });

  const handleFileChange = useCallback(
    (index: number, file: File | undefined) => {
      if (file) {
        setKycFiles((prev) => ({ ...prev, [index]: file }));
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

  const handleDrop = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActiveIndex(null);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setKycFiles((prev) => ({ ...prev, [index]: e.dataTransfer.files[0] }));
    }
  }, []);

  const handleSubmit = (data: Step4FormData) => {
    // Validate that all KYC entries have files
    const filesArray: File[] = [];
    for (let i = 0; i < fields.length; i++) {
      if (!kycFiles[i]) {
        form.setError(`kyc.${i}.type` as any, {
          type: "manual",
          message: "Document file is required",
        });
        return;
      }
      filesArray.push(kycFiles[i]!);
    }
    onSubmit(data, filesArray);
  };

  const removeFile = useCallback((index: number) => {
    setKycFiles((prev) => {
      const newFiles = { ...prev };
      delete newFiles[index];
      return newFiles;
    });
  }, []);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">KYC Documents</h3>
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
                      <SelectItem value="citizenship">Citizenship</SelectItem>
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
                      kycFiles[index]
                        ? "border-green-500/50 bg-green-500/5"
                        : ""
                    )}
                    onDragEnter={(e) => handleDrag(e, index)}
                    onDragLeave={(e) => handleDrag(e, index)}
                    onDragOver={(e) => handleDrag(e, index)}
                    onDrop={(e) => handleDrop(e, index)}
                    onClick={() =>
                      document.getElementById(`file-upload-${index}`)?.click()
                    }
                  >
                    <Input
                      id={`file-upload-${index}`}
                      type="file"
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) =>
                        handleFileChange(index, e.target.files?.[0])
                      }
                    />

                    {kycFiles[index] ? (
                      <div className="flex items-center justify-center gap-2 text-sm text-green-600">
                        <FileText className="h-4 w-4" />
                        <span className="truncate max-w-[150px]">
                          {kycFiles[index]?.name}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 ml-1 hover:text-destructive"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(index);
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
                      removeFile(index);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
          <h3 className="font-medium">Settings</h3>
          <FormField
            control={form.control}
            name="settings.commissionRate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Proposed Commission Rate (%)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="10"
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
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-between pt-4">
          <Button type="button" variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Submitting..." : "Submit Application"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
