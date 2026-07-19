import { useEffect } from "react";
import { useAuth } from "react-oidc-context";

export function useTokenRefresh() {
  const auth = useAuth();

  useEffect(() => {
    return auth.events.addAccessTokenExpiring(() => {
      void auth.signinSilent().catch(() => undefined);
    });
  }, [auth]);
}
