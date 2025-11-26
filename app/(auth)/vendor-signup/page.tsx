"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { useRegisterMutation } from "@/store/api/authApi";
import { SignupStep } from "./_components/SignupStep";
import { StoreInfoStep } from "./_components/StoreInfoStep";
import { KYCStep } from "./_components/KYCStep";
import { StepIndicator } from "./_components/StepIndicator";
import type { SignupFormData, StoreInfoFormData } from "./_components/schemas";

export default function VendorSignupPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  // Store data from each step
  const [signupData, setSignupData] = useState<SignupFormData | null>(null);
  const [storeData, setStoreData] = useState<StoreInfoFormData | null>(null);

  // RTK Query mutation
  const [register, { isLoading: isRegistering }] = useRegisterMutation();

  const progress = (currentStep / 3) * 100;

  // Handle Step 1: Signup
  const handleSignupSubmit = async (data: SignupFormData) => {
    try {
      await register({
        name: data.name,
        email: data.email,
        password: data.password,
        role: "vendor",
      }).unwrap();

      setSignupData(data);
      setCurrentStep(2);
      toast.success("Account created! Now let's set up your store.");
    } catch (error: any) {
      toast.error(error.data?.message || "Registration failed");
    }
  };

  // Handle Step 2: Store Info
  const handleStoreInfoSubmit = (data: StoreInfoFormData) => {
    setStoreData(data);
    setCurrentStep(3);
    toast.success("Store information saved!");
  };

  // Handle Step 3: KYC
  const handleKYCSubmit = async (ownerDoc: File, storeDoc: File) => {
    // Here you would upload files to your backend
    console.log("Owner Document:", ownerDoc);
    console.log("Store Document:", storeDoc);
    console.log("All Data:", { signupData, storeData });

    toast.success("Vendor registration complete! Redirecting to dashboard...");

    setTimeout(() => {
      router.push("/vendor/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-orange-500/5 px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <Card className="shadow-2xl">
          <CardHeader className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <CardTitle className="text-3xl font-bold">
                Become a Vendor
              </CardTitle>
              <span className="text-sm text-muted-foreground">
                Step {currentStep} of 3
              </span>
            </div>

            {/* Description */}
            <CardDescription>
              {currentStep === 1 && "Create your vendor account"}
              {currentStep === 2 && "Tell us about your business"}
              {currentStep === 3 && "Upload verification documents"}
            </CardDescription>

            {/* Progress Bar */}
            <Progress value={progress} className="h-2" />

            {/* Step Indicators */}
            <StepIndicator currentStep={currentStep} />
          </CardHeader>

          <CardContent>
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <SignupStep
                  onNext={handleSignupSubmit}
                  isLoading={isRegistering}
                />
              )}

              {currentStep === 2 && (
                <StoreInfoStep
                  onNext={handleStoreInfoSubmit}
                  onBack={() => setCurrentStep(1)}
                />
              )}

              {currentStep === 3 && (
                <KYCStep
                  onSubmit={handleKYCSubmit}
                  onBack={() => setCurrentStep(2)}
                />
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
