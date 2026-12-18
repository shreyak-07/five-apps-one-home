import { Card, StatusTag } from "../design-system";

export default function ModulePage({ appName }) {
  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0, fontSize: "var(--fs-xl)", textTransform: "capitalize" }}>{appName}</h1>
        <StatusTag tone="client">Unified Design System</StatusTag>
      </div>
      <p style={{ color: "var(--text-muted)", marginBottom: 0 }}>
        This module shares the exact same navigation, tokens, and components as Home and Before Client Call.
      </p>
    </Card>
  );
}
