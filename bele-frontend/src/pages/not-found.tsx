import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="auth-page-shell">
      <div className="surface-card auth-choice-card">
        <span className="eyebrow">404</span>
        <h1>Page not found.</h1>
        <p>The route you requested is not part of the new app structure.</p>
        <Link className="button-primary" to="/">Return home</Link>
      </div>
    </section>
  );
}
