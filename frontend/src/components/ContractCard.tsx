"use client";

import type { ContractResult } from "@/lib/api";

interface Props {
  result: ContractResult;
}

function RiskBadge({ score }: { score?: string }) {
  const cls = score ? `badge badge-${score}` : "badge badge-info";
  const icon = score === "low" ? "🟢" : score === "medium" ? "🟡" : score === "high" ? "🔴" : "⚪";
  return <span className={cls}>{icon} {(score ?? "unknown").toUpperCase()} RISK</span>;
}

function ClauseSection({ title, content, icon }: { title: string; content?: string | null; icon: string }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <h4 style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px" }}>
        {icon} {title}
      </h4>
      <p style={{ fontSize: "13px", lineHeight: 1.6, color: content ? "var(--text-primary)" : "var(--text-muted)" }}>
        {content ?? "Not found in document"}
      </p>
    </div>
  );
}

export default function ContractCard({ result }: Props) {
  const hasMissingClauses = result.missing_clauses && result.missing_clauses.length > 0;
  const hasRiskFactors = result.risk_factors && result.risk_factors.length > 0;
  const hasObligations = result.key_obligations && result.key_obligations.length > 0;

  return (
    <div className="glass-card animate-fade-in-up" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* ── Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
            <span style={{ fontSize: "24px" }}>📜</span>
            <h2 style={{ fontSize: "20px", fontWeight: 700 }}>Contract Analysis</h2>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>
            {result.parties?.map((p) => p.name).join(" ↔ ") ?? "Parties not identified"}
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <RiskBadge score={result.risk_score} />
          {hasMissingClauses && (
            <span className="badge badge-medium">⚠️ {result.missing_clauses!.length} MISSING</span>
          )}
        </div>
      </div>

      <div className="divider" />

      {/* ── Executive Summary ── */}
      {result.summary && (
        <div style={{ background: "rgba(99,102,241,0.06)", borderRadius: "var(--radius-md)", padding: "18px", border: "1px solid rgba(99,102,241,0.15)" }}>
          <h3 style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-accent)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>
            🧠 Executive Summary
          </h3>
          <p style={{ fontSize: "14px", lineHeight: 1.7 }}>{result.summary}</p>
        </div>
      )}

      {/* ── Parties ── */}
      {result.parties && result.parties.length > 0 && (
        <div>
          <h3 style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px" }}>
            Parties Involved
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {result.parties.map((party, i) => (
              <div
                key={i}
                style={{
                  padding: "12px 16px",
                  background: "var(--bg-glass)",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border)",
                  minWidth: "150px",
                  flex: "1",
                }}
              >
                <div style={{ fontWeight: 600, fontSize: "14px" }}>{party.name}</div>
                <div style={{ fontSize: "11px", color: "var(--text-accent)", marginTop: "2px" }}>
                  {party.role}
                </div>
                {party.address && (
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>{party.address}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Key Dates & Terms ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "16px" }}>
        {[
          { label: "Effective Date", value: result.effective_date },
          { label: "Governing Law", value: result.governing_law },
          { label: "Contract Value", value: result.contract_value != null ? `$${result.contract_value.toLocaleString()}` : undefined },
        ].map(({ label, value }) => (
          <div key={label} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "11px", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 500 }}>{label}</span>
            <span style={{ fontSize: "14px", color: value ? "var(--text-primary)" : "var(--text-muted)", fontWeight: value ? 500 : 400 }}>{value ?? "—"}</span>
          </div>
        ))}
      </div>

      {/* ── Key Clauses ── */}
      <div style={{ background: "var(--bg-glass)", borderRadius: "var(--radius-md)", padding: "20px" }}>
        <h3 style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "16px" }}>
          Key Clauses
        </h3>
        <ClauseSection title="Termination" content={result.termination_clause} icon="🚪" />
        <ClauseSection title="Liability" content={result.liability_clause} icon="⚖️" />
        <ClauseSection title="Payment Terms" content={result.payment_terms} icon="💳" />
      </div>

      {/* ── Risk Factors ── */}
      {hasRiskFactors && (
        <div style={{ background: "rgba(244,63,94,0.06)", borderRadius: "var(--radius-md)", padding: "18px", border: "1px solid rgba(244,63,94,0.15)" }}>
          <h3 style={{ fontSize: "12px", fontWeight: 600, color: "var(--accent-rose)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px" }}>
            🔴 Risk Factors
          </h3>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
            {result.risk_factors!.map((factor, i) => (
              <li key={i} style={{ fontSize: "13px", lineHeight: 1.5 }}>• {factor}</li>
            ))}
          </ul>
        </div>
      )}

      {/* ── Missing Clauses ── */}
      {hasMissingClauses && (
        <div style={{ background: "rgba(245,158,11,0.06)", borderRadius: "var(--radius-md)", padding: "18px", border: "1px solid rgba(245,158,11,0.15)" }}>
          <h3 style={{ fontSize: "12px", fontWeight: 600, color: "var(--accent-amber)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px" }}>
            ⚠️ Missing Standard Clauses
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {result.missing_clauses!.map((clause, i) => (
              <span key={i} className="badge badge-medium">{clause}</span>
            ))}
          </div>
        </div>
      )}

      {/* ── Key Obligations ── */}
      {hasObligations && (
        <div>
          <h3 style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px" }}>
            📋 Key Obligations
          </h3>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
            {result.key_obligations!.map((obligation, i) => (
              <li key={i} style={{ fontSize: "13px", lineHeight: 1.5, color: "var(--text-secondary)" }}>
                <span style={{ color: "var(--accent-primary)", marginRight: "6px" }}>→</span>
                {obligation}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
