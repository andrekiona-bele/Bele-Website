import { WebStorageStateStore } from "oidc-client-ts";
import type { AuthProviderProps } from "react-oidc-context";
import type { PortalRole } from "../profile-types";

export type PortalKind = PortalRole;

const authority = import.meta.env.VITE_OIDC_AUTHORITY ?? "";
const appUrl = import.meta.env.VITE_APP_URL ?? window.location.origin;
const portalKinds: PortalKind[] = ["client", "sales", "partner", "admin"];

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
  partner: {
    ...shared,
    client_id: import.meta.env.VITE_OIDC_CLIENT_ID_PARTNER_PORTAL ?? "partner-portal",
    redirect_uri: `${appUrl}/auth-callback?portal=partner`,
    post_logout_redirect_uri: `${appUrl}/logged-out`,
  },
  admin: {
    ...shared,
    client_id: import.meta.env.VITE_OIDC_CLIENT_ID_ADMIN_PORTAL ?? "admin-portal",
    redirect_uri: `${appUrl}/auth-callback?portal=admin`,
    post_logout_redirect_uri: `${appUrl}/logged-out`,
  },
};

function isPortalKind(value: string | null): value is PortalKind {
  return portalKinds.includes(value as PortalKind);
}

export function resolvePortal(): PortalKind {
  const urlPortal = new URLSearchParams(window.location.search).get("portal");
  if (isPortalKind(urlPortal)) {
    window.localStorage.setItem("bele.portal", urlPortal);
    return urlPortal;
  }
  const saved = window.localStorage.getItem("bele.portal");
  return isPortalKind(saved) ? saved : "client";
}

export function persistPortal(portal: PortalKind) {
  window.localStorage.setItem("bele.portal", portal);
}

export function getPortalConfig(portal: PortalKind) {
  return portalConfigs[portal];
}
