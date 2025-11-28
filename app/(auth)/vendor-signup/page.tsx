"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { logout } from "@/store/slices/authSlice";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { useRegisterVendorMutation } from "@/store/api/vendorApi";
import { Step1BasicInfo } from "./_components/Step1BasicInfo";
import { Step2BusinessInfo } from "./_components/Step2BusinessInfo";
import { Step3Media } from "./_components/Step3Media";
import { Step4KYC } from "./_components/Step4KYC";
import { SignupStep } from "./_components/SignupStep";
import { useRegisterMutation } from "@/store/api/authApi";
import type {
  Step1FormData,
  Step2FormData,
  Step3FormData,
  Step4FormData,
  SignupFormData,
} from "./_components/schemas";

export default function VendorSignupPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  const [registerVendor, { isLoading: isVendorRegistering }] =
    useRegisterVendorMutation();
  const [registerUser, { isLoading: isUserRegistering }] =
    useRegisterMutation();

  const [currentStep, setCurrentStep] = useState(0); // 0 = Signup, 1-4 = Vendor Steps
  const [showSignupStep, setShowSignupStep] = useState(true);
  const [wentThroughSignup, setWentThroughSignup] = useState(false);

  // Store data from each step
  const [step1Data, setStep1Data] = useState<Step1FormData | null>(null);
  const [step2Data, setStep2Data] = useState<Step2FormData | null>(null);
  const [step3Data, setStep3Data] = useState<Step3FormData | null>(null);
  const [step3Files, setStep3Files] = useState<{
    shopLogo: File | null;
    coverImage: File | null;
  }>({
    shopLogo: null,
    coverImage: null,
  });

  useEffect(() => {
    if (user) {
      if (user.role === "vendor") {
        toast.info("You are already a vendor!");
        router.push("/vendor/dashboard");
      } else if (isAuthenticated) {
        // User exists but not a vendor, skip signup step
        setShowSignupStep(false);
        setCurrentStep(1);
      }
    } else {
      // New user, show signup step
      setShowSignupStep(true);
      setCurrentStep(0);
    }
  }, [user, isAuthenticated, router]);

  // Step 0: User Signup
  const handleSignupSubmit = async (data: SignupFormData) => {
    try {
      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
        role: "vendor",
      }).unwrap();
      toast.success("Account created! Proceeding to vendor setup.");
      setWentThroughSignup(true); // Track that user went through signup
      setShowSignupStep(false);
      setCurrentStep(1);
    } catch (error: any) {
      toast.error(error.data?.message || "Registration failed");
    }
  };

  // Step 1: Basic Info
  const handleStep1Submit = (data: Step1FormData) => {
    setStep1Data(data);
    setCurrentStep(2);
  };

  // Step 2: Business Info
  const handleStep2Submit = (data: Step2FormData) => {
    setStep2Data(data);
    setCurrentStep(3);
  };

  // Step 3: Media
  const handleStep3Submit = (
    data: Step3FormData,
    files: { shopLogo: File | null; coverImage: File | null }
  ) => {
    setStep3Data(data);
    setStep3Files(files);
    setCurrentStep(4);
  };

  // Step 4: KYC & Final Submit
  const handleFinalSubmit = async (
    step4Data: Step4FormData,
    kycFiles: File[]
  ) => {
    if (!step1Data || !step2Data || !step3Data || !step3Files.shopLogo) {
      toast.error("Missing previous step data");
      return;
    }

    const formData = new FormData();

    // Append JSON fields
    formData.append("name", step1Data.name);
    formData.append("slug", step1Data.slug);
    formData.append("shopDescription", step1Data.shopDescription);
    formData.append("contact", JSON.stringify(step1Data.contact));

    formData.append("businessInfo", JSON.stringify(step2Data.businessInfo));
    formData.append("provinceId", step2Data.provinceId);
    formData.append("districtId", step2Data.districtId);
    formData.append("cityId", step2Data.cityId);
    formData.append("fullAddress", step2Data.fullAddress);
    formData.append(
      "shopEstablishedDate",
      new Date(step2Data.shopEstablishedDate).toISOString()
    );
    formData.append("shopCategoryId", step2Data.shopCategoryId);

    if (step3Data.socialLinks) {
      formData.append("socialLinks", JSON.stringify(step3Data.socialLinks));
    }

    if (step4Data.settings) {
      formData.append("settings", JSON.stringify(step4Data.settings));
    }

    // Append KYC Metadata
    const kycMetadata = (step4Data as any).kyc.map((item: any) => ({
      type: item.type,
      status: item.status,
    }));
    formData.append("kyc", JSON.stringify(kycMetadata));

    // Append Files
    formData.append("shopLogo", step3Files.shopLogo);
    if (step3Files.coverImage) {
      formData.append("coverImage", step3Files.coverImage);
    }

    kycFiles.forEach((file, index) => {
      formData.append(`kyc[${index}].file`, file);
    });

    try {
      await registerVendor(formData).unwrap();

      // If user was already logged in as customer (didn't go through signup), require re-login
      if (!wentThroughSignup) {
        dispatch(logout());
        router.push("/auth?redirect=vendor-signup");
      } else {
        // New user who went through signup - direct to dashboard
        toast.success("Vendor registration submitted successfully!");
        router.push("/vendor/dashboard");
      }
    } catch (error: any) {
      console.error("Vendor registration error:", error);
      toast.error(error.data?.message || "Vendor registration failed");
    }
  };

  if (isUserRegistering) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-orange-500/5 px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl"
      >
        <Card className="shadow-2xl">
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-3xl font-bold">
                Become a Vendor
              </CardTitle>
              {currentStep > 0 && (
                <span className="text-sm text-muted-foreground">
                  Step {currentStep} of {totalSteps}
                </span>
              )}
            </div>

            <CardDescription>
              {currentStep === 0 && "Create your account to get started"}
              {currentStep === 1 && "Basic Shop Information"}
              {currentStep === 2 && "Business & Location Details"}
              {currentStep === 3 && "Shop Media & Socials"}
              {currentStep === 4 && "KYC Documents & Settings"}
            </CardDescription>

            {currentStep > 0 && <Progress value={progress} className="h-2" />}
          </CardHeader>

          <CardContent>
            <AnimatePresence mode="wait">
              {currentStep === 0 && showSignupStep && (
                <SignupStep
                  onNext={handleSignupSubmit}
                  isLoading={isUserRegistering}
                />
              )}

              {currentStep === 1 && (
                <Step1BasicInfo
                  onNext={handleStep1Submit}
                  defaultValues={step1Data || {}}
                />
              )}

              {currentStep === 2 && (
                <Step2BusinessInfo
                  onNext={handleStep2Submit}
                  onBack={() => setCurrentStep(1)}
                  defaultValues={step2Data || {}}
                />
              )}

              {currentStep === 3 && (
                <Step3Media
                  onNext={handleStep3Submit}
                  onBack={() => setCurrentStep(2)}
                  defaultValues={step3Data || {}}
                />
              )}

              {currentStep === 4 && (
                <Step4KYC
                  onSubmit={(data, files) => handleFinalSubmit(data, files)}
                  onBack={() => setCurrentStep(3)}
                  isLoading={isVendorRegistering}
                />
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
