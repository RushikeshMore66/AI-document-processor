"use client";

import type { InvoiceResult } from "@/lib/api";

interface Props {
  result: InvoiceResult;
}

function Field({ label, value, mono = false }: { label: string; value?: string | number | null; mono?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
      <span style={{ fontSize: "11px", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 500 }}>
        {label}
      </span>
      <span style={{ fontSize: "14px", color: value ? "var(--text-primary)" : "var(--text-muted)", fontFamily: mono ? "monospace" : "inherit", fontWeight: value ? 500 : 400 }}>
        {value ?? "—"}
      </span>
    </div>
  );
}

function RiskBadge({ score }: { score?: string }) {
  const cls = score ? `badge badge-${score}` : "badge badge-info";
  const label = score?.toUpperCase() ?? "UNKNOWN";
  const icon = score === "low" ? "🟢" : score === "medium" ? "🟡" : score === "high" ? "🔴" : "⚪";
  return <span className={cls}>{icon} {label} RISK</span>;
}

export default function InvoiceCard({ result }: Props) {
  const currency = result.currency || "USD";
  const fmt = (n?: number | null) =>
    n != null ? new Intl.NumberFormat("en-US", { style: "currency", currency }).format(n) : "—";

  const mathOk = result.math_valid;
  const isDuplicate = result.is_duplicate;
  const hasErrors = result.validation_errors && result.validation_errors.length > 0;
  const hasAnomalies = result.anomalies && result.anomalies.length > 0;

  return (
    <div className="glass-card animate-fade-in-up" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* ── Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
            <span style={{ fontSize: "24px" }}>💰</span>
            <h2 style={{ fontSize: "20px", fontWeight: 700 }}>Invoice Analysis</h2>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>
            {result.vendor_name ?? "Unknown Vendor"} · {result.invoice_number ?? "No Invoice #"}
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <RiskBadge score={result.risk_score} />
          {isDuplicate && <span className="badge badge-high">⚠️ DUPLICATE</span>}
          {!mathOk && <span className="badge badge-high">❌ MATH ERROR</span>}
          {mathOk && !isDuplicate && <span className="badge badge-low">✅ VALIDATED</span>}
        </div>
      </div>

      <div className="divider" />

      {/* ── Extracted Fields ── */}
      <div>
        <h3 style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "16px" }}>
          Extracted Data
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "16px" }}>
          <Field label="Vendor" value={result.vendor_name} />
          <Field label="Invoice #" value={result.invoice_number} mono />
          <Field label="Invoice Date" value={result.invoice_date} />
          <Field label="Due Date" value={result.due_date} />
          <Field label="Bill To" value={result.bill_to as string | undefined} />
          <Field label="Currency" value={result.currency} />
        </div>
      </div>

      {/* ── Financials ── */}
      <div style={{ background: "var(--bg-glass)", borderRadius: "var(--radius-md)", padding: "20px" }}>
        <h3 style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "16px" }}>
          Financial Summary
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Subtotal</span>
            <span style={{ fontFamily: "monospace", fontSize: "14px" }}>{fmt(result.subtotal)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Tax</span>
            <span style={{ fontFamily: "monospace", fontSize: "14px" }}>{fmt(result.tax)}</span>
          </div>
          <div className="divider" style={{ margin: "8px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 700, fontSize: "16px" }}>Total</span>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: "20px",
                fontWeight: 700,
                color: mathOk ? "var(--accent-emerald)" : "var(--accent-rose)",
              }}
            >
              {fmt(result.total_amount)}
            </span>
          </div>
          <div style={{ fontSize: "11px", color: mathOk ? "var(--accent-emerald)" : "var(--accent-rose)" }}>
            {mathOk ? "✅ Math validated" : "❌ Totals don't match — review required"}
          </div>
        </div>
      </div>

      {/* ── Line Items ── */}
      {result.line_items && result.line_items.length > 0 && (
        <div>
          <h3 style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px" }}>
            Line Items ({result.line_items.length})
          </h3>
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Qty</th>
                  <th>Unit Price</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {result.line_items.map((item, i) => (
                  <tr key={i}>
                    <td>{item.description}</td>
                    <td>{item.quantity ?? "—"}</td>
                    <td>{item.unit_price != null ? fmt(item.unit_price) : "—"}</td>
                    <td>{item.amount != null ? fmt(item.amount) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Risk Analysis ── */}
      {result.reasoning_summary && (
        <div style={{ background: "rgba(99,102,241,0.06)", borderRadius: "var(--radius-md)", padding: "16px", border: "1px solid rgba(99,102,241,0.15)" }}>
          <h3 style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-accent)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>
            🧠 AI Risk Assessment
          </h3>
          <p style={{ fontSize: "14px", lineHeight: 1.6 }}>{result.reasoning_summary}</p>
        </div>
      )}

      {/* ── Issues ── */}
      {(hasErrors || hasAnomalies) && (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {hasErrors && (
            <div style={{ background: "rgba(244,63,94,0.06)", borderRadius: "var(--radius-sm)", padding: "14px", border: "1px solid rgba(244,63,94,0.2)" }}>
              <h4 style={{ fontSize: "12px", fontWeight: 600, color: "var(--accent-rose)", marginBottom: "8px" }}>Validation Errors</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "4px" }}>
                {result.validation_errors!.map((e, i) => (
                  <li key={i} style={{ fontSize: "13px", color: "var(--accent-rose)" }}>• {e}</li>
                ))}
              </ul>
            </div>
          )}
          {hasAnomalies && (
            <div style={{ background: "rgba(245,158,11,0.06)", borderRadius: "var(--radius-sm)", padding: "14px", border: "1px solid rgba(245,158,11,0.2)" }}>
              <h4 style={{ fontSize: "12px", fontWeight: 600, color: "var(--accent-amber)", marginBottom: "8px" }}>Anomalies Detected</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "4px" }}>
                {result.anomalies!.map((a, i) => (
                  <li key={i} style={{ fontSize: "13px", color: "var(--accent-amber)" }}>⚠️ {a}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
