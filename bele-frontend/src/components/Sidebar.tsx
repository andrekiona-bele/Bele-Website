import { NavLink } from "react-router-dom";
import { appRoutes } from "../lib/routes";

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-mark">BT</span>
        <div>
          <strong>Bele Web App</strong>
          <p>Portal workspace</p>
        </div>
      </div>
      <nav className="sidebar-nav" aria-label="Application">
        {appRoutes.map((route) => (
          <NavLink key={route.path} to={route.path} end={route.path === "/app"} className={({ isActive }) => `sidebar-link${isActive ? " is-active" : ""}`}>
            <span className="sidebar-link__label">{route.label}</span>
            <span className="sidebar-link__copy">{route.description}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
