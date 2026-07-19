import { useSearchParams } from "react-router-dom";

const messages: Record<string, string> = {
  success: "The operation completed successfully.",
  expired: "The action link has expired. Request a new one.",
  invalid: "The provided link is invalid.",
  forbidden: "Your current portal role cannot access that page.",
  "auth-error": "The authentication flow did not complete cleanly.",
};

export default function StatusPage() {
  const [params] = useSearchParams();
  const state = params.get("state") ?? "success";

  return (
    <section className="auth-page-shell">
      <div className="surface-card auth-choice-card">
        <span className="eyebrow">Status</span>
        <h1>{state.replace(/-/g, " ")}</h1>
        <p>{messages[state] ?? "The system returned a status message."}</p>
      </div>
    </section>
  );
}
