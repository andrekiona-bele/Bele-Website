import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { persistPortal } from "../lib/auth/config";

export default function SignInPage() {
  const auth = useAuth();
  const [params] = useSearchParams();
  const portal = params.get("portal") === "sales" ? "sales" : "client";
  const redirect = params.get("redirect") ?? "/app";

  useEffect(() => {
    if (params.get("start") === "1" && !auth.isLoading) {
      persistPortal(portal);
      void auth.signinRedirect({ state: redirect });
    }
  }, [auth, params, portal, redirect]);

  return (
    <section className="auth-page-shell">
      <div className="surface-card auth-choice-card">
        <span className="eyebrow">Access</span>
        <h1>Choose the portal you want to enter.</h1>
        <p>The backend OIDC provider issues role-specific access for client and sales experiences.</p>
        <div className="stack-actions">
          <button className="button-primary" type="button" onClick={() => window.location.assign(`/sign-in?portal=client&start=1&redirect=${encodeURIComponent(redirect)}`)}>Continue as client</button>
          <button className="button-secondary" type="button" onClick={() => window.location.assign(`/sign-in?portal=sales&start=1&redirect=${encodeURIComponent(redirect)}`)}>Continue as sales</button>
        </div>
      </div>
    </section>
  );
}
