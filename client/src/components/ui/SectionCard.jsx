function SectionCard({ title, children, action }) {
  return (
    <section className="section-card">
      <div className="section-head">
        <h3>{title}</h3>
        {action ? <button type="button">{action}</button> : null}
      </div>
      {children}
    </section>
  );
}

export default SectionCard;
