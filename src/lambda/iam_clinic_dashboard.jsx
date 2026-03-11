import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend, AreaChart, Area } from "recharts";

const COLORS = {
  bg: "#0F1117",
  card: "#1A1D27",
  cardHover: "#22262F",
  border: "#2A2E3A",
  accent: "#3B82F6",
  accentGreen: "#10B981",
  accentRed: "#EF4444",
  accentYellow: "#F59E0B",
  accentPurple: "#8B5CF6",
  accentCyan: "#06B6D4",
  textPrimary: "#F1F5F9",
  textSecondary: "#94A3B8",
  textMuted: "#64748B",
};

const PIE_COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4"];

// Mock data
const revenueData = [
  { month: "Oct", revenue: 48200, collected: 42100, target: 48000 },
  { month: "Nov", revenue: 51400, collected: 45300, target: 48000 },
  { month: "Dec", revenue: 44800, collected: 39200, target: 48000 },
  { month: "Jan", revenue: 53100, collected: 47800, target: 48000 },
  { month: "Feb", revenue: 55600, collected: 49100, target: 48000 },
  { month: "Mar", revenue: 52300, collected: 44700, target: 48000 },
];

const clinicianProd = [
  { name: "Isaac A.", sessions: 22, capacity: 28, revenue: 4840, noShow: 8 },
  { name: "Elliot S.", sessions: 18, capacity: 25, revenue: 3960, noShow: 12 },
  { name: "Ray M.", sessions: 24, capacity: 28, revenue: 5280, noShow: 5 },
  { name: "Clinician D", sessions: 20, capacity: 25, revenue: 4400, noShow: 9 },
  { name: "Clinician E", sessions: 16, capacity: 22, revenue: 3520, noShow: 14 },
];

const arAgingData = [
  { bucket: "Current", insurance: 12400, client: 3200 },
  { bucket: "1-30d", insurance: 8900, client: 2100 },
  { bucket: "31-60d", insurance: 6200, client: 1800 },
  { bucket: "61-90d", insurance: 4100, client: 900 },
  { bucket: "90+d", insurance: 2800, client: 600 },
];

const payerMix = [
  { name: "Aetna", value: 32 },
  { name: "Medicaid", value: 24 },
  { name: "Elevate", value: 18 },
  { name: "Self-Pay", value: 14 },
  { name: "BCBS", value: 8 },
  { name: "Other", value: 4 },
];

const retentionData = [
  { month: "Oct", retained: 82, atRisk: 12, churned: 6 },
  { month: "Nov", retained: 85, atRisk: 10, churned: 5 },
  { month: "Dec", retained: 78, atRisk: 15, churned: 7 },
  { month: "Jan", retained: 84, atRisk: 11, churned: 5 },
  { month: "Feb", retained: 87, atRisk: 9, churned: 4 },
  { month: "Mar", retained: 86, atRisk: 10, churned: 4 },
];

const claimsStatusData = [
  { status: "Paid", count: 142 },
  { status: "Accepted", count: 38 },
  { status: "Denied", count: 11 },
  { status: "Rejected", count: 4 },
  { status: "Deductible", count: 8 },
];

const expenseData = [
  { month: "Oct", subcontractor: 17400, overhead: 8200, marketing: 3100, other: 2800 },
  { month: "Nov", subcontractor: 18600, overhead: 8400, marketing: 2900, other: 2600 },
  { month: "Dec", subcontractor: 16200, overhead: 8100, marketing: 3400, other: 3200 },
  { month: "Jan", subcontractor: 19200, overhead: 8300, marketing: 2800, other: 2500 },
  { month: "Feb", subcontractor: 20100, overhead: 8500, marketing: 3000, other: 2700 },
  { month: "Mar", subcontractor: 18900, overhead: 8200, marketing: 3200, other: 2900 },
];

const intakeData = [
  { week: "W1", inquiries: 18, scheduled: 7, converted: 5 },
  { week: "W2", inquiries: 22, scheduled: 9, converted: 6 },
  { week: "W3", inquiries: 15, scheduled: 5, converted: 4 },
  { week: "W4", inquiries: 20, scheduled: 8, converted: 7 },
];

const complianceData = [
  { clinician: "Isaac A.", notesLocked: 95, followUpSent: 88, claimsTimely: 92 },
  { clinician: "Elliot S.", notesLocked: 72, followUpSent: 65, claimsTimely: 58 },
  { clinician: "Ray M.", notesLocked: 98, followUpSent: 94, claimsTimely: 96 },
  { clinician: "Clinician D", notesLocked: 88, followUpSent: 80, claimsTimely: 85 },
  { clinician: "Clinician E", notesLocked: 82, followUpSent: 76, claimsTimely: 79 },
];

function KPICard({ title, value, subtitle, trend, color = COLORS.accent, source, small }) {
  const trendColor = trend > 0 ? COLORS.accentGreen : trend < 0 ? COLORS.accentRed : COLORS.textMuted;
  return (
    <div style={{
      background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12,
      padding: small ? "14px 16px" : "20px 24px", display: "flex", flexDirection: "column", gap: 6,
      borderTop: `3px solid ${color}`,
    }}>
      <div style={{ fontSize: 11, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 1, fontFamily: "'JetBrains Mono', monospace" }}>{title}</div>
      <div style={{ fontSize: small ? 24 : 32, fontWeight: 700, color: COLORS.textPrimary, fontFamily: "'Space Grotesk', sans-serif" }}>{value}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 12, color: COLORS.textSecondary }}>{subtitle}</span>
        {trend !== undefined && (
          <span style={{ fontSize: 12, color: trendColor, fontWeight: 600 }}>
            {trend > 0 ? "▲" : trend < 0 ? "▼" : "—"} {Math.abs(trend)}%
          </span>
        )}
      </div>
      {source && <div style={{ fontSize: 10, color: COLORS.textMuted, marginTop: 2, fontStyle: "italic" }}>Source: {source}</div>}
    </div>
  );
}

function SectionHeader({ title, description }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: COLORS.textPrimary, margin: 0, fontFamily: "'Space Grotesk', sans-serif" }}>{title}</h2>
      {description && <p style={{ fontSize: 12, color: COLORS.textMuted, margin: "4px 0 0" }}>{description}</p>}
    </div>
  );
}

function DataSourceBadge({ source }) {
  const colorMap = {
    "SimplePractice": "#3B82F6",
    "Practice Vital": "#10B981",
    "QuickBooks": "#F59E0B",
    "Manual/CRM": "#8B5CF6",
  };
  return (
    <span style={{
      fontSize: 9, padding: "2px 8px", borderRadius: 10,
      background: `${colorMap[source] || "#64748B"}22`,
      color: colorMap[source] || "#64748B",
      border: `1px solid ${colorMap[source] || "#64748B"}44`,
      fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5,
    }}>{source}</span>
  );
}

function ComplianceBar({ value, label }) {
  const color = value >= 90 ? COLORS.accentGreen : value >= 75 ? COLORS.accentYellow : COLORS.accentRed;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
      <span style={{ fontSize: 11, color: COLORS.textSecondary, width: 90, textAlign: "right" }}>{label}</span>
      <div style={{ flex: 1, height: 16, background: "#1E2130", borderRadius: 4, overflow: "hidden", position: "relative" }}>
        <div style={{ width: `${value}%`, height: "100%", background: color, borderRadius: 4, transition: "width 0.6s ease" }} />
        <span style={{ position: "absolute", right: 6, top: 1, fontSize: 10, color: COLORS.textPrimary, fontWeight: 600 }}>{value}%</span>
      </div>
    </div>
  );
}

// Page Components
function ExecutiveSummary() {
  return (
    <div>
      <SectionHeader title="Weekly Pulse" description="Key performance indicators updated every Friday. All targets based on I Am Clinic engagement benchmarks." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <KPICard title="Sessions This Week" value="100" subtitle="Target: 120/wk" trend={-4} color={COLORS.accentYellow} source="Practice Vital" />
        <KPICard title="Cash Collected (MTD)" value="$44,700" subtitle="Target: $48K/mo" trend={3} color={COLORS.accentGreen} source="QuickBooks" />
        <KPICard title="No-Show Rate" value="9.2%" subtitle="Target: <12%" trend={-2} color={COLORS.accentGreen} source="SP Attendance" />
        <KPICard title="Unbilled Sessions" value="$8,400" subtitle="$0 target" trend={12} color={COLORS.accentRed} source="SP Outstanding Claims" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <KPICard title="AR > 60 Days" value="$7,700" subtitle="Insurance + Client" trend={-8} color={COLORS.accentGreen} source="SP Outstanding Claims" small />
        <KPICard title="Denial Rate" value="5.4%" subtitle="Target: <5%" trend={1} color={COLORS.accentYellow} source="SP Claims Filed" small />
        <KPICard title="Utilization Rate" value="78%" subtitle="Target: >75%" trend={2} color={COLORS.accentGreen} source="SP Attendance" small />
        <KPICard title="Client Retention" value="86%" subtitle="30-day retention" trend={1} color={COLORS.accentGreen} source="Practice Vital" small />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Revenue vs. Collections (6-Month)</div>
            <div style={{ display: "flex", gap: 6 }}><DataSourceBadge source="QuickBooks" /><DataSourceBadge source="SimplePractice" /></div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis dataKey="month" stroke={COLORS.textMuted} fontSize={11} />
              <YAxis stroke={COLORS.textMuted} fontSize={11} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip contentStyle={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }} formatter={v => `$${v.toLocaleString()}`} />
              <Bar dataKey="revenue" fill={COLORS.accent} radius={[4, 4, 0, 0]} name="Billed Revenue" />
              <Bar dataKey="collected" fill={COLORS.accentGreen} radius={[4, 4, 0, 0]} name="Cash Collected" />
              <Line dataKey="target" stroke={COLORS.accentYellow} strokeDasharray="5 5" name="Monthly Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary, marginBottom: 16 }}>Payer Mix</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={payerMix} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, value }) => `${name} ${value}%`} labelLine={false} fontSize={10}>
                {payerMix.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function FinancialPerformance() {
  return (
    <div>
      <SectionHeader title="Financial Performance" description="P&L trends, expense ratios, and SP-to-QuickBooks reconciliation. Updated monthly from QBO close + SP Income Report." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <KPICard title="Gross Revenue (MTD)" value="$52,300" subtitle="vs $48K target" trend={9} color={COLORS.accentGreen} source="QuickBooks P&L" />
        <KPICard title="Net Income (MTD)" value="$18,200" subtitle="34.8% margin" trend={2} color={COLORS.accentGreen} source="QuickBooks P&L" />
        <KPICard title="Subcontractor Cost %" value="36.1%" subtitle="Target: <35%" trend={1} color={COLORS.accentYellow} source="QuickBooks P&L" />
        <KPICard title="SP vs QBO Gap" value="$2,100" subtitle="Reconciling items" trend={-40} color={COLORS.accentGreen} source="SP Income + QBO" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Expense Breakdown (6-Month)</div>
            <DataSourceBadge source="QuickBooks" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={expenseData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis dataKey="month" stroke={COLORS.textMuted} fontSize={11} />
              <YAxis stroke={COLORS.textMuted} fontSize={11} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip contentStyle={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }} formatter={v => `$${v.toLocaleString()}`} />
              <Area type="monotone" dataKey="subcontractor" stackId="1" fill="#3B82F6" stroke="#3B82F6" fillOpacity={0.6} name="Subcontractors" />
              <Area type="monotone" dataKey="overhead" stackId="1" fill="#10B981" stroke="#10B981" fillOpacity={0.6} name="Overhead" />
              <Area type="monotone" dataKey="marketing" stackId="1" fill="#F59E0B" stroke="#F59E0B" fillOpacity={0.6} name="Marketing" />
              <Area type="monotone" dataKey="other" stackId="1" fill="#8B5CF6" stroke="#8B5CF6" fillOpacity={0.6} name="Other" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Monthly Revenue Trend</div>
            <DataSourceBadge source="QuickBooks" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis dataKey="month" stroke={COLORS.textMuted} fontSize={11} />
              <YAxis stroke={COLORS.textMuted} fontSize={11} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip contentStyle={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }} formatter={v => `$${v.toLocaleString()}`} />
              <Line type="monotone" dataKey="revenue" stroke={COLORS.accent} strokeWidth={2} dot={{ r: 4 }} name="Gross Revenue" />
              <Line type="monotone" dataKey="collected" stroke={COLORS.accentGreen} strokeWidth={2} dot={{ r: 4 }} name="Cash Collected" />
              <Line type="monotone" dataKey="target" stroke={COLORS.accentYellow} strokeDasharray="5 5" strokeWidth={2} name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary, marginBottom: 12 }}>Key Expense Ratios (QBO P&L)</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {[
            { label: "Subcontractor %", val: "36.1%", target: "<35%", status: "warn" },
            { label: "Overhead %", val: "15.7%", target: "<18%", status: "good" },
            { label: "Marketing %", val: "6.1%", target: "<8%", status: "good" },
            { label: "SP Subscription", val: "$398/mo", target: "Fixed", status: "neutral" },
            { label: "CC Processing %", val: "2.9%", target: "<3%", status: "good" },
          ].map((item, i) => (
            <div key={i} style={{ background: "#1E2130", borderRadius: 8, padding: 12, textAlign: "center" }}>
              <div style={{ fontSize: 10, color: COLORS.textMuted, marginBottom: 4 }}>{item.label}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: item.status === "warn" ? COLORS.accentYellow : item.status === "good" ? COLORS.accentGreen : COLORS.textPrimary }}>{item.val}</div>
              <div style={{ fontSize: 10, color: COLORS.textMuted }}>Target: {item.target}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ClinicalProductivity() {
  return (
    <div>
      <SectionHeader title="Clinical Productivity" description="Clinician-level performance: utilization, sessions, revenue attribution, and attendance. Updated weekly from Practice Vital + SP Attendance." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Sessions vs. Capacity (This Week)</div>
            <DataSourceBadge source="Practice Vital" />
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={clinicianProd} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis type="number" stroke={COLORS.textMuted} fontSize={11} />
              <YAxis dataKey="name" type="category" stroke={COLORS.textMuted} fontSize={11} width={80} />
              <Tooltip contentStyle={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="sessions" fill={COLORS.accent} radius={[0, 4, 4, 0]} name="Completed" />
              <Bar dataKey="capacity" fill="#2A2E3A" radius={[0, 4, 4, 0]} name="Capacity" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>No-Show Rate by Clinician</div>
            <DataSourceBadge source="SimplePractice" />
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={clinicianProd}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis dataKey="name" stroke={COLORS.textMuted} fontSize={10} />
              <YAxis stroke={COLORS.textMuted} fontSize={11} tickFormatter={v => `${v}%`} />
              <Tooltip contentStyle={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }} formatter={v => `${v}%`} />
              <Bar dataKey="noShow" name="No-Show %" radius={[4, 4, 0, 0]}>
                {clinicianProd.map((entry, i) => (
                  <Cell key={i} fill={entry.noShow > 12 ? COLORS.accentRed : entry.noShow > 8 ? COLORS.accentYellow : COLORS.accentGreen} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Clinician Scorecard</div>
          <div style={{ display: "flex", gap: 6 }}><DataSourceBadge source="Practice Vital" /><DataSourceBadge source="SimplePractice" /></div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                {["Clinician", "Sessions/Wk", "Utilization", "No-Show %", "Revenue/Wk", "Notes Locked", "Retention"].map(h => (
                  <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: COLORS.textMuted, fontWeight: 600, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {clinicianProd.map((c, i) => {
                const util = Math.round((c.sessions / c.capacity) * 100);
                const retention = [92, 78, 95, 85, 80][i];
                return (
                  <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}22` }}>
                    <td style={{ padding: "10px 12px", color: COLORS.textPrimary, fontWeight: 600 }}>{c.name}</td>
                    <td style={{ padding: "10px 12px", color: COLORS.textPrimary }}>{c.sessions} / {c.capacity}</td>
                    <td style={{ padding: "10px 12px" }}>
                      <span style={{ color: util >= 75 ? COLORS.accentGreen : COLORS.accentYellow, fontWeight: 600 }}>{util}%</span>
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      <span style={{ color: c.noShow > 12 ? COLORS.accentRed : c.noShow > 8 ? COLORS.accentYellow : COLORS.accentGreen, fontWeight: 600 }}>{c.noShow}%</span>
                    </td>
                    <td style={{ padding: "10px 12px", color: COLORS.textPrimary }}>${c.revenue.toLocaleString()}</td>
                    <td style={{ padding: "10px 12px" }}>
                      <span style={{ color: complianceData[i].notesLocked >= 90 ? COLORS.accentGreen : COLORS.accentYellow, fontWeight: 600 }}>{complianceData[i].notesLocked}%</span>
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      <span style={{ color: retention >= 85 ? COLORS.accentGreen : COLORS.accentYellow, fontWeight: 600 }}>{retention}%</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function RevenueCycleAR() {
  return (
    <div>
      <SectionHeader title="Revenue Cycle & AR Management" description="Insurance and client AR aging, claim status tracking, unbilled sessions, and collection rates. Updated weekly from SP Insurance + Billing Reports." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <KPICard title="Total AR" value="$43,100" subtitle="Insurance + Client" color={COLORS.accentYellow} source="SP Outstanding Claims" small />
        <KPICard title="Days in AR (Avg)" value="42" subtitle="Target: <35 days" trend={-3} color={COLORS.accentGreen} source="SP Outstanding Claims" small />
        <KPICard title="Collection Rate" value="87.2%" subtitle="Target: >92%" trend={2} color={COLORS.accentYellow} source="SP Income + QBO" small />
        <KPICard title="Clean Claim Rate" value="94.6%" subtitle="Target: >95%" trend={1} color={COLORS.accentGreen} source="SP Claims Filed" small />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>AR Aging Breakdown</div>
            <DataSourceBadge source="SimplePractice" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={arAgingData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis dataKey="bucket" stroke={COLORS.textMuted} fontSize={11} />
              <YAxis stroke={COLORS.textMuted} fontSize={11} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip contentStyle={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }} formatter={v => `$${v.toLocaleString()}`} />
              <Bar dataKey="insurance" fill={COLORS.accent} radius={[4, 4, 0, 0]} name="Insurance AR" stackId="a" />
              <Bar dataKey="client" fill={COLORS.accentPurple} radius={[4, 4, 0, 0]} name="Client AR" stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Claims Status (Last 90 Days)</div>
            <DataSourceBadge source="SimplePractice" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={claimsStatusData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis type="number" stroke={COLORS.textMuted} fontSize={11} />
              <YAxis dataKey="status" type="category" stroke={COLORS.textMuted} fontSize={11} width={70} />
              <Tooltip contentStyle={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="count" name="Claims" radius={[0, 4, 4, 0]}>
                {claimsStatusData.map((entry, i) => (
                  <Cell key={i} fill={["#10B981", "#3B82F6", "#EF4444", "#F59E0B", "#8B5CF6"][i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary, marginBottom: 12 }}>AR Action Items</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {[
            { title: "Unbilled Sessions", count: "$8,400", detail: "14 sessions not yet submitted", urgency: "high" },
            { title: "Denied Claims to Appeal", count: "11", detail: "Est. $2,420 recoverable", urgency: "high" },
            { title: "Client Balances 60+", count: "$2,700", detail: "8 clients need outreach", urgency: "medium" },
            { title: "Claims Pending >30d", count: "22", detail: "Payer follow-up needed", urgency: "medium" },
            { title: "Rejected Claims", count: "4", detail: "Fix and resubmit <72hrs", urgency: "high" },
            { title: "Deductible Balances", count: "$1,800", detail: "Bill to client directly", urgency: "low" },
          ].map((item, i) => (
            <div key={i} style={{
              background: "#1E2130", borderRadius: 8, padding: 12,
              borderLeft: `3px solid ${item.urgency === "high" ? COLORS.accentRed : item.urgency === "medium" ? COLORS.accentYellow : COLORS.accentGreen}`,
            }}>
              <div style={{ fontSize: 10, color: COLORS.textMuted, marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.textPrimary }}>{item.count}</div>
              <div style={{ fontSize: 11, color: COLORS.textSecondary }}>{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ClientPipeline() {
  return (
    <div>
      <SectionHeader title="Client Pipeline & Retention" description="Intake funnel, retention trends, and client lifecycle metrics. Retention from Practice Vital; intake from CRM/manual tracking." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <KPICard title="New Inquiries (Week)" value="20" subtitle="Target: >15/wk" trend={5} color={COLORS.accentGreen} source="Manual/CRM" small />
        <KPICard title="Inquiry → Scheduled" value="40%" subtitle="Target: >30%" trend={3} color={COLORS.accentGreen} source="Manual/CRM" small />
        <KPICard title="Speed to Lead" value="22 min" subtitle="Target: <15 min" trend={-10} color={COLORS.accentYellow} source="Manual/CRM" small />
        <KPICard title="Active Clients" value="287" subtitle="+8 net this month" trend={3} color={COLORS.accentGreen} source="Practice Vital" small />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Intake Funnel (Last 4 Weeks)</div>
            <DataSourceBadge source="Manual/CRM" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={intakeData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis dataKey="week" stroke={COLORS.textMuted} fontSize={11} />
              <YAxis stroke={COLORS.textMuted} fontSize={11} />
              <Tooltip contentStyle={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="inquiries" fill={COLORS.accent} radius={[4, 4, 0, 0]} name="Inquiries" />
              <Bar dataKey="scheduled" fill={COLORS.accentCyan} radius={[4, 4, 0, 0]} name="Scheduled" />
              <Bar dataKey="converted" fill={COLORS.accentGreen} radius={[4, 4, 0, 0]} name="Converted" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Client Retention Trend (6-Month)</div>
            <DataSourceBadge source="Practice Vital" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={retentionData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis dataKey="month" stroke={COLORS.textMuted} fontSize={11} />
              <YAxis stroke={COLORS.textMuted} fontSize={11} tickFormatter={v => `${v}%`} />
              <Tooltip contentStyle={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }} formatter={v => `${v}%`} />
              <Area type="monotone" dataKey="retained" fill="#10B98133" stroke={COLORS.accentGreen} strokeWidth={2} name="Retained %" />
              <Area type="monotone" dataKey="atRisk" fill="#F59E0B33" stroke={COLORS.accentYellow} strokeWidth={2} name="At Risk %" />
              <Area type="monotone" dataKey="churned" fill="#EF444433" stroke={COLORS.accentRed} strokeWidth={2} name="Churned %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Retention by Clinician</div>
          <DataSourceBadge source="Practice Vital" />
        </div>
        <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 12 }}>Practice Vital "Retention Status" field: Retained = active with appointment in last 30 days | At Risk = no appointment scheduled in next 14 days | Churned = no contact in 45+ days</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {clinicianProd.map((c, i) => {
            const ret = [92, 78, 95, 85, 80][i];
            return (
              <div key={i} style={{ background: "#1E2130", borderRadius: 8, padding: 12, textAlign: "center" }}>
                <div style={{ fontSize: 11, color: COLORS.textSecondary, marginBottom: 6 }}>{c.name}</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: ret >= 85 ? COLORS.accentGreen : ret >= 75 ? COLORS.accentYellow : COLORS.accentRed }}>{ret}%</div>
                <div style={{ fontSize: 10, color: COLORS.textMuted }}>retained</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function OperationalCompliance() {
  return (
    <div>
      <SectionHeader title="Operational Compliance" description="Documentation, follow-up communications, claims timeliness, and employee task completion. The accountability board." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Notes Completion by Clinician</div>
            <DataSourceBadge source="SimplePractice" />
          </div>
          <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 12 }}>% of sessions with locked notes within 48 hours of appointment</div>
          {complianceData.map((c, i) => (
            <ComplianceBar key={i} value={c.notesLocked} label={c.clinician} />
          ))}
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Follow-Up Communications Sent</div>
            <DataSourceBadge source="SimplePractice" />
          </div>
          <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 12 }}>% of no-show/cancel clients receiving follow-up within 24 hours</div>
          {complianceData.map((c, i) => (
            <ComplianceBar key={i} value={c.followUpSent} label={c.clinician} />
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>Claims Submission Timeliness</div>
            <DataSourceBadge source="SimplePractice" />
          </div>
          <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 12 }}>% of sessions with claims submitted within 7 days</div>
          {complianceData.map((c, i) => (
            <ComplianceBar key={i} value={c.claimsTimely} label={c.clinician} />
          ))}
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary, marginBottom: 12 }}>Weekly Task Checklist</div>
          <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 12 }}>Operational cadence compliance for the current week</div>
          {[
            { task: "Monday: Claims Filed Snapshot reviewed", owner: "Ray", done: true },
            { task: "Monday: Denied claims appeal queue worked", owner: "Ray", done: true },
            { task: "Wednesday: Unpaid insurance appointments reviewed", owner: "Ray/Elliot", done: false },
            { task: "Friday: Attendance report pulled + no-show rate calculated", owner: "Admin/COO", done: false },
            { task: "Friday: Appointment Status filtered for unbilled sessions", owner: "Admin/COO", done: false },
            { task: "Friday: Outstanding Claims 60-day column checked", owner: "Ray", done: false },
            { task: "Monthly: Income Report + Client Invoice Aging reconciled", owner: "COO/Isaac", done: true },
          ].map((item, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "8px 0",
              borderBottom: `1px solid ${COLORS.border}22`,
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
                background: item.done ? COLORS.accentGreen : "#1E2130",
                border: item.done ? "none" : `2px solid ${COLORS.border}`,
                fontSize: 12, color: "white",
              }}>
                {item.done ? "✓" : ""}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: item.done ? COLORS.textSecondary : COLORS.textPrimary, textDecoration: item.done ? "line-through" : "none" }}>{item.task}</div>
              </div>
              <div style={{ fontSize: 10, color: COLORS.accentPurple, fontWeight: 600 }}>{item.owner}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PAGES = [
  { id: "exec", label: "Executive Summary", icon: "◉", component: ExecutiveSummary },
  { id: "financial", label: "Financial", icon: "◈", component: FinancialPerformance },
  { id: "clinical", label: "Clinical Productivity", icon: "◆", component: ClinicalProductivity },
  { id: "ar", label: "Revenue Cycle / AR", icon: "◇", component: RevenueCycleAR },
  { id: "pipeline", label: "Client Pipeline", icon: "○", component: ClientPipeline },
  { id: "compliance", label: "Ops Compliance", icon: "□", component: OperationalCompliance },
];

export default function Dashboard() {
  const [activePage, setActivePage] = useState("exec");
  const ActiveComponent = PAGES.find(p => p.id === activePage)?.component || ExecutiveSummary;

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.textPrimary, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      {/* Header */}
      <div style={{
        background: COLORS.card, borderBottom: `1px solid ${COLORS.border}`,
        padding: "12px 24px", display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.textPrimary, letterSpacing: -0.5 }}>
            <span style={{ color: COLORS.accent }}>I AM</span> CLINIC
          </div>
          <span style={{ fontSize: 11, color: COLORS.textMuted, borderLeft: `1px solid ${COLORS.border}`, paddingLeft: 12 }}>Operations Dashboard</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", gap: 6 }}>
            <DataSourceBadge source="SimplePractice" />
            <DataSourceBadge source="Practice Vital" />
            <DataSourceBadge source="QuickBooks" />
          </div>
          <div style={{ fontSize: 11, color: COLORS.textMuted }}>Last updated: Mar 6, 2026</div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{
        background: COLORS.card, borderBottom: `1px solid ${COLORS.border}`,
        padding: "0 24px", display: "flex", gap: 0, overflowX: "auto",
      }}>
        {PAGES.map(page => (
          <button
            key={page.id}
            onClick={() => setActivePage(page.id)}
            style={{
              padding: "12px 20px", background: "none", border: "none", cursor: "pointer",
              color: activePage === page.id ? COLORS.accent : COLORS.textMuted,
              borderBottom: activePage === page.id ? `2px solid ${COLORS.accent}` : "2px solid transparent",
              fontSize: 12, fontWeight: 600, whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}
          >
            <span style={{ marginRight: 6 }}>{page.icon}</span>
            {page.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>
        <ActiveComponent />
      </div>
    </div>
  );
}
