export function Button({ variant = "secondary", children, ...props }) {
  return (
    <button className={`ds-btn ds-btn--${variant}`} {...props}>
      {children}
    </button>
  );
}

export function Input(props) {
  return <input className="ds-input" {...props} />;
}

export function Card({ children, className = "" }) {
  return <div className={`ds-card ${className}`}>{children}</div>;
}

export function StatusTag({ tone = "client", children }) {
  return <span className={`ds-tag ds-tag--${tone}`}>{children}</span>;
}

export function TableRow({ primary, secondary, meta, tag, onClick }) {
  return (
    <div className="ds-table-row" onClick={onClick} role={onClick ? "button" : undefined}>
      <div>
        <div style={{ fontWeight: 600 }}>{primary}</div>
        {secondary && <div style={{ color: "var(--text-muted)", fontSize: "var(--fs-sm)" }}>{secondary}</div>}
      </div>
      <div style={{ color: "var(--text-muted)", fontSize: "var(--fs-sm)" }}>{meta}</div>
      <div>{tag}</div>
    </div>
  );
}

export function Tabs({ tabs, activeId, onChange }) {
  return (
    <div className="ds-tabs" role="tablist">
      {tabs.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={t.id === activeId}
          className={`ds-tab ${t.id === activeId ? "ds-tab--active" : ""}`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function Alert({ tone = "info", children }) {
  return <div className={`ds-alert ds-alert--${tone}`}>{children}</div>;
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="ds-empty">
      <div style={{ fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>{title}</div>
      <p style={{ margin: "0 0 12px", fontSize: "var(--fs-sm)" }}>{description}</p>
      {action}
    </div>
  );
}
