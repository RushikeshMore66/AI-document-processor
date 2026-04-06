"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, DocumentStatus, DocumentListResponse } from "@/lib/api";

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    completed: { label: "Completed", cls: "badge badge-low" },
    processing: { label: "Processing", cls: "badge badge-processing" },
    uploaded: { label: "Uploaded", cls: "badge badge-info" },
    failed: { label: "Failed", cls: "badge badge-high" },
  };
  const { label, cls } = map[status] ?? { label: status, cls: "badge badge-info" };
  return <span className={cls}>{label}</span>;
}

function TypeBadge({ type }: { type: string }) {
  const icons: Record<string, string> = { invoice: "💰", contract: "📜", unknown: "❓" };
  return (
    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
      {icons[type] ?? "📄"} {type.charAt(0).toUpperCase() + type.slice(1)}
    </span>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export default function ResultsDashboard() {
  const [data, setData] = useState<DocumentListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [filterType, setFilterType] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [page, setPage] = useState(1);

  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await api.listDocuments(
        page,
        20,
        filterType || undefined,
        filterStatus || undefined
      );
      setData(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [page, filterType, filterStatus]);

  const stats = data ? {
    total: data.total,
    completed: data.items.filter((d) => d.status === "completed").length,
    processing: data.items.filter((d) => d.status === "processing").length,
    failed: data.items.filter((d) => d.status === "failed").length,
  } : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* ── Stats Row ── */}
      {stats && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "16px" }}>
          {[
            { label: "Total Documents", value: stats.total, color: "var(--text-accent)", icon: "📄" },
            { label: "Completed", value: stats.completed, color: "var(--accent-emerald)", icon: "✅" },
            { label: "Processing", value: stats.processing, color: "var(--accent-cyan)", icon: "⚡" },
            { label: "Failed", value: stats.failed, color: "var(--accent-rose)", icon: "❌" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-card"
              style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <div style={{ fontSize: "22px" }}>{stat.icon}</div>
              <div style={{ fontSize: "28px", fontWeight: 800, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── Filters ── */}
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
        <select
          id="filter-type"
          value={filterType}
          onChange={(e) => { setFilterType(e.target.value); setPage(1); }}
          style={{ maxWidth: "180px" }}
        >
          <option value="">All Types</option>
          <option value="invoice">💰 Invoice</option>
          <option value="contract">📜 Contract</option>
          <option value="unknown">❓ Unknown</option>
        </select>
        <select
          id="filter-status"
          value={filterStatus}
          onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}
          style={{ maxWidth: "180px" }}
        >
          <option value="">All Statuses</option>
          <option value="completed">✅ Completed</option>
          <option value="processing">⚡ Processing</option>
          <option value="uploaded">⬆️ Uploaded</option>
          <option value="failed">❌ Failed</option>
        </select>
        <button
          className="btn-secondary"
          onClick={fetchData}
          style={{ padding: "10px 16px", fontSize: "12px" }}
        >
          🔄 Refresh
        </button>
        <span style={{ marginLeft: "auto", fontSize: "13px", color: "var(--text-secondary)" }}>
          {data?.total ?? 0} documents
        </span>
      </div>

      {/* ── Table ── */}
      <div className="glass-card" style={{ padding: "0", overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: "48px", textAlign: "center" }}>
            <div className="spinner" style={{ margin: "0 auto 12px" }} />
            <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Loading documents...</p>
          </div>
        ) : error ? (
          <div style={{ padding: "32px", textAlign: "center" }}>
            <p style={{ color: "var(--accent-rose)" }}>❌ {error}</p>
          </div>
        ) : !data?.items.length ? (
          <div style={{ padding: "64px", textAlign: "center" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📭</div>
            <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>No documents yet</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginBottom: "20px" }}>
              Upload your first document to get started
            </p>
            <Link href="/upload" className="btn-primary" style={{ textDecoration: "none" }}>
              Upload Document
            </Link>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Size</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <div style={{ fontWeight: 500, fontSize: "13px" }}>{doc.original_filename}</div>
                      <div style={{ fontFamily: "monospace", fontSize: "10px", color: "var(--text-muted)" }}>
                        {doc.id.slice(0, 8)}...
                      </div>
                    </td>
                    <td><TypeBadge type={doc.document_type} /></td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <div className={`status-dot status-dot-${doc.status}`} />
                        <StatusBadge status={doc.status} />
                      </div>
                    </td>
                    <td style={{ color: "var(--text-secondary)", fontFamily: "monospace", fontSize: "12px", textAlign: "right" }}>
                      {formatBytes(doc.file_size || 0)}
                    </td>
                    <td style={{ color: "var(--text-secondary)", fontSize: "12px" }}>
                      {formatDate(doc.created_at)}
                    </td>
                    <td>
                      {doc.status === "completed" ? (
                        <Link
                          href={`/results/${doc.id}`}
                          style={{
                            fontSize: "12px",
                            color: "var(--text-accent)",
                            textDecoration: "none",
                            fontWeight: 500,
                          }}
                        >
                          View Results →
                        </Link>
                      ) : (
                        <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Pagination ── */}
      {data && data.total > data.page_size && (
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", alignItems: "center" }}>
          <button
            className="btn-secondary"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            style={{ padding: "8px 16px", fontSize: "13px" }}
          >
            ← Prev
          </button>
          <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
            Page {page} of {Math.ceil(data.total / data.page_size)}
          </span>
          <button
            className="btn-secondary"
            disabled={page >= Math.ceil(data.total / data.page_size)}
            onClick={() => setPage((p) => p + 1)}
            style={{ padding: "8px 16px", fontSize: "13px" }}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
