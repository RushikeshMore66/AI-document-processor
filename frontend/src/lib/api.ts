/**
 * API Client — Standardized client for the professional AI Document system.
 * Connects to /api/ endpoints with real-time SSE support.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const API_PREFIX = `${API_BASE}/api`;

export type DocumentStatus = "uploaded" | "processing" | "completed" | "failed";

export interface Document {
  id: string;
  original_filename: string;
  document_type: "invoice" | "contract" | "unknown";
  status: DocumentStatus;
  created_at: string;
  file_size?: number;
}

export interface DocumentListResponse {
  total: number;
  page: number;
  page_size: number;
  items: Document[];
}

export interface StatusUpdate {
  status: DocumentStatus;
  node?: string;
  error?: string;
}

export interface ContractResult {
  parties?: { name: string; role?: string; address?: string }[];
  risk_score?: string;
  missing_clauses?: string[];
  risk_factors?: string[];
  key_obligations?: string[];
  summary?: string;
  effective_date?: string;
  governing_law?: string;
  contract_value?: number;
  termination_clause?: string;
  liability_clause?: string;
  payment_terms?: string;
}

export interface InvoiceResult {
  currency?: string;
  math_valid?: boolean;
  is_duplicate?: boolean;
  validation_errors?: string[];
  anomalies?: string[];
  vendor_name?: string;
  invoice_number?: string;
  invoice_date?: string;
  due_date?: string;
  bill_to?: string | any;
  subtotal?: number;
  tax?: number;
  total_amount?: number;
  line_items?: { description?: string; quantity?: number; unit_price?: number; amount?: number }[];
  reasoning_summary?: string;
  risk_score?: string;
}

export const api = {
  /**
   * GET /api/v1/results
   * Returns: Paginated list of documents
   */
  listDocuments: async (page: number = 1, limit: number = 10, type?: string, status?: string): Promise<DocumentListResponse> => {
    let url = `${API_BASE}/api/v1/results?page=${page}&page_size=${limit}`;
    if (type) url += `&document_type=${type}`;
    if (status) url += `&status=${status}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to list documents");
    return response.json();
  },

  /**
   * POST /api/upload
   * Returns: { document_id: string, status: string }
   */
  uploadDocument: async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    
    const response = await fetch(`${API_PREFIX}/upload`, {
      method: "POST",
      body: formData,
    });
    
    if (!response.ok) throw new Error("Upload failed");
    return response.json();
  },

  /**
   * POST /api/process/{id}
   * Triggers the LangGraph pipeline
   */
  processDocument: async (documentId: string) => {
    const response = await fetch(`${API_PREFIX}/process/${documentId}`, {
      method: "POST",
    });
    if (!response.ok) throw new Error("Processing initiation failed");
    return response.json();
  },

  /**
   * GET /api/result/{id}
   * Returns full extraction and reasoning data
   */
  getResult: async (documentId: string) => {
    const response = await fetch(`${API_PREFIX}/result/${documentId}`);
    if (!response.ok) throw new Error("Failed to fetch result");
    return response.json();
  },

  /**
   * GET /api/stream/{id}
   * Real-time SSE status stream
   * @param documentId 
   * @param onMessage Callback for status events
   * @returns Cleanup function to close the connection
   */
  streamStatus: (documentId: string, onMessage: (data: StatusUpdate) => void) => {
    const eventSource = new EventSource(`${API_PREFIX}/stream/${documentId}`);
    
    eventSource.addEventListener("status", (event: any) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
        
        // If completed or failed, close the stream
        if (data.status === "completed" || data.status === "failed") {
          eventSource.close();
        }
      } catch (err) {
        console.error("SSE Parse Error:", err);
      }
    });

    eventSource.addEventListener("error", (event: any) => {
      console.error("SSE Stream Error:", event);
      try {
        if (event.data) {
          const data = JSON.parse(event.data);
          onMessage({ status: "failed", error: data.error || "Stream lost" });
        }
      } catch (err) {}
      eventSource.close();
    });

    return () => eventSource.close();
  }
};
