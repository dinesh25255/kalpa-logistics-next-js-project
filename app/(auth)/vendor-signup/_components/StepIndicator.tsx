"use client";

import { CheckCircle2, Store, FileText } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="flex justify-between pt-2">
      {/* Step 1: Signup */}
      <div className="flex flex-col items-center gap-1">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            currentStep >= 1
              ? "bg-orange-500 text-white"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {currentStep > 1 ? <CheckCircle2 className="h-5 w-5" /> : "1"}
        </div>
        <span className="text-xs text-muted-foreground">Signup</span>
      </div>

      {/* Step 2: Store Info */}
      <div className="flex flex-col items-center gap-1">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            currentStep >= 2
              ? "bg-orange-500 text-white"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {currentStep > 2 ? (
            <CheckCircle2 className="h-5 w-5" />
          ) : (
            <Store className="h-4 w-4" />
          )}
        </div>
        <span className="text-xs text-muted-foreground">Store Info</span>
      </div>

      {/* Step 3: KYC */}
      <div className="flex flex-col items-center gap-1">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            currentStep >= 3
              ? "bg-orange-500 text-white"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <FileText className="h-4 w-4" />
        </div>
        <span className="text-xs text-muted-foreground">KYC</span>
      </div>
    </div>
  );
}
