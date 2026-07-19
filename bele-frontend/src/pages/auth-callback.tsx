import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";

export default function AuthCallbackPage() {
  const auth = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isAuthenticated) {
      const target = typeof auth.user?.state === "string" ? auth.user.state : "/app";
      navigate(target, { replace: true });
    }
    if (!auth.isLoading && auth.error) {
      navigate("/status?state=auth-error", { replace: true });
    }
  }, [auth.error, auth.isAuthenticated, auth.isLoading, auth.user, navigate]);

  return <div className="loading-shell">Completing sign-in...</div>;
}
