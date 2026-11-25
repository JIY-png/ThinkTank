// Reusable card. Pass text via `description` or as children.
// Optional: `badge` (small label) and `action` (e.g. a bookmark button).
export default function TipCard({ icon, title, description, children, badge, action }) {
  return (
    <article className="card">
      {action && <div className="card-action">{action}</div>}
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description ?? children}</p>
      {badge && <span className="badge">{badge}</span>}
    </article>
  );
}
