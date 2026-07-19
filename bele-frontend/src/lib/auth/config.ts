import { WebStorageStateStore } from "oidc-client-ts";
import type { AuthProviderProps } from "react-oidc-context";

export type PortalKind = "client" | "sales";

const authority = import.meta.env.VITE_OIDC_AUTHORITY ?? "";
const appUrl = import.meta.env.VITE_APP_URL ?? window.location.origin;
const shared = {
  authority,
  scope: "openid profile email",
  response_type: "code",
  automaticSilentRenew: true,
  userStore: new WebStorageStateStore({ store: window.sessionStorage }),
} satisfies Partial<AuthProviderProps>;

const portalConfigs: Record<PortalKind, AuthProviderProps> = {
  client: {
    ...shared,
    client_id: import.meta.env.VITE_OIDC_CLIENT_ID_CLIENT_PORTAL ?? "client-portal",
    redirect_uri: `${appUrl}/auth-callback?portal=client`,
    post_logout_redirect_uri: `${appUrl}/logged-out`,
  },
  sales: {
    ...shared,
    client_id: import.meta.env.VITE_OIDC_CLIENT_ID_SALES_PORTAL ?? "sales-portal",
    redirect_uri: `${appUrl}/auth-callback?portal=sales`,
    post_logout_redirect_uri: `${appUrl}/logged-out`,
  },
};

export function resolvePortal(): PortalKind {
  const urlPortal = new URLSearchParams(window.location.search).get("portal");
  if (urlPortal === "client" || urlPortal === "sales") {
    window.localStorage.setItem("bele.portal", urlPortal);
    return urlPortal;
  }
  const saved = window.localStorage.getItem("bele.portal");
  return saved === "sales" ? "sales" : "client";
}

export function persistPortal(portal: PortalKind) {
  window.localStorage.setItem("bele.portal", portal);
}

export function getPortalConfig(portal: PortalKind) {
  return portalConfigs[portal];
}
