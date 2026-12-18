import { useState } from "react";
import { Alert, Button, Card, EmptyState, Input, StatusTag, TableRow, Tabs } from "../design-system";

const SWATCHES = [
  { name: "Accent", varName: "--accent" },
  { name: "Surface", varName: "--surface" },
  { name: "Waiting on Client", varName: "--info-bg" },
  { name: "Waiting on Us", varName: "--warn-bg" },
  { name: "Danger", varName: "--danger-bg" },
];

export default function DesignSystemPage() {
  const [tab, setTab] = useState("overview");
  const [query, setQuery] = useState("");

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div>
        <h1 style={{ margin: 0, fontSize: "var(--fs-xl)" }}>Design System</h1>
        <p style={{ margin: "4px 0 0", color: "var(--text-muted)" }}>
          Shared tokens and 8 core components used across Home and Client Call views.
        </p>
      </div>

      <Card>
        <h2 style={{ margin: "0 0 12px", fontSize: "var(--fs-lg)" }}>Colour Tokens</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {SWATCHES.map((s) => (
            <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid var(--border)", background: `var(${s.varName})` }} />
              <span style={{ fontSize: "var(--fs-sm)" }}>{s.name}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 style={{ margin: "0 0 12px", fontSize: "var(--fs-lg)" }}>Type Scale & Spacing</h2>
        <div style={{ display: "grid", gap: 6 }}>
          <div style={{ fontSize: "var(--fs-xl)", fontWeight: 700 }}>XL Heading (1.65rem)</div>
          <div style={{ fontSize: "var(--fs-lg)", fontWeight: 600 }}>LG Section (1.25rem)</div>
          <div style={{ fontSize: "var(--fs-md)" }}>MD Body (1rem) · Spacing scale: 4, 8, 12, 16, 24px</div>
          <div style={{ fontSize: "var(--fs-sm)", color: "var(--text-muted)" }}>SM Meta (0.875rem)</div>
        </div>
      </Card>

      <Card>
        <h2 style={{ margin: "0 0 12px", fontSize: "var(--fs-lg)" }}>Components</h2>
        <div style={{ display: "grid", gap: 14 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>

          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search across 5 apps..." />

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <StatusTag tone="client">Waiting on Client</StatusTag>
            <StatusTag tone="us">Waiting on Us</StatusTag>
            <StatusTag tone="ok">Paid</StatusTag>
            <StatusTag tone="danger">Overdue</StatusTag>
          </div>

          <Tabs
            activeId={tab}
            onChange={setTab}
            tabs={[
              { id: "overview", label: "Overview" },
              { id: "billing", label: "Billing" },
              { id: "hiring", label: "Hiring" },
            ]}
          />

          <TableRow
            primary="Q4 Brand Film — Final Cut"
            secondary="Projects · Sunrise Foods"
            meta="Due in 2d"
            tag={<StatusTag tone="client">Waiting on Client</StatusTag>}
          />

          <Alert tone="warn">Client call starts in 10 minutes — review open blockers first.</Alert>

          <EmptyState
            title="Nothing needs action"
            description="All items in this view are up to date."
            action={<Button variant="secondary">Reset filter</Button>}
          />
        </div>
      </Card>
    </div>
  );
}
