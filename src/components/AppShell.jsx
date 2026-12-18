import { APPS } from "../data/mockWorkspace";
import { Button, StatusTag } from "../design-system";

export default function AppShell({
  route,
  onNavigate,
  role,
  onRoleChange,
  children,
}) {
  const visibleApps = APPS.filter((app) => app.roles.includes(role));

  return (
    <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", minHeight: "100vh" }}>
      <aside
        style={{
          background: "var(--surface)",
          borderRight: "1px solid var(--border)",
          padding: "var(--sp-4)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--sp-4)",
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: "var(--fs-lg)" }}>Studio Home</div>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)" }}>
            5 apps · 1 system
          </div>
        </div>

        <nav style={{ display: "grid", gap: 4 }}>
          <Button
            variant={route === "home" ? "primary" : "ghost"}
            onClick={() => onNavigate("home")}
            style={{ justifyContent: "flex-start" }}
          >
            Home (Today)
          </Button>
          <Button
            variant={route === "client-call" ? "primary" : "ghost"}
            onClick={() => onNavigate("client-call")}
            style={{ justifyContent: "flex-start" }}
          >
            Before Client Call
          </Button>

          <div style={{ margin: "8px 0 4px", fontSize: "var(--fs-xs)", color: "var(--text-muted)", textTransform: "uppercase" }}>
            Apps ({visibleApps.length})
          </div>
          {visibleApps.map((app) => (
            <Button
              key={app.id}
              variant={route === `app:${app.id}` ? "primary" : "ghost"}
              onClick={() => onNavigate(`app:${app.id}`)}
              style={{ justifyContent: "flex-start" }}
            >
              {app.label}
            </Button>
          ))}

          <div style={{ margin: "8px 0 4px", fontSize: "var(--fs-xs)", color: "var(--text-muted)", textTransform: "uppercase" }}>
            System
          </div>
          <Button
            variant={route === "design-system" ? "primary" : "ghost"}
            onClick={() => onNavigate("design-system")}
            style={{ justifyContent: "flex-start" }}
          >
            Design System
          </Button>
        </nav>

        <div style={{ marginTop: "auto", paddingTop: 12, borderTop: "1px solid var(--border)" }}>
          <div style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)", marginBottom: 6 }}>
            Role View (Nav Scope)
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <Button
              variant={role === "admin" ? "primary" : "secondary"}
              onClick={() => onRoleChange("admin")}
              style={{ flex: 1, justifyContent: "center" }}
            >
              Admin
            </Button>
            <Button
              variant={role === "editor" ? "primary" : "secondary"}
              onClick={() => onRoleChange("editor")}
              style={{ flex: 1, justifyContent: "center" }}
            >
              Editor
            </Button>
          </div>
          <div style={{ marginTop: 8 }}>
            <StatusTag tone={role === "editor" ? "client" : "us"}>
              {role === "editor" ? "Editor: Projects & Clients" : "Admin: All 5 apps"}
            </StatusTag>
          </div>
        </div>
      </aside>

      <main style={{ padding: "var(--sp-6)", maxWidth: 1080, width: "100%" }}>
        {children}
      </main>
    </div>
  );
}
