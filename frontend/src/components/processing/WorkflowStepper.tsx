"use client";

import { cn } from "@/lib/utils";
import { Check, Circle, Loader2, AlertCircle } from "lucide-react";

const STEPS = [
  { id: "document_loader", label: "Loading" },
  { id: "ocr_node", label: "OCR" },
  { id: "preprocessing", label: "Prep" },
  { id: "rag_retrieval", label: "RAG" },
  { id: "llm_extraction", label: "Extract" },
  { id: "reasoning", label: "Reason" },
  { id: "output_node", label: "Save" },
  { id: "automation", label: "Automate" },
];

interface Props {
  currentStep?: string;
  status: "uploaded" | "processing" | "completed" | "failed";
  error?: string | null;
}

export function WorkflowStepper({ currentStep, status, error }: Props) {
  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);
  const isFailed = status === "failed";
  const isCompleted = status === "completed";

  return (
    <div className="w-full py-4 px-2">
      <div className="relative flex items-center justify-between">
        {/* Background Line */}
        <div className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 bg-gray-100" />
        
        {/* Progress Line */}
        <div 
          className={cn(
            "absolute top-1/2 left-0 h-0.5 -translate-y-1/2 transition-all duration-500",
            isFailed ? "bg-rose-500" : "bg-blue-500"
          )}
          style={{ 
            width: isCompleted ? "100%" : `${(Math.max(0, currentIndex) / (STEPS.length - 1)) * 100}%` 
          }}
        />

        {STEPS.map((step, idx) => {
          const isDone = isCompleted || idx < currentIndex;
          const isActive = idx === currentIndex && !isCompleted && !isFailed;
          const isPending = idx > currentIndex && !isCompleted;
          const isStepFailed = isFailed && idx === currentIndex;

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-300",
                  isDone ? "bg-blue-600 border-blue-600 text-white" :
                  isActive ? "bg-white border-blue-600 text-blue-600 shadow-[0_0_12px_rgba(37,99,235,0.2)]" :
                  isStepFailed ? "bg-rose-600 border-rose-600 text-white" :
                  "bg-white border-gray-200 text-gray-400"
                )}
              >
                {isDone ? (
                  <Check className="h-4 w-4 stroke-[3px]" />
                ) : isActive ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : isStepFailed ? (
                  <AlertCircle className="h-4 w-4" />
                ) : (
                  <span className="text-[10px] font-bold">{idx + 1}</span>
                )}
              </div>
              <span 
                className={cn(
                  "absolute top-10 text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap",
                  isActive ? "text-blue-600" : isDone ? "text-gray-900" : isStepFailed ? "text-rose-600" : "text-gray-400"
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
      
      {/* Error message if failed */}
      {isFailed && error && (
        <div className="mt-12 p-3 rounded-md bg-rose-50 border border-rose-100 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-rose-800">Processing Error</span>
            <p className="text-xs text-rose-600 leading-relaxed">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
}
