"use client";

import { useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { 
  UploadCloud, 
  FileText, 
  X, 
  CheckCircle2, 
  Loader2, 
  AlertCircle,
  FileCheck,
  ShieldCheck,
  ChevronRight
} from "lucide-react";
import { api, StatusUpdate } from "@/lib/api";
import { cn } from "@/lib/utils";

type Status = "idle" | "uploading" | "processing" | "success" | "error";

export function UploadZone() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentNode, setCurrentNode] = useState<string>("upload_node");
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setError(null);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const falling = e.dataTransfer.files?.[0];
    if (falling) {
      setFile(falling);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    try {
      setStatus("uploading");
      
      // 1. Upload file
      const { document_id } = await api.uploadDocument(file);
      
      // 2. Initiate processing
      setStatus("processing");
      await api.processDocument(document_id);

      // 3. Listen to SSE status stream
      const cleanup = api.streamStatus(document_id, (update: StatusUpdate) => {
        if (update.status === "processing" && update.node) {
          setCurrentNode(update.node);
        } else if (update.status === "completed") {
          setStatus("success");
          cleanup();
          setTimeout(() => {
            router.push(`/results/${document_id}`);
          }, 1000);
        } else if (update.status === "failed") {
          setError(update.error || "Processing failed");
          setStatus("error");
          cleanup();
        }
      });

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Integration error");
      setStatus("error");
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-2xl mx-auto w-full animate-in">
       {/* Main Drop Area */}
       <div 
         onDragOver={(e) => e.preventDefault()}
         onDrop={onDrop}
         onClick={() => status === "idle" && fileInputRef.current?.click()}
         className={cn(
           "relative flex flex-col items-center justify-center border-2 border-dashed rounded-2xl transition-all duration-300 p-12",
           file ? "border-blue-500 bg-blue-50/30" : "border-gray-200 hover:border-gray-300 hover:bg-gray-50/50 cursor-pointer",
           status !== "idle" && "pointer-events-none opacity-80"
         )}
       >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={onFileChange} 
            className="hidden" 
            accept=".pdf,.png,.jpg,.jpeg" 
          />

          {!file ? (
            <>
               <div className="h-16 w-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <UploadCloud className="h-8 w-8" />
               </div>
               <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Upload Source Document</h3>
               <p className="text-sm text-gray-500 text-center max-w-xs">
                 Drag & drop your PDF, JPG, or PNG here. Our AI will handle the rest.
               </p>
               <div className="mt-8 flex gap-4">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white px-2 py-1 rounded border">PDF / Image</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white px-2 py-1 rounded border">Max 50MB</span>
               </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-4 w-full">
               <div className="h-20 w-16 bg-white border border-blue-200 rounded-lg shadow-xl flex flex-col items-center justify-end p-2 relative overflow-hidden group">
                  <FileText className="h-10 w-10 text-blue-600 mb-2" />
                  <div className="h-1 w-full bg-blue-600 rounded-full" />
                  {status === "idle" && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); setFile(null); }}
                      className="absolute top-1 right-1 p-1 bg-gray-900 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                       <X className="h-3 w-3" />
                    </button>
                  )}
               </div>
               <div className="text-center">
                  <p className="text-sm font-bold text-gray-900 truncate max-w-[240px]">{file.name}</p>
                  <p className="text-xs text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
               </div>
               
               {status === "idle" && (
                 <div className="flex flex-col gap-6 w-full max-w-sm mt-8 border-t pt-8">
                    <button 
                      onClick={handleUpload}
                      className="btn-primary w-full h-12 text-base shadow-lg shadow-blue-500/20 gap-2"
                    >
                      Process Document <ChevronRight className="h-4 w-4" />
                    </button>
                 </div>
               )}
            </div>
          )}

          {/* Real-time SSE Progress Overlays */}
          {status !== "idle" && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-8 bg-white/95 backdrop-blur-sm rounded-2xl animate-in">
               {status === "uploading" && <ProgressView icon={Loader2} label="Transporting file to secure cloud..." spin />}
               
               {status === "processing" && (
                 <ProgressView 
                   icon={ShieldCheck} 
                   label={`AI Node: ${currentNode.replace('_node', '').toUpperCase()}`} 
                   spin 
                 />
               )}
               
               {status === "success" && <ProgressView icon={CheckCircle2} label="Processing complete. Redirecting..." success />}
               
               {status === "error" && (
                 <div className="flex flex-col items-center gap-4">
                    <AlertCircle className="h-12 w-12 text-rose-500" />
                    <p className="text-sm font-bold text-rose-900">{error}</p>
                    <button onClick={() => { setStatus("idle"); setFile(null); }} className="btn-secondary h-9 text-xs">Try Again</button>
                 </div>
               )}
            </div>
          )}
       </div>

       {/* Trust Signals / Features */}
       <div className="grid grid-cols-3 gap-6 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <Feature icon={ShieldCheck} label="AES-256 Encryption" />
          <Feature icon={FileCheck} label="LLM Validation" />
          <Feature icon={CheckCircle2} label="Bank-Grade OCR" />
       </div>
    </div>
  );
}

function ProgressView({ icon: Icon, label, spin, success }: any) {
  return (
    <div className="flex flex-col items-center gap-6 animate-in">
       <div className={cn(
         "h-20 w-20 rounded-full flex items-center justify-center border-4",
         success ? "border-emerald-500 bg-emerald-50 text-emerald-500" : "border-blue-500 bg-blue-50 text-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.2)]"
       )}>
          <Icon className={cn("h-10 w-10", spin && "animate-spin")} />
       </div>
       <div className="flex flex-col items-center gap-2">
          <p className="text-sm font-bold text-gray-900 tracking-tight text-center">{label}</p>
          <div className="w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
             <div className={cn("h-full rounded-full transition-all duration-500", success ? "bg-emerald-500 w-full" : "bg-blue-600 w-2/3")} />
          </div>
       </div>
    </div>
  );
}

function Feature({ icon: Icon, label }: any) {
  return (
    <div className="flex items-center gap-2 justify-center">
       <Icon className="h-4 w-4 text-blue-600" />
       <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">{label}</span>
    </div>
  );
}
