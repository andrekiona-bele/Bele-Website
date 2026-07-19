import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "react-oidc-context";

export function AuthGuard() {
  const auth = useAuth();
  const location = useLocation();

  if (auth.isLoading) {
    return <div className="loading-shell">Checking your access...</div>;
  }

  if (!auth.isAuthenticated) {
    const redirectTo = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`/sign-in?redirect=${redirectTo}`} replace />;
  }

  return <Outlet />;
}
