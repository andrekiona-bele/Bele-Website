import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { portalLabels, roleFromUserType } from "../lib/profile-types";
import { titleFromPath } from "../lib/utils";
import { useAppSelector } from "../redux/hooks";

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useAuth();
  const portal = useAppSelector((state) => state.user.portal);
  const profile = useAppSelector((state) => state.user.profile);
  const activeRole = profile ? roleFromUserType(profile.userType) : portal;
  const title = location.pathname === "/app" ? "Operational dashboard" : titleFromPath(location.pathname);

  return (
    <header className="app-navbar">
      <div>
        <span className="eyebrow">{portalLabels[activeRole]}</span>
        <h1>{title}</h1>
      </div>
      <div className="app-navbar__actions">
        <button className="button-secondary" type="button" onClick={() => navigate("/support")}>Support</button>
        <button className="button-primary" type="button" onClick={() => auth.signoutRedirect().catch(() => auth.removeUser())}>
          {profile?.fullName ? `Sign out ${profile.fullName}` : "Sign out"}
        </button>
      </div>
    </header>
  );
}
