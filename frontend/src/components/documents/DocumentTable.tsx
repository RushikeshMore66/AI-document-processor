"use client";

import { useQuery } from "@tanstack/react-query";
import { api, DocumentStatus } from "@/lib/api";
import { 
  FileText, 
  Receipt, 
  ScrollText, 
  MoreVertical, 
  Eye,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const statusStyles = {
  completed: "text-emerald-700 bg-emerald-50 border-emerald-100",
  processing: "text-blue-700 bg-blue-50 border-blue-100 animate-pulse",
  failed: "text-rose-700 bg-rose-50 border-rose-100",
  uploaded: "text-gray-700 bg-gray-50 border-gray-100",
};

const typeIcons = {
  invoice: Receipt,
  contract: ScrollText,
  unknown: FileText,
};

export function DocumentTable() {
  const { data, isLoading } = useQuery({
    queryKey: ["documents", 1, 10],
    queryFn: () => api.listDocuments(1, 10),
  });

  if (isLoading) {
    return (
      <div className="glass-card p-8 text-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-500 text-sm">Loading documents...</p>
      </div>
    );
  }

  const items = data?.items || [];

  return (
    <div className="glass-card overflow-hidden">
      <div className="border-b px-6 py-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Recent Documents</h3>
        <Link href="/documents" className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
          View all <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50 border-b">
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Document</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-500 text-sm italic">
                  No documents found. Upload one to get started.
                </td>
              </tr>
            ) : (
              items.map((doc) => {
                const Icon = typeIcons[doc.document_type] || FileText;
                return (
                  <tr key={doc.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-white transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {doc.original_filename}
                          </span>
                          <span className="text-xs text-gray-400 font-mono">
                            {doc.id.slice(0, 8)}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-gray-600 capitalize">
                        {doc.document_type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                       <span className={cn(
                         "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border",
                         statusStyles[doc.status] || statusStyles.uploaded
                       )}>
                         {doc.status}
                       </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-gray-500">
                        {new Date(doc.created_at).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {doc.status === "completed" && (
                          <Link 
                            href={`/results/${doc.id}`}
                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all"
                            title="View results"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        )}
                        <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded-md">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
