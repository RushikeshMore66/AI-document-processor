import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "AI Document Intelligence Agent | Finance & Legal Automation",
  description:
    "Production-ready AI system for automated invoice processing and contract analysis using LangGraph, GPT-4o, and RAG.",
  keywords: [
    "AI document processing",
    "invoice extraction",
    "contract analysis",
    "LangGraph",
    "OCR automation",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-background">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="h-full">
        <Providers>
          <div className="flex min-h-screen">
            {/* Left Sidebar (fixed) */}
            <Sidebar />
            
            {/* Main Content Area */}
            <div className="flex flex-1 flex-col lg:pl-64">
              <Navbar />
              <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
                {children}
              </main>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
