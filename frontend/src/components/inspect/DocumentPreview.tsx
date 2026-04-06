"use client";

import { useState } from "react";
import { ZoomIn, ZoomOut, Maximize2, Download } from "lucide-react";

interface Props {
  fileUrl: string;
}

export function DocumentPreview({ fileUrl }: Props) {
  const [zoom, setZoom] = useState(100);

  return (
    <div className="flex flex-col h-full bg-gray-100/50">
      {/* Toolbar */}
      <div className="flex shrink-0 items-center justify-between px-6 py-3 border-b bg-white">
        <div className="flex items-center gap-4">
           <div className="flex items-center bg-gray-50 rounded-lg p-1 border">
              <button onClick={() => setZoom(z => Math.max(z - 10, 50))} className="p-1.5 hover:bg-white rounded-md text-gray-500 shadow-sm transition-all"><ZoomOut className="h-4 w-4" /></button>
              <span className="px-3 text-xs font-bold text-gray-900 border-x">{zoom}%</span>
              <button onClick={() => setZoom(z => Math.min(z + 10, 200))} className="p-1.5 hover:bg-white rounded-md text-gray-500 shadow-sm transition-all"><ZoomIn className="h-4 w-4" /></button>
           </div>
           <button className="p-2 hover:bg-gray-100 rounded-md text-gray-500"><Maximize2 className="h-4 w-4" /></button>
        </div>
        <button className="btn-secondary h-9 text-xs gap-2">
          <Download className="h-4 w-4" /> Download PDF
        </button>
      </div>

      {/* Preview Area */}
      <div className="flex-1 overflow-auto p-12 flex justify-center items-start">
         <div 
           className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-sm border transition-all duration-300 origin-top"
           style={{ 
             width: `${zoom}%`, 
             maxWidth: "850px",
             aspectRatio: "1/1.414",
             backgroundImage: "url(/api/placeholder/800/1000)", // Using placeholder as dummy
             backgroundSize: "cover"
           }}
         >
           {/* If we had a real URL, we'd use an iframe or <embed> or react-pdf */}
           {/* <iframe src={fileUrl} className="w-full h-full border-0" /> */}
           <div className="w-full h-full flex items-center justify-center text-gray-300 italic text-sm">
             Loading document preview...
           </div>
         </div>
      </div>
    </div>
  );
}
