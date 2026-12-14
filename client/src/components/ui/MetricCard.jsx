function MetricCard({ label, value, accent }) {
  return (
    <article className="metric-card" style={{ borderColor: accent || "#d8e6e3" }}>
      <p className="muted">{label}</p>
      <h3>{value}</h3>
    </article>
  );
}

export default MetricCard;
