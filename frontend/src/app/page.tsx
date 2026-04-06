import { KPIStats } from "@/components/dashboard/KPIStats";
import { DocumentTable } from "@/components/documents/DocumentTable";
import { UploadCloud, FileSearch, ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-10 animate-in">
      {/* Welcome Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Workspace Dashboard</h1>
        <p className="text-gray-500">Welcome back. Here is an overview of your document processing operations.</p>
      </div>

      {/* KPI Stats */}
      <KPIStats />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Table and Overview */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <DocumentTable />
          
          {/* Quick Stats / Charts placeholder */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-4">
                <FileSearch className="h-4 w-4 text-blue-600" />
                Processing Accuracy
              </h4>
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full border-8 border-blue-500 border-t-blue-100 flex items-center justify-center">
                  <span className="text-xl font-bold italic">98%</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-gray-700">Excellent reliability</span>
                  <span className="text-xs text-gray-400">Based on last 500 verifications</span>
                </div>
              </div>
            </div>
            
            <div className="glass-card p-6">
              <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-4">
                <Zap className="h-4 w-4 text-amber-500" />
                Quick Actions
              </h4>
              <div className="flex flex-col gap-2">
                <Link href="/upload" className="btn-primary w-full text-xs py-2 h-auto gap-2">
                  <UploadCloud className="h-3.5 w-3.5" /> Bulk Upload PDF
                </Link>
                <button className="btn-secondary w-full text-xs py-2 h-auto">
                  Export Monthly Report
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Activity / Sidebar stats */}
        <div className="flex flex-col gap-6">
           {/* Recent Activity Card */}
           <div className="glass-card p-6">
             <h4 className="text-sm font-semibold text-gray-900 mb-6 uppercase tracking-wider">System Activity</h4>
             <div className="space-y-6">
                {[
                  { user: "AI Agent", action: "Processed INV-902", time: "2m ago", icon: "✨" },
                  { user: "Jane Doe", action: "Uploaded contract.pdf", time: "15m ago", icon: "📄" },
                  { user: "Webhook", action: "Triggered ERP Sync", time: "1h ago", icon: "⚡" },
                  { user: "System", action: "Updated FAISS Index", time: "3h ago", icon: "🗄️" },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-gray-50 flex items-center justify-center text-sm">
                      {item.icon}
                    </div>
                    <div className="flex flex-col">
                      <p className="text-sm font-medium text-gray-900 leading-none">{item.action}</p>
                      <p className="text-xs text-gray-400 mt-1">{item.user} • {item.time}</p>
                    </div>
                  </div>
                ))}
             </div>
             <button className="w-full mt-6 py-2 text-xs font-semibold text-gray-500 hover:text-gray-700 transition-colors uppercase tracking-widest border-t">
               View Activity Log
             </button>
           </div>

           {/* Processing Speed Card */}
           <div className="glass-card p-6 bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-0">
             <h4 className="text-sm font-semibold mb-4 opacity-80 uppercase tracking-wider">Average Speed</h4>
             <div className="flex items-baseline gap-2">
               <span className="text-4xl font-bold tracking-tighter">1.2s</span>
               <span className="text-sm opacity-60">per document</span>
             </div>
             <div className="mt-6 flex flex-col gap-2">
                <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-white rounded-full shadow-[0_0_12px_rgba(255,255,255,0.5)]" />
                </div>
                <p className="text-[10px] opacity-60 font-medium">85% faster than Q1 benchmark</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
