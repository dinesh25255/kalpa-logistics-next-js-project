"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { storeInfoSchema, StoreInfoFormData } from "./schemas";

interface StoreInfoStepProps {
  onNext: (data: StoreInfoFormData) => void;
  onBack: () => void;
}

export function StoreInfoStep({ onNext, onBack }: StoreInfoStepProps) {
  const form = useForm<StoreInfoFormData>({
    resolver: zodResolver(storeInfoSchema),
    defaultValues: {
      businessName: "",
      businessEmail: "",
      phone: "",
      address: "",
      registrationNumber: "",
      taxNumber: "",
    },
  });

  return (
    <motion.form
      key="store-info"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      onSubmit={form.handleSubmit(onNext)}
      className="space-y-4"
    >
      {/* Business Name & Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="businessName">Business Name</Label>
          <Input
            id="businessName"
            {...form.register("businessName")}
            placeholder="My Store"
          />
          {form.formState.errors.businessName && (
            <p className="text-sm text-red-500">
              {form.formState.errors.businessName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="businessEmail">Business Email</Label>
          <Input
            id="businessEmail"
            type="email"
            {...form.register("businessEmail")}
            placeholder="store@example.com"
          />
          {form.formState.errors.businessEmail && (
            <p className="text-sm text-red-500">
              {form.formState.errors.businessEmail.message}
            </p>
          )}
        </div>
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          id="phone"
          {...form.register("phone")}
          placeholder="+977-9876543210"
        />
        {form.formState.errors.phone && (
          <p className="text-sm text-red-500">
            {form.formState.errors.phone.message}
          </p>
        )}
      </div>

      {/* Address */}
      <div className="space-y-2">
        <Label htmlFor="address">Business Address</Label>
        <Textarea
          id="address"
          {...form.register("address")}
          placeholder="Street, City, State, ZIP"
          rows={3}
        />
        {form.formState.errors.address && (
          <p className="text-sm text-red-500">
            {form.formState.errors.address.message}
          </p>
        )}
      </div>

      {/* Registration & Tax Numbers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="registrationNumber">Registration Number</Label>
          <Input
            id="registrationNumber"
            {...form.register("registrationNumber")}
            placeholder="REG-123456"
          />
          {form.formState.errors.registrationNumber && (
            <p className="text-sm text-red-500">
              {form.formState.errors.registrationNumber.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="taxNumber">Tax Number (PAN/VAT)</Label>
          <Input
            id="taxNumber"
            {...form.register("taxNumber")}
            placeholder="TAX-789012"
          />
          {form.formState.errors.taxNumber && (
            <p className="text-sm text-red-500">
              {form.formState.errors.taxNumber.message}
            </p>
          )}
        </div>
      </div>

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
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600"
        >
          Continue
        </Button>
      </div>
    </motion.form>
  );
}
