import type { ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { roleFromUserType, type PortalRole } from "../lib/profile-types";
import { useAppSelector } from "../redux/hooks";

export function RequireRole({ role, children }: { role: PortalRole; children?: ReactNode }) {
  const profile = useAppSelector((state) => state.user.profile);
  const portal = useAppSelector((state) => state.user.portal);
  const activeRole = profile ? roleFromUserType(profile.userType) : portal;

  if (activeRole === role || activeRole === "admin") {
    return children ? <>{children}</> : <Outlet />;
  }

  return <Navigate to="/status?state=forbidden" replace />;
}
