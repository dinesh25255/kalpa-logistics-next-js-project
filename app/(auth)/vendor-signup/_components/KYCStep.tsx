"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileUpload } from "./FileUpload";

interface KYCStepProps {
  onSubmit: (ownerDoc: File, storeDoc: File) => void;
  onBack: () => void;
}

export function KYCStep({ onSubmit, onBack }: KYCStepProps) {
  const [ownerDoc, setOwnerDoc] = useState<File | null>(null);
  const [storeDoc, setStoreDoc] = useState<File | null>(null);
  const [errors, setErrors] = useState<{
    ownerDoc?: string;
    storeDoc?: string;
  }>({});

  const handleSubmit = () => {
    // Validate files
    const newErrors: { ownerDoc?: string; storeDoc?: string } = {};

    if (!ownerDoc) newErrors.ownerDoc = "Owner document is required";
    if (!storeDoc) newErrors.storeDoc = "Store document is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Clear errors and submit
    setErrors({});
    onSubmit(ownerDoc!, storeDoc!);
  };

  return (
    <motion.div
      key="kyc"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      {/* Owner Identity Document */}
      <FileUpload
        label="Owner Identity Document"
        description="Upload Passport, License, or Citizenship"
        file={ownerDoc}
        onFileChange={(file) => {
          setOwnerDoc(file);
          if (file) setErrors((prev) => ({ ...prev, ownerDoc: undefined }));
        }}
        accept="image/*,.pdf"
        error={errors.ownerDoc}
      />

      {/* Store Registration Document */}
      <FileUpload
        label="Store Registration Document"
        description="Upload PAN or VAT certificate"
        file={storeDoc}
        onFileChange={(file) => {
          setStoreDoc(file);
          if (file) setErrors((prev) => ({ ...prev, storeDoc: undefined }));
        }}
        accept=".pdf,image/*"
        error={errors.storeDoc}
      />

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="w-full"
        >
          Back
        </Button>
        <Button
          type="button"
          onClick={handleSubmit}
          className="w-full bg-orange-500 hover:bg-orange-600"
        >
          Complete Registration
        </Button>
      </div>
    </motion.div>
  );
}
