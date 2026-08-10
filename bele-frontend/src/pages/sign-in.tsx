import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { persistPortal, type PortalKind } from "../lib/auth/config";
import { portalLabels } from "../lib/profile-types";

const portalOptions: { portal: PortalKind; label: string; copy: string }[] = [
  { portal: "client", label: "Continue as client", copy: "Projects, service requests, billing, and account documents." },
  { portal: "sales", label: "Continue as sales", copy: "Pipeline, follow-ups, proposals, and field activity." },
  { portal: "partner", label: "Continue as partner", copy: "Referrals, shared opportunities, documents, and payouts." },
  { portal: "admin", label: "Continue as admin", copy: "Users, organizations, operations, and platform oversight." },
];

function resolveRequestedPortal(value: string | null): PortalKind {
  return portalOptions.some((option) => option.portal === value) ? (value as PortalKind) : "client";
}

export default function SignInPage() {
  const auth = useAuth();
  const [params] = useSearchParams();
  const portal = resolveRequestedPortal(params.get("portal"));
  const redirect = params.get("redirect") ?? "/app";

  useEffect(() => {
    if (params.get("start") === "1" && !auth.isLoading) {
      persistPortal(portal);
      void auth.signinRedirect({ state: redirect });
    }
  }, [auth, params, portal, redirect]);

  return (
    <section className="auth-page-shell">
      <div className="surface-card auth-choice-card auth-choice-card--wide">
        <span className="eyebrow">Access</span>
        <h1>Choose the workspace you want to enter.</h1>
        <p>The backend OIDC provider signs you in, then Bele routes you to the workspace attached to your account role.</p>
        <div className="portal-choice-grid">
          {portalOptions.map((option) => (
            <button
              key={option.portal}
              className="portal-choice"
              type="button"
              onClick={() => window.location.assign(`/sign-in?portal=${option.portal}&start=1&redirect=${encodeURIComponent(redirect)}`)}
            >
              <span>{option.label}</span>
              <strong>{portalLabels[option.portal]}</strong>
              <small>{option.copy}</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
