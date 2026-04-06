"use client";

import { DocumentTable } from "@/components/documents/DocumentTable";
import { Filter, Search, Download, Trash2, MoreHorizontal } from "lucide-react";

export default function DocumentsPage() {
  return (
    <div className="flex flex-col gap-8 animate-in max-w-6xl mx-auto">
       {/* Page Header */}
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
             <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Documents Library</h1>
             <p className="text-sm text-gray-500">Manage all your uploaded and processed documents.</p>
          </div>
          <div className="flex items-center gap-3">
             <button className="btn-secondary h-10 text-xs px-4 border-gray-200 shadow-sm font-bold uppercase tracking-widest">
               Export Data
             </button>
             <button className="btn-primary h-10 text-xs px-4 shadow-lg shadow-blue-500/20 font-bold uppercase tracking-widest">
               + Upload New
             </button>
          </div>
       </div>

       {/* Toolbar Area */}
       <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <div className="relative flex-1">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
             <input 
               type="text" 
               placeholder="Search by filename, vendor, or date..." 
               className="w-full pl-10 h-10 bg-gray-50/50 border-gray-100 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
             />
          </div>
          <div className="flex items-center gap-2">
             <FilterButton label="All Types" />
             <FilterButton label="Statuses" />
             <FilterButton label="Date Range" />
          </div>
       </div>

       {/* Table View */}
       <DocumentTable />

       {/* Selection Toolbar (Floating pseudo-stat) */}
       <div className="flex items-center justify-between px-6 py-4 bg-gray-900 text-white rounded-xl shadow-2xl">
          <div className="flex items-center gap-6">
             <span className="text-xs font-bold uppercase tracking-wider opacity-60">Selection</span>
             <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="text-sm font-bold tracking-tight">0 items selected</span>
             </div>
          </div>
          <div className="flex items-center gap-3 opacity-30 pointer-events-none">
             <button className="flex items-center gap-2 text-xs font-bold uppercase py-2 px-3 border border-white/10 rounded-lg"><Download className="h-3.5 w-3.5" /> Download</button>
             <button className="flex items-center gap-2 text-xs font-bold uppercase py-2 px-3 border border-white/10 rounded-lg"><Trash2 className="h-3.5 w-3.5 text-rose-400" /> Delete</button>
             <button className="p-2 border border-white/10 rounded-lg"><MoreHorizontal className="h-4 w-4" /></button>
          </div>
       </div>
    </div>
  );
}

function FilterButton({ label }: { label: string }) {
  return (
    <button className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-gray-600 border border-gray-100 rounded-lg hover:bg-gray-50 transition-all truncate">
       {label} <ChevronDown className="h-3.5 w-3.5 text-gray-400" />
    </button>
  );
}

import { ChevronDown } from "lucide-react";
