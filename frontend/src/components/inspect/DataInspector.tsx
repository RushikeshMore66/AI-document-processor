"use client";

import { useState } from "react";
import { 
  FileJson, 
  ShieldAlert, 
  History, 
  Copy, 
  ExternalLink,
  ChevronRight,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = "data" | "risk" | "logs";

interface Props {
  invoiceData?: any;
  contractData?: any;
  documentType: string;
}

export function DataInspector({ invoiceData, contractData, documentType }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("data");
  
  const data = documentType === "invoice" ? invoiceData : contractData;

  const renderDataTab = () => {
    if (!data) return <p className="text-gray-500 italic p-8 text-center">No extraction data available.</p>;

    return (
      <div className="flex flex-col h-full bg-gray-50/50">
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Section: Core Info */}
          <section>
             <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
               <Info className="h-3 w-3" /> Core Information
             </h4>
             <div className="grid grid-cols-2 gap-x-8 gap-y-6 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                {documentType === "invoice" ? (
                  <>
                    <Item label="Vendor" value={data.vendor_name} />
                    <Item label="Invoice #" value={data.invoice_number} mono />
                    <Item label="Date" value={data.invoice_date} />
                    <Item label="Due Date" value={data.due_date} />
                    <Item label="Total" value={`$${data.total_amount?.toLocaleString()}`} highlight />
                    <Item label="Tax" value={`$${data.tax?.toLocaleString()}`} />
                  </>
                ) : (
                  <>
                    <Item label="Effective Date" value={data.effective_date} />
                    <Item label="Governing Law" value={data.governing_law} />
                    <Item label="Contract Value" value={data.contract_value ? `$${data.contract_value.toLocaleString()}` : "Not stated"} highlight />
                  </>
                )}
             </div>
          </section>

          {/* Section: Breakdown / Clauses */}
          <section>
             <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
               <FileJson className="h-3 w-3" /> {documentType === "invoice" ? "Line Items" : "Key Clauses"}
             </h4>
             <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                {documentType === "invoice" ? (
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="bg-gray-50 border-b">
                        <th className="px-4 py-2 font-semibold text-gray-600">Desc</th>
                        <th className="px-4 py-2 font-semibold text-gray-600 text-right">Amt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {data.line_items?.map((item: any, i: number) => (
                        <tr key={i} className="hover:bg-gray-50/50">
                          <td className="px-4 py-3 text-gray-700">{item.description}</td>
                          <td className="px-4 py-3 text-right font-mono text-gray-900">${item.amount?.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="divide-y">
                    <Clause label="Termination" content={data.termination_clause} />
                    <Clause label="Liability" content={data.liability_clause} />
                    <Clause label="Payment Terms" content={data.payment_terms} />
                  </div>
                )}
             </div>
          </section>
        </div>
      </div>
    );
  };

  const renderRiskTab = () => {
    if (!data) return <p className="text-gray-500 italic p-8 text-center text-sm">Analysing risk...</p>;
    
    return (
      <div className="p-8 space-y-8 animate-in bg-gray-50/30 h-full overflow-y-auto">
         {/* Summary */}
         <div className="bg-white p-6 rounded-xl border-l-4 border-l-blue-500 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Executive Summary</h3>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              {data.summary || data.reasoning_summary}
            </p>
         </div>

         {/* Flags */}
         <div className="grid grid-cols-1 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Risk Profile</h4>
                <div className="flex items-center gap-4">
                   <div className={cn(
                     "px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider",
                     data.risk_score === "low" ? "bg-emerald-50 text-emerald-600" :
                     data.risk_score === "medium" ? "bg-amber-50 text-amber-600" : "bg-rose-50 text-rose-600"
                   )}>
                      {data.risk_score} Risk
                   </div>
                   <div className="h-2 flex-1 bg-gray-100 rounded-full overflow-hidden">
                      <div className={cn(
                        "h-full transition-all duration-1000",
                        data.risk_score === "low" ? "bg-emerald-500 w-1/3" :
                        data.risk_score === "medium" ? "bg-amber-500 w-2/3" : "bg-rose-500 w-full"
                      )} />
                   </div>
                </div>
            </div>

            {/* Missing Items / Anamolies */}
            {(data.missing_clauses?.length > 0 || data.anomalies?.length > 0) && (
              <div className="bg-rose-50/50 p-6 rounded-xl border border-rose-100">
                <h4 className="text-xs font-bold text-rose-600 uppercase tracking-widest mb-4">Critical Findings</h4>
                <ul className="space-y-3">
                  {(data.missing_clauses || data.anomalies).map((item: string, i: number) => (
                    <li key={i} className="flex gap-3 text-sm text-rose-700">
                      <ShieldAlert className="h-4 w-4 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
         </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-white border-l">
      {/* Tabs Header */}
      <div className="flex shrink-0 items-center justify-between px-6 py-4 border-b bg-white">
        <div className="flex items-center gap-1">
           <TabButton active={activeTab === "data"} onClick={() => setActiveTab("data")} icon={FileJson} label="Extraction" />
           <TabButton active={activeTab === "risk"} onClick={() => setActiveTab("risk")} icon={ShieldAlert} label="Risk Analysis" />
           <TabButton active={activeTab === "logs"} onClick={() => setActiveTab("logs")} icon={History} label="System Logs" />
        </div>
        <button className="p-2 hover:bg-gray-50 rounded-md text-gray-400">
          <Copy className="h-4 w-4" />
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === "data" && renderDataTab()}
        {activeTab === "risk" && renderRiskTab()}
        {activeTab === "logs" && (
          <div className="p-8 text-center text-sm text-gray-400 italic">Processing logs streaming...</div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="shrink-0 p-6 border-t bg-gray-50/80 flex items-center justify-between">
         <button className="btn-secondary text-xs h-9">Flag Document</button>
         <button className="btn-primary text-xs h-9 gap-2">
           Approve & Sync <ExternalLink className="h-3 w-3" />
         </button>
      </div>
    </div>
  );
}

function Item({ label, value, mono = false, highlight = false }: { label: string; value?: string | number | null; mono?: boolean; highlight?: boolean }) {
  return (
     <div className="flex flex-col gap-1.5">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</span>
        <span className={cn(
          "text-sm font-semibold truncate",
          mono && "font-mono font-medium",
          highlight ? "text-blue-600" : "text-gray-900"
        )}>
           {value ?? "—"}
        </span>
     </div>
  );
}

function Clause({ label, content }: { label: string; content?: string | null }) {
  return (
    <div className="p-5 flex flex-col gap-2">
       <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-gray-900">{label} Clause</span>
          <button className="text-[10px] font-bold text-blue-600 uppercase">Verbatim</button>
       </div>
       <p className="text-xs text-gray-600 leading-relaxed font-medium">
         {content ?? "Missing from document"}
       </p>
    </div>
  );
}

function TabButton({ active, onClick, icon: Icon, label }: { active: boolean; onClick: () => void; icon: any; label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all",
        active ? "bg-gray-900 text-white shadow-md shadow-gray-200" : "text-gray-500 hover:bg-gray-50"
      )}
    >
      <Icon className="h-3.5 w-3.5" /> {label}
    </button>
  );
}
