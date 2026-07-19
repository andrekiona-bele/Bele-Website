import { Link } from "react-router-dom";

export default function LoggedOutPage() {
  return (
    <section className="auth-page-shell">
      <div className="surface-card auth-choice-card">
        <span className="eyebrow">Signed out</span>
        <h1>You have been logged out.</h1>
        <p>Use the sign-in page whenever you need to return to the portal.</p>
        <Link className="button-primary" to="/sign-in">Sign in again</Link>
      </div>
    </section>
  );
}
