const events = [
  ["Field demos", "Product demonstrations and solution walkthroughs."],
  ["Strategy reviews", "Quarterly planning with account stakeholders."],
  ["On-site activations", "Launches, installations, and support windows."],
];

export default function EventsPage() {
  return (
    <section className="page-stack">
      <div className="page-hero-card"><span className="eyebrow">Events</span><h2>Sessions and operational touchpoints.</h2></div>
      <div className="surface-grid">
        {events.map(([title, copy]) => (
          <article key={title} className="surface-card"><h3>{title}</h3><p>{copy}</p></article>
        ))}
      </div>
    </section>
  );
}
