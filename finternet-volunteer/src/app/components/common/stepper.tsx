"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepperProps {
  steps: string[];
  currentStep: number;
  className?: string;
}

export function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn("mx-auto w-full max-w-md", className)}>
      <div className="flex justify-between items-center">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;
          const isUpcoming = stepNumber > currentStep;

          return (
            <div key={step} className="flex items-center">
              {/* Step Circle */}
              <div
                className={cn(
                  "flex justify-center items-center rounded-full w-8 h-8 font-medium text-sm transition-colors",
                  {
                    "bg-[#76A5F4] text-white": isActive || isCompleted,
                    "bg-gray-200 text-gray-500": isUpcoming,
                  }
                )}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span>{stepNumber}</span>
                )}
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className={cn("mx-2 w-16 sm:w-24 h-0.5 transition-colors", {
                    "bg-[#76A5F4]": stepNumber < currentStep,
                    "bg-gray-200": stepNumber >= currentStep,
                  })}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
