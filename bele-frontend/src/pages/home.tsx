import { Link } from "react-router-dom";

const highlights = [
  "One workspace for identity, messaging, and meetings",
  "Shared design language with the new Django marketing site",
  "Portal-ready OIDC and GraphQL wiring for client and sales experiences",
];

export default function HomePage() {
  return (
    <div className="marketing-shell">
      <section className="marketing-hero">
        <span className="eyebrow">Bele Web App</span>
        <h1>Sharper client and sales experiences, rebuilt on a cleaner structure.</h1>
        <p>
          The frontend is now organized as a focused Vite app for the portal experience while the Django backend owns the
          marketing website. This app becomes the working environment for authenticated users.
        </p>
        <div className="hero-actions">
          <Link className="button-primary" to="/sign-in?portal=client">Open client portal</Link>
          <Link className="button-secondary" to="/sign-in?portal=sales">Open sales portal</Link>
        </div>
      </section>
      <section className="marketing-grid">
        {highlights.map((item) => (
          <article key={item} className="surface-card">
            <span className="eyebrow">Focus</span>
            <p>{item}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
