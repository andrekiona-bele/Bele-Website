import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";
import type { PortalRole } from "../lib/profile-types";

export function RequireRole({ role }: { role: PortalRole }) {
  const portal = useAppSelector((state) => state.user.portal);
  return portal === role || portal === "admin" ? <Outlet /> : <Navigate to="/status?state=forbidden" replace />;
}
