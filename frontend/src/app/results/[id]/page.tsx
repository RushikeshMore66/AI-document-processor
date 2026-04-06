"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api, StatusUpdate } from "@/lib/api";
import { DocumentPreview } from "@/components/inspect/DocumentPreview";
import { DataInspector } from "@/components/inspect/DataInspector";
import { WorkflowStepper } from "@/components/processing/WorkflowStepper";
import { 
  ArrowLeft, 
  Share2, 
  MoreHorizontal,
  ChevronRight,
  ShieldCheck,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DocumentDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params.id as string;

  const [streamNode, setStreamNode] = useState<string>("upload_node");
  const [isStreaming, setIsStreaming] = useState(false);

  // 1. Fetch initial result
  const { data, isLoading, error } = useQuery({
    queryKey: ["document", id],
    queryFn: () => api.getResult(id),
  });

  // 2. Handle real-time status if still processing
  useEffect(() => {
    if (data && (data.status === "processing" || data.status === "uploaded") && !isStreaming) {
      setIsStreaming(true);
      
      const cleanup = api.streamStatus(id, (update: StatusUpdate) => {
        if (update.node) setStreamNode(update.node);
        
        if (update.status === "completed") {
          setIsStreaming(false);
          // Invalidate query to fetch final results
          queryClient.invalidateQueries({ queryKey: ["document", id] });
          cleanup();
        } else if (update.status === "failed") {
          setIsStreaming(false);
          queryClient.invalidateQueries({ queryKey: ["document", id] });
          cleanup();
        }
      });

      return () => cleanup();
    }
  }, [data, id, isStreaming, queryClient]);

  if (isLoading) {
    return (
      <div className="h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 lg:pl-64">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
          <p className="text-sm font-medium text-gray-500">Retrieving intelligence...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 text-center bg-rose-50 border border-rose-200 rounded-lg max-w-md mx-auto mt-20 lg:ml-[calc(50%+32px)]">
         <h2 className="text-rose-800 font-bold mb-2">Error Loading Document</h2>
         <p className="text-rose-600 text-sm mb-4">The requested document could not be retrieved or analyzed.</p>
         <Link href="/" className="btn-primary text-xs h-9">Return to Dashboard</Link>
      </div>
    );
  }

  const isDocReady = data.status === "completed";

  return (
    <div className="fixed inset-0 lg:pl-64 flex flex-col bg-white z-20 animate-in">
       {/* Sub-header / Breadcrumbs */}
       <div className="flex shrink-0 items-center justify-between px-6 py-4 border-b bg-white">
          <div className="flex items-center gap-4">
             <button 
               onClick={() => router.back()} 
               className="p-2 -ml-2 hover:bg-gray-50 rounded-full text-gray-400 group transition-all"
             >
                <ArrowLeft className="h-5 w-5 group-hover:text-gray-900 group-hover:-translate-x-0.5 transition-transform" />
             </button>
             <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-400">Documents</span>
                <ChevronRight className="h-4 w-4 text-gray-300" />
                <span className="text-sm font-bold text-gray-900 truncate max-w-[200px]">
                  {id.slice(0, 8)}...
                </span>
                {isDocReady && (
                  <span className="ml-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase tracking-wider">
                    <ShieldCheck className="h-3 w-3" /> Verified by AI
                  </span>
                )}
             </div>
          </div>

          <div className="flex items-center gap-3">
             <button className="btn-secondary h-9 text-xs gap-2 hover:border-gray-300"><Share2 className="h-4 w-4" /> Share</button>
             <button className="p-2 hover:bg-gray-50 rounded-md text-gray-400 border"><MoreHorizontal className="h-5 w-5" /></button>
          </div>
       </div>

       {/* Processing Banner (SSE Workflow Visualization) */}
       {!isDocReady && (
         <div className="bg-gray-900 p-8 flex flex-col items-center shadow-inner relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-blue-600/10 blur-[80px]" />
            
            <div className="relative z-10 w-full max-w-4xl flex flex-col items-center gap-2">
               <h3 className="text-white text-base font-bold tracking-tight mb-6">AI Orchestration in Progress</h3>
               <WorkflowStepper 
                 status={data.status} 
                 error={data.error} 
                 currentStep={streamNode} 
               />
            </div>
         </div>
       )}

       {/* Main Split View */}
       <div className={cn(
         "flex-1 flex overflow-hidden transition-all duration-700",
         !isDocReady && "opacity-40 grayscale-[0.8]"
       )}>
          {/* Left: Preview */}
          <div className="flex-1 overflow-hidden relative">
             <DocumentPreview fileUrl={`/data/uploads/${id}`} />
          </div>

          {/* Right: Intelligence Panel */}
          <div className="w-[500px] shrink-0 overflow-hidden shadow-2xl border-l">
             <DataInspector 
               documentType={data.document_type || "unknown"}
               invoiceData={data.document_type === "invoice" ? data.extracted_data : null}
               contractData={data.document_type === "contract" ? data.extracted_data : null}
             />
          </div>
       </div>
    </div>
  );
}
