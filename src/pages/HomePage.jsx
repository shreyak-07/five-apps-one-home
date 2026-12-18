import { useState } from "react";
import { ATTENTION_ITEMS } from "../data/mockWorkspace";
import { Alert, Button, Card, EmptyState, Input, StatusTag, TableRow, Tabs } from "../design-system";

export default function HomePage({ onOpenClient, role }) {
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");

  const roleAllowedApps = role === "editor" ? ["Projects", "Clients"] : null;

  const filtered = ATTENTION_ITEMS.filter((item) => {
    if (roleAllowedApps && !roleAllowedApps.includes(item.app)) return false;
    if (tab === "client" && item.waitingOn !== "client") return false;
    if (tab === "us" && item.waitingOn !== "us") return false;
    if (query && !`${item.title} ${item.client} ${item.app}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const waitingClient = filtered.filter((i) => i.waitingOn === "client").length;
  const waitingUs = filtered.filter((i) => i.waitingOn === "us").length;

  return (
    <div style={{ display: "grid", gap: "var(--sp-4)" }}>
      <div>
        <h1 style={{ margin: 0, fontSize: "var(--fs-xl)" }}>Home — Needs Attention Today</h1>
        <p style={{ margin: "4px 0 0", color: "var(--text-muted)", fontSize: "var(--fs-sm)" }}>
          {role === "editor"
            ? "Filtered to your active apps (Projects & Clients)."
            : "Cross-app triage across Projects, Clients, Finance, Hiring, and Sales."}
        </p>
      </div>

      <Alert tone="warn">
        <strong>Call in 10 minutes:</strong> Sunrise Foods — review the pinned client message before joining.
      </Alert>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "var(--sp-3)" }}>
        <Card>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)" }}>Waiting on Client</div>
          <div style={{ fontSize: "var(--fs-xl)", fontWeight: 700, color: "var(--info-text)" }}>{waitingClient}</div>
        </Card>
        <Card>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)" }}>Waiting on Us</div>
          <div style={{ fontSize: "var(--fs-xl)", fontWeight: 700, color: "var(--warn-text)" }}>{waitingUs}</div>
        </Card>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--sp-3)", alignItems: "center", justifyContent: "space-between" }}>
        <Tabs
          activeId={tab}
          onChange={setTab}
          tabs={[
            { id: "all", label: "All" },
            { id: "client", label: "Waiting on Client" },
            { id: "us", label: "Waiting on Us" },
          ]}
        />
        <div style={{ width: 260, maxWidth: "100%" }}>
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search client, app, task..." />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No items match"
          description="Try clearing your search or switching tabs."
          action={<Button onClick={() => { setTab("all"); setQuery(""); }}>Reset view</Button>}
        />
      ) : (
        <div style={{ display: "grid", gap: "var(--sp-2)" }}>
          {filtered.map((item) => (
            <TableRow
              key={item.id}
              primary={item.title}
              secondary={`${item.app} · ${item.client}`}
              meta={item.meta}
              tag={
                <StatusTag tone={item.waitingOn === "client" ? "client" : "us"}>
                  {item.waitingOn === "client" ? "Waiting on Client" : "Waiting on Us"}
                </StatusTag>
              }
              onClick={() => onOpenClient(item.clientId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
