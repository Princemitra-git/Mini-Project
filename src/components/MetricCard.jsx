export default function MetricCard({ title, value, note, icon: Icon, tone }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span>{title}</span>
        <span className={`metric-icon ${tone}`}>
          <Icon />
        </span>
      </div>
      <div className="metric-bottom">
        <strong>{value}</strong>
        <span className="metric-note">{note}</span>
      </div>
    </article>
  );
}
