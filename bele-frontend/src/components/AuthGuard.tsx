import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { useAuth } from "react-oidc-context";
import { ME_QUERY, type MeQueryResult } from "../lib/apolloClient";
import { roleFromUserType } from "../lib/profile-types";
import { useAppDispatch } from "../redux/hooks";
import { setPortal, setProfile } from "../redux/user-slice";

export function AuthGuard() {
  const auth = useAuth();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { data, loading } = useQuery<MeQueryResult>(ME_QUERY, {
    skip: !auth.isAuthenticated,
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (!auth.isAuthenticated) {
      dispatch(setProfile(null));
      return;
    }
    if (data?.me) {
      dispatch(setProfile(data.me));
      dispatch(setPortal(roleFromUserType(data.me.userType)));
    }
  }, [auth.isAuthenticated, data?.me, dispatch]);

  if (auth.isLoading || (auth.isAuthenticated && loading)) return <div className="loading-shell">Checking your access...</div>;
  if (!auth.isAuthenticated) {
    const redirectTo = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`/sign-in?redirect=${redirectTo}`} replace />;
  }
  if (!data?.me) return <Navigate to="/status?state=auth-error" replace />;
  return <Outlet />;
}
