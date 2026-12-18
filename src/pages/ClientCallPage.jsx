import { useState } from "react";
import { CLIENTS } from "../data/mockWorkspace";
import { Alert, Button, Card, EmptyState, StatusTag, TableRow, Tabs } from "../design-system";

export default function ClientCallPage({ clientId, onSelectClient }) {
  const client = CLIENTS.find((c) => c.id === clientId) || CLIENTS[0];
  const [tab, setTab] = useState("all");

  const combined = [
    ...client.projects.map((p) => ({ ...p, section: "Projects", title: p.title, meta: `Due: ${p.due}` })),
    ...client.invoices.map((i) => ({ ...i, section: "Finance", title: i.label, meta: i.status })),
    ...client.deals.map((d) => ({ ...d, section: "Sales", title: d.label, meta: d.status })),
    ...client.hiring.map((h) => ({ ...h, section: "Hiring", title: h.label, meta: h.status })),
  ];

  const visible = tab === "all" ? combined : combined.filter((i) => i.waitingOn === tab);

  return (
    <div style={{ display: "grid", gap: "var(--sp-4)" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--sp-3)", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "var(--fs-xl)" }}>{client.name}</h1>
          <div style={{ color: "var(--text-muted)", fontSize: "var(--fs-sm)" }}>
            Call in <strong>{client.callIn}</strong> · Account owner: {client.owner}
          </div>
        </div>
        <div style={{ display: "flex", gap: "var(--sp-2)" }}>
          {CLIENTS.map((c) => (
            <Button
              key={c.id}
              variant={c.id === client.id ? "primary" : "secondary"}
              onClick={() => onSelectClient(c.id)}
            >
              {c.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Pinned above the fold: visible without scrolling */}
      <Alert tone="info">
        <div style={{ fontSize: "var(--fs-xs)", textTransform: "uppercase", fontWeight: 700, marginBottom: 4 }}>
          Last thing the client said · {client.lastSaid.channel} · {client.lastSaid.when}
        </div>
        <div style={{ fontSize: "var(--fs-md)", fontWeight: 600, color: "var(--text)" }}>
          “{client.lastSaid.quote}”
        </div>
        <div style={{ fontSize: "var(--fs-xs)", marginTop: 4 }}>— {client.lastSaid.from}</div>
      </Alert>

      <Tabs
        activeId={tab}
        onChange={setTab}
        tabs={[
          { id: "all", label: `Everything (${combined.length})` },
          { id: "client", label: `Waiting on Client (${combined.filter((i) => i.waitingOn === "client").length})` },
          { id: "us", label: `Waiting on Us (${combined.filter((i) => i.waitingOn === "us").length})` },
        ]}
      />

      {visible.length === 0 ? (
        <EmptyState title="All clear" description="Nothing pending in this filter for the call." />
      ) : (
        <div style={{ display: "grid", gap: "var(--sp-2)" }}>
          {visible.map((item) => (
            <TableRow
              key={item.id}
              primary={item.title}
              secondary={`${item.section} · ${item.status}`}
              meta={item.meta}
              tag={
                <StatusTag tone={item.waitingOn === "client" ? "client" : "us"}>
                  {item.waitingOn === "client" ? "Waiting on Client" : "Waiting on Us"}
                </StatusTag>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
