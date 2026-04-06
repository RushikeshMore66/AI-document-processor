import { UploadZone } from "@/components/UploadZone";
import { BrainCircuit, Info, Zap } from "lucide-react";
import Link from "next/link";

export default function UploadPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 animate-in">
       {/* Background Decoration */}
       <div className="fixed top-0 right-0 -z-10 aspect-square w-[600px] bg-blue-50/50 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />

       {/* Header */}
       <div className="text-center mb-16 px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold mb-6 border border-blue-100">
             <Zap className="h-3 w-3 fill-current" /> Auto-Classification Active
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4 sm:text-5xl">
             New Document Intelligence
          </h1>
          <p className="text-lg font-medium text-gray-500 max-w-2xl mx-auto leading-relaxed">
             Securely upload your financial or legal documents. Our 9-node AI pipeline 
             will classify, extract, and analyze the content in seconds.
          </p>
       </div>

       {/* Upload Area */}
       <UploadZone />

       {/* Info Box */}
       <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card p-8 bg-gray-900 text-white border-0 shadow-2xl">
             <div className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center mb-6">
                <BrainCircuit className="h-6 w-6 text-blue-400" />
             </div>
             <h4 className="text-lg font-bold mb-3">AI Reasoning (Node 6)</h4>
             <p className="text-sm text-gray-400 leading-relaxed font-medium">
               Our system doesn't just extract text — it reasons over it. It cross-checks 
               math on invoices and identifies risky liability clauses in contracts 
               compared to your established business standards.
             </p>
          </div>

          <div className="glass-card p-8 border-gray-100 flex flex-col justify-between">
             <div>
                <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center mb-6">
                   <Info className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Batch Processing</h4>
                <p className="text-sm text-gray-500 leading-relaxed font-medium">
                  Have hundreds of documents? Drag and drop entire folders. Our 
                  distributed background workers will handle the load without locking your interface.
                </p>
             </div>
             <Link href="/documentation" className="text-blue-600 text-xs font-bold uppercase tracking-widest mt-8 flex items-center gap-2 hover:gap-4 transition-all">
               View API Docs →
             </Link>
          </div>
       </div>
    </div>
  );
}
