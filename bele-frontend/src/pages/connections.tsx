const connections = [
  ["Partners", "Reseller and delivery partner organisations linked to your workspace."],
  ["Clients", "Client accounts with active or prospective engagements."],
  ["Team", "Internal teammates with visibility into shared accounts."],
];

export default function ConnectionsPage() {
  return (
    <section className="page-stack">
      <div className="page-hero-card"><span className="eyebrow">Connections</span><h2>Partner, client, and team relationships.</h2></div>
      <div className="surface-grid">
        {connections.map(([title, copy]) => (
          <article key={title} className="surface-card"><h3>{title}</h3><p>{copy}</p></article>
        ))}
      </div>
    </section>
  );
}
