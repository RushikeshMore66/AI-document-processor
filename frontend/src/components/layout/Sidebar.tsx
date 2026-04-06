"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, 
  FileText, 
  Receipt, 
  ScrollText, 
  Workflow, 
  BarChart3, 
  Settings,
  BrainCircuit
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Documents", href: "/documents", icon: FileText },
  { name: "Invoices", href: "/invoices", icon: Receipt },
  { name: "Contracts", href: "/contracts", icon: ScrollText },
  { name: "Workflows", href: "/workflows", icon: Workflow },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="fixed inset-y-0 z-50 flex w-64 flex-col border-r bg-white">
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center gap-2 px-6 border-bottom">
        <BrainCircuit className="h-8 w-8 text-primary" />
        <span className="text-lg font-bold tracking-tight">DocIntelligence</span>
      </div>

      {/* Nav Section */}
      <nav className="flex flex-1 flex-col overflow-y-auto px-4 py-8">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group flex items-center gap-x-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "bg-blue-50 text-blue-600 shadow-sm" 
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <item.icon className={cn(
                  "h-5 w-5 shrink-0",
                  isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"
                )} />
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* User / Workspace Area */}
      <div className="mt-auto border-t p-4">
        <div className="flex items-center gap-3 px-2 py-3 rounded-lg hover:bg-gray-50 transition-colors pointer-cursor">
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700">
            JD
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold truncate">Jane Doe</span>
            <span className="text-xs text-gray-400 truncate">Enterprise Plan</span>
          </div>
        </div>
      </div>
    </div>
  );
}
