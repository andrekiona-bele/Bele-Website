import { NavLink } from "react-router-dom";
import { getAppRoutesForRole } from "../lib/routes";
import { portalLabels, roleFromUserType } from "../lib/profile-types";
import { useAppSelector } from "../redux/hooks";

export function Sidebar() {
  const profile = useAppSelector((state) => state.user.profile);
  const portal = useAppSelector((state) => state.user.portal);
  const activeRole = profile ? roleFromUserType(profile.userType) : portal;
  const routes = getAppRoutesForRole(activeRole);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-mark">BT</span>
        <div>
          <strong>Bele Workspace</strong>
          <p>{portalLabels[activeRole]}</p>
        </div>
      </div>
      <nav className="sidebar-nav" aria-label="Application">
        {routes.map((route) => (
          <NavLink key={route.path} to={route.path} end={route.path === "/app"} className={({ isActive }) => `sidebar-link${isActive ? " is-active" : ""}`}>
            <span className="sidebar-link__label">{route.label}</span>
            <span className="sidebar-link__copy">{route.description}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
